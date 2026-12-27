/* 오프라인 정적 스냅샷 shim — 종목 타점 대시보드 (2026-12-27)
 *
 * 피클 백엔드(api/load · api/dashboard · api/feargreed · api/search) 없이 돌도록
 * window.fetch 를 가로채 data.js 의 window.STATIC_SNAPSHOT 으로만 답한다.
 * 네트워크 요청은 단 한 건도 하지 않는다.
 */
(function () {
  'use strict';
  var SNAP = window.STATIC_SNAPSHOT || {};
  var DASH = SNAP.dashboards || {};
  var FG = SNAP.feargreed || {};
  var LOAD = SNAP.load || { ok: true, universe: [], defaultWatchlist: [], fgMarkets: [], cfg: {} };
  var SYMS = Object.keys(DASH);

  function respond(obj) {
    var body = JSON.stringify(obj);
    return Promise.resolve({
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: { get: function (k) { return (String(k).toLowerCase() === 'content-type') ? 'application/json' : null; } },
      json: function () { return Promise.resolve(JSON.parse(body)); },
      text: function () { return Promise.resolve(body); }
    });
  }

  function param(query, name) {
    var parts = query ? query.split('&') : [];
    for (var i = 0; i < parts.length; i++) {
      var kv = parts[i].split('=');
      if (decodeURIComponent(kv[0] || '') !== name) continue;
      var raw = kv.slice(1).join('=') || '';
      try { return decodeURIComponent(raw.replace(/\+/g, ' ')); } catch (e) { return raw; }
    }
    return '';
  }

  /* api/search — 백엔드의 검색 점수 규칙을 그대로 옮기되, 이 스냅샷에 담긴 종목만 돌려준다. */
  function search(q) {
    var out = { ok: true, q: q, results: [] };
    var ql = String(q || '').trim().toLowerCase();
    if (!ql) return out;
    var uni = LOAD.universe || [];
    var scored = [];
    for (var i = 0; i < uni.length; i++) {
      var u = uni[i];
      if (SYMS.indexOf(u.s) === -1) continue;
      var s = String(u.s || '').toLowerCase();
      var n = String(u.n || '').toLowerCase();
      var en = String(u.en || '').toLowerCase();
      var al = (u.a || []).join(' ').toLowerCase();
      var code = String(u.code || '').toLowerCase();
      var score = null;
      if (ql === code || ql === s) score = 1000;
      else if (n.indexOf(ql) === 0 || s.indexOf(ql) === 0) score = 800;
      else if (n.indexOf(ql) >= 0 || code.indexOf(ql) >= 0) score = 600;
      else if ((u.a || []).some(function (a) { return String(a).toLowerCase().indexOf(ql) === 0; })) score = 500;
      else if (en.indexOf(ql) >= 0 || al.indexOf(ql) >= 0) score = 400;
      else if (s.indexOf(ql) >= 0) score = 300;
      if (score !== null) {
        scored.push({ score: score, idx: i, r: { symbol: u.s, name: u.n, market: u.m, type: u.t, code: u.code, direct: false } });
      }
    }
    scored.sort(function (a, b) { return (b.score - a.score) || (a.idx - b.idx); });
    out.results = scored.slice(0, 20).map(function (x) { return x.r; });
    return out;
  }

  window.fetch = function (url) {
    var u = String(url || '');
    var qi = u.indexOf('?');
    var path = qi >= 0 ? u.slice(0, qi) : u;
    var query = qi >= 0 ? u.slice(qi + 1) : '';
    if (path === 'api/load') return respond(LOAD);
    if (path === 'api/dashboard') {
      var sym = param(query, 'symbol');
      if (DASH[sym]) return respond(DASH[sym]);
      return respond({ ok: false, symbol: sym, error: '오프라인 스냅샷에 없는 종목이에요. 이 정적 판에는 ' + SYMS.length + '개 종목만 담겨 있어요' });
    }
    if (path === 'api/feargreed') {
      var m = param(query, 'market') || 'kospi';
      if (FG[m]) return respond(FG[m]);
      return respond({ ok: false, market: m, error: '오프라인 스냅샷에 없는 시장이에요' });
    }
    if (path === 'api/search') return respond(search(param(query, 'q')));
    return respond({ ok: false, error: '오프라인 정적판에서는 이 주소를 쓸 수 없어요: ' + u });
  };
})();
