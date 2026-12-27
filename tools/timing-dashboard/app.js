/* 종목 타점 대시보드 — 프런트엔드
   window.initialData = GET /api/load 응답. 이후 api/dashboard?symbol=, api/feargreed?market=, api/search?q= 를 호출한다. */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };

  var LS_WL = 'std.wl!';
  var LS_WL_INIT = 'std.wl.init';
  var K_AUTO = 'std.set.auto';
  var K_FLIP = 'std.set.flip';
  var SS = {
    symbol: 'std.sess.symbol', period: 'std.sess.period', tf: 'std.sess.tf', strat: 'std.sess.strat',
    persona: 'std.sess.persona', fg: 'std.sess.fg', toggles: 'std.sess.toggles', collapsed: 'std.sess.collapsed'
  };

  var S = {
    load: null, universe: [], univIndex: {},
    symbol: null, data: null, err: null, lastMs: null, lastAt: null, loading: false, reqSeq: 0,
    period: 120, tf: 'd', strat: 'rev', persona: 'trend', fgMarket: 'kospi',
    toggles: { ma: true, bb: true, sig: true, ref: true, trend: false, log: false },
    win: { size: 120, off: 0 },
    collapsed: {},
    auto: 0, flip: false,
    fg: {}, fgLoading: false, fgErr: null, fgSeq: 0,
    timer: null, clockTimer: null, searchTimer: null
  };

  // ------------------------------------------------------------------ utils
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  function num(v, d) {
    if (!isNum(v)) return '미확인';
    var dd = (d == null) ? 2 : d;
    return v.toLocaleString('en-US', { minimumFractionDigits: dd, maximumFractionDigits: dd });
  }
  function pct(v, d) {
    if (!isNum(v)) return '미확인';
    var dd = (d == null) ? 2 : d;
    return (v > 0 ? '+' : '') + v.toFixed(dd) + '%';
  }
  function signCls(v) { return isNum(v) ? (v > 0 ? 'up' : (v < 0 ? 'down' : '')) : ''; }
  function curCode() { return (S.data && S.data.quote) ? S.data.quote.currency : 'USD'; }
  function fp(v, dOverride) {
    if (!isNum(v)) return '미확인';
    if (curCode() === 'KRW') return Math.round(v).toLocaleString('ko-KR') + '원';
    var a = Math.abs(v);
    var d = (dOverride != null) ? dOverride : (a >= 100 ? 2 : (a >= 1 ? 2 : 4));
    return '$' + v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function fpUSD(v) {
    if (!isNum(v)) return '미확인';
    var a = Math.abs(v);
    var d = a >= 1 ? 2 : 4;
    return '$' + v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function fvol(v) {
    if (!isNum(v)) return '미확인';
    var a = Math.abs(v);
    if (a >= 1e12) return (v / 1e12).toFixed(2) + '조';
    if (a >= 1e8) return (v / 1e8).toFixed(1) + '억';
    if (a >= 1e4) return Math.round(v / 1e4).toLocaleString('ko-KR') + '만';
    return Math.round(v).toLocaleString('ko-KR');
  }
  function fmtVal(v, d) {
    if (!isNum(v)) return '미확인';
    return v.toFixed(d == null ? 1 : d);
  }
  function kstClock(d) {
    try {
      return new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(d || new Date());
    } catch (e) { return '--:--:--'; }
  }
  function kstHM(epoch) {
    if (!isNum(epoch)) return '미확인';
    try {
      return new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(epoch * 1000));
    } catch (e) { return '미확인'; }
  }
  function etHM(epoch) {
    if (!isNum(epoch)) return '미확인';
    try {
      return new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(epoch * 1000));
    } catch (e) { return '미확인'; }
  }
  function vcls(verdict) {
    if (verdict === '매수') return 'buy';
    if (verdict === '대기') return 'watch';
    if (verdict === '회피') return 'avoid';
    return 'na';
  }
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('on'); }, 2600);
  }
  function loadingHtml() { return '<div class="empty">불러오는 중…</div>'; }
  function errorHtml(msg) {
    return '<div class="empty">' + esc(msg || '불러오지 못했습니다') + '<br><span class="src">↻ 새로고침을 눌러 다시 시도해 주세요.</span></div>';
  }

  // ------------------------------------------------------------------ state
  function initState() {
    try {
      var a = parseInt(localStorage.getItem(K_AUTO), 10);
      if (a === 0 || a === 15 || a === 30) S.auto = a;
      S.flip = localStorage.getItem(K_FLIP) === '1';
    } catch (e) { /* ignore */ }
    try {
      var sym = sessionStorage.getItem(SS.symbol); if (sym) S.symbol = sym;
      var p = parseInt(sessionStorage.getItem(SS.period), 10);
      if (p === 60 || p === 120 || p === 250 || p === 500) S.period = p;
      var tf = sessionStorage.getItem(SS.tf); if (tf === 'd' || tf === 'w' || tf === 'm' || tf === 'm5') S.tf = tf;
      var st = sessionStorage.getItem(SS.strat); if (st === 'rev' || st === 'trend' || st === 'break' || st === 'box') S.strat = st;
      var pe = sessionStorage.getItem(SS.persona); if (pe === 'trend' || pe === 'contrarian' || pe === 'defensive') S.persona = pe;
      var fg = sessionStorage.getItem(SS.fg); if (fg) S.fgMarket = fg;
      var t = JSON.parse(sessionStorage.getItem(SS.toggles) || 'null');
      if (t && typeof t === 'object') {
        ['ma', 'bb', 'sig', 'ref', 'trend', 'log'].forEach(function (k) { if (typeof t[k] === 'boolean') S.toggles[k] = t[k]; });
      }
      var c = JSON.parse(sessionStorage.getItem(SS.collapsed) || 'null');
      if (c && typeof c === 'object') S.collapsed = c;
    } catch (e) { /* ignore */ }
    S.win = { size: S.period, off: 0 };
  }
  function saveSession(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  function applyLoad() {
    S.universe = (S.load && S.load.universe) ? S.load.universe : [];
    S.univIndex = {};
    S.universe.forEach(function (u, i) { S.univIndex[u.s] = i; });
    if (!S.symbol) S.symbol = S.load.defaultSymbol || '005930.KS';
  }
  function symName(sym) {
    if (sym in S.univIndex) return S.universe[S.univIndex[sym]].n;
    return sym;
  }
  function symInfo(sym) {
    if (sym in S.univIndex) return S.universe[S.univIndex[sym]];
    return null;
  }

  // ------------------------------------------------------------ watchlist io
  function wlKeys() {
    var items = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(LS_WL) === 0) items.push(k.slice(LS_WL.length));
      }
    } catch (e) { /* ignore */ }
    return items;
  }
  function sortSyms(arr) {
    return arr.slice().sort(function (a, b) {
      var ia = (a in S.univIndex) ? S.univIndex[a] : 100000;
      var ib = (b in S.univIndex) ? S.univIndex[b] : 100000;
      if (ia !== ib) return ia - ib;
      return a < b ? -1 : (a > b ? 1 : 0);
    });
  }
  function getWatchlist() {
    var items = wlKeys();
    if (items.length) return sortSyms(items);
    var init = null;
    try { init = localStorage.getItem(LS_WL_INIT); } catch (e) { /* ignore */ }
    if (init === '1') return [];
    return (S.load && S.load.defaultWatchlist ? S.load.defaultWatchlist : []).slice();
  }
  function ensureWlSeeded() {
    try {
      if (localStorage.getItem(LS_WL_INIT) === '1') return;
      var cur = getWatchlist();
      for (var i = 0; i < cur.length; i++) localStorage.setItem(LS_WL + cur[i], '1');
      localStorage.setItem(LS_WL_INIT, '1');
    } catch (e) { /* ignore */ }
  }
  function hasWatch(sym) { return getWatchlist().indexOf(sym) >= 0; }
  function addWatch(sym) { ensureWlSeeded(); try { localStorage.setItem(LS_WL + sym, '1'); } catch (e) { /* ignore */ } }
  function removeWatch(sym) { ensureWlSeeded(); try { localStorage.removeItem(LS_WL + sym); } catch (e) { /* ignore */ } }

  // ---------------------------------------------------------------- fetching
  function setSymbol(sym) {
    if (!sym) return;
    S.symbol = sym;
    saveSession(SS.symbol, sym);
    refresh(false);
  }

  function refresh(silent) {
    var want = S.symbol;
    var seq = ++S.reqSeq;
    var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    S.loading = true;
    renderTopStatus();
    return fetch('api/dashboard?symbol=' + encodeURIComponent(want), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (seq !== S.reqSeq) return;
        S.loading = false;
        S.lastMs = Math.round(((window.performance && performance.now) ? performance.now() : Date.now()) - t0);
        if (!j || !j.ok) {
          S.err = (j && j.error) ? j.error : '데이터를 불러오지 못했습니다';
          if (!S.data || S.data.symbol !== want) {
            if (S.data && S.data.symbol) { S.symbol = S.data.symbol; saveSession(SS.symbol, S.symbol); }
          }
          toast('불러오지 못했습니다: ' + S.err);
          renderAll();
          return;
        }
        S.err = null;
        S.data = j;
        S.lastAt = new Date();
        renderAll();
      })
      .catch(function (e) {
        if (seq !== S.reqSeq) return;
        S.loading = false;
        S.err = String(e && e.message ? e.message : e);
        toast('네트워크 오류 — 이전 데이터를 표시합니다');
        renderAll();
      });
  }

  function loadFg(force) {
    var market = S.fgMarket;
    var seq = ++S.fgSeq;
    S.fgLoading = true;
    if (force !== true) renderFearGreed();
    return fetch('api/feargreed?market=' + encodeURIComponent(market), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (seq !== S.fgSeq) return;
        S.fgLoading = false;
        if (j && j.ok) { S.fg[market] = j; S.fgErr = null; }
        else { S.fgErr = (j && j.error) ? j.error : '공포탐욕 지수를 불러오지 못했습니다'; }
        renderFearGreed();
      })
      .catch(function (e) {
        if (seq !== S.fgSeq) return;
        S.fgLoading = false;
        S.fgErr = '네트워크 오류';
        renderFearGreed();
      });
  }

  // ---------------------------------------------------------- auto refresh
  function restartTimer() {
    if (S.timer) { clearInterval(S.timer); S.timer = null; }
    if (S.auto > 0 && document.visibilityState === 'visible') {
      S.timer = setInterval(function () {
        if (document.visibilityState !== 'visible') return;
        refresh(true);
        loadFg(true);
      }, S.auto * 1000);
    }
  }
  function cycleAuto() {
    S.auto = (S.auto === 15) ? 30 : (S.auto === 30 ? 0 : 15);
    try { localStorage.setItem(K_AUTO, String(S.auto)); } catch (e) { /* ignore */ }
    restartTimer();
    renderBottomBar();
  }

  // ------------------------------------------------------------- header/status
  function renderTopStatus() {
    var dot = $('#tbDot');
    if (!dot) return;
    dot.className = 'tb-dot' + (S.loading ? ' busy' : (S.err ? ' err' : ''));
  }

  function renderBottomBar() {
    var b = $('#btnAuto');
    if (b) b.innerHTML = '자동 <b>' + (S.auto === 0 ? '끔' : (S.auto + '초')) + '</b>';
    var r = $('#btnRefresh');
    if (r) r.classList.toggle('busy', !!S.loading);
  }

  function tickClock() {
    var el = $('#bbClock');
    if (el) el.innerHTML = kstClock(new Date()) + '<small>KST</small>';
  }

  // -------------------------------------------------------------- watch card
  function renderWatch() {
    var el = $('#chips');
    if (!el) return;
    var wl = getWatchlist();
    var html = '';
    wl.forEach(function (sym) {
      var active = (sym === S.symbol);
      html += '<span class="chip' + (active ? ' on' : '') + '">' +
        '<button type="button" class="chip-main" data-act="sym" data-sym="' + esc(sym) + '">' + esc(symName(sym)) + '</button>' +
        '<button type="button" class="chip-x" data-act="del" data-sym="' + esc(sym) + '" aria-label="' + esc(symName(sym)) + ' 관심종목에서 삭제">×</button>' +
        '</span>';
    });
    html += '<button type="button" class="chip-add" data-act="focussearch">＋ 추가</button>';
    el.innerHTML = html;
  }

  function onSearchInput(v) {
    clearTimeout(S.searchTimer);
    var el = $('#searchRes');
    if (!el) return;
    var q = String(v || '').trim();
    if (!q) { el.innerHTML = ''; return; }
    S.searchTimer = setTimeout(function () {
      fetch('api/search?q=' + encodeURIComponent(q)).then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.ok) return;
        var res = j.results || [];
        if (!res.length) {
          el.innerHTML = '<div class="sempty">이 오프라인 스냅샷에 담긴 종목만 검색할 수 있어요 — 삼성전자 · SK하이닉스 · KB금융 · GOOGL · BTC-USD.</div>';
          return;
        }
        el.innerHTML = res.map(function (r) {
          return '<button type="button" class="sres" data-act="sym" data-sym="' + esc(r.symbol) + '">' +
            '<span class="sres-n">' + esc(r.name) + (r.direct ? ' <em>직접 조회</em>' : '') + '</span>' +
            '<span class="sres-c">' + esc(r.symbol) + ' · ' + esc(r.market) + '</span>' +
            '</button>';
        }).join('');
      }).catch(function () { /* ignore */ });
    }, 180);
  }

  // ---------------------------------------------------------------- hero card
  function renderHero() {
    var el = $('#heroBody');
    if (!el) return;
    if (!S.data || !S.data.ok) { el.innerHTML = S.err ? errorHtml(S.err) : loadingHtml(); return; }
    var d = S.data, q = d.quote, h = d.hero, lv = d.levels, ind = d.indicators, cfg = S.load.cfg;
    var price = q.price;
    function toNow(v) { return (isNum(v) && isNum(price) && price > 0) ? (v / price - 1) * 100 : null; }
    var posTxt = isNum(lv.posPct) ? ('≤' + lv.posPct.toFixed(0) + '%') : '미확인';
    var adj = (h.adjusted && h.adjusted.length) ? ('점수 조정: ' + h.adjusted.map(function (a) { return a.k + ' ' + (a.v > 0 ? '+' : '') + a.v; }).join(' · ')) : '';
    var html = '';
    html += '<div class="hero-top"><div>' +
      '<div class="eyebrow">3초 판단</div>' +
      '<div class="hero-name">' + esc(q.name) + '<span class="muted">' + esc(q.ticker) + '</span></div>' +
      '</div><div class="hero-score num">' + (isNum(h.score) ? h.score : '—') + '<span>/100</span></div></div>';
    html += '<div class="hero-line"><span class="badge lg b-' + esc(h.badgeKey) + '">' + esc(h.badge) + '</span>' +
      '<span class="hero-one">' + esc(h.oneliner) + ' · 0~100 종합 점수</span></div>';
    html += '<div class="hero-badges">' +
      '<span class="pill ' + (h.escape >= 2 ? 'red' : (h.escape === 1 ? 'gold' : 'mint')) + '">탈출 ' + h.escape + '/' + h.escapeMax + ' 경고</span>' +
      '<span class="pill ' + (h.recovery >= 2 ? 'mint' : 'blue') + '">회복 ' + h.recovery + '/' + h.recoveryMax + (h.recovery >= 2 ? '' : ' 미회복') + '</span>' +
      '<span class="pill">관점 합의 ' + h.agree + '%</span>' +
      '</div>';
    html += '<div class="g4 hero-grid">' +
      '<div class="cell"><div class="k">1차 진입가</div><div class="v num gold">' + fp(lv.firstBuy) + '</div><div class="s num ' + signCls(toNow(lv.firstBuy)) + '">' + pct(toNow(lv.firstBuy), 1) + '</div></div>' +
      '<div class="cell"><div class="k">손절가</div><div class="v num red">' + fp(lv.stop) + '</div><div class="s num ' + signCls(toNow(lv.stop)) + '">' + pct(toNow(lv.stop), 1) + '</div></div>' +
      '<div class="cell"><div class="k">1차 목표가</div><div class="v num mint">' + fp(lv.target1) + '</div><div class="s num">손익비 1:' + (isNum(lv.rr) ? lv.rr.toFixed(2) : '미확인') + '</div></div>' +
      '<div class="cell"><div class="k">권장 비중</div><div class="v num gold">' + posTxt + '</div><div class="s num">ATR ' + (isNum(ind.atrPct) ? ind.atrPct.toFixed(1) + '%' : '미확인') + ' · 손실 ' + cfg.allowLossPct + '%</div></div>' +
      '</div>';
    if (h.warn) {
      html += '<div class="warnbox"><b>⚠ ' + esc(h.warn) + '</b></div>';
    }
    if (adj) html += '<div class="adjline">' + esc(adj) + '</div>';
    html += '<div class="src">일봉 ' + esc(q.date) + ' · Yahoo Finance · 갱신 ' + kstClock(S.lastAt || new Date()) + (S.lastMs != null ? ' · ' + S.lastMs + 'ms' : '') + (q.stale ? ' · 캐시(지연)' : '') + '</div>';
    el.innerHTML = html;
  }

  // --------------------------------------------------------------- quote card
  function renderQuote() {
    var el = $('#quoteBody');
    if (!el) return;
    if (!S.data || !S.data.ok) { el.innerHTML = S.err ? errorHtml(S.err) : loadingHtml(); return; }
    var d = S.data, q = d.quote, s = d.session || {};
    var inWl = hasWatch(q.symbol);
    var mktLabel = q.market === 'KR' ? '국장' : (q.market === 'CR' ? '코인' : '미장');
    var html = '';
    html += '<div class="q-head"><div><div class="q-name">' + esc(q.name) + '</div>' +
      '<div class="q-sub">' + esc(q.ticker) + ' · ' + esc(q.exchange || '') + ' · ' + mktLabel +
      ' <span class="mini-badge">' + esc(s.phase || '') + '</span></div></div>' +
      '<button type="button" class="star' + (inWl ? ' on' : '') + '" data-act="star">' + (inWl ? '★ 관심종목' : '☆ 관심종목') + '</button></div>';
    html += '<div class="q-price num">' + fp(q.price) + '</div>';
    html += '<div class="q-chg num ' + signCls(q.change) + '">' + (isNum(q.change) ? (q.change > 0 ? '+' : '') + (curCode() === 'KRW' ? Math.round(q.change).toLocaleString('ko-KR') + '원' : '$' + q.change.toFixed(2)) : '미확인') +
      ' (' + pct(q.changePct) + ')<span>전일 ' + fp(q.prevClose) + '</span></div>';
    html += '<div class="g4 q-grid">' +
      '<div class="cell"><div class="k">시가</div><div class="v num">' + fp(q.open) + '</div></div>' +
      '<div class="cell"><div class="k">고가</div><div class="v num">' + fp(q.dayHigh) + '</div></div>' +
      '<div class="cell"><div class="k">저가</div><div class="v num">' + fp(q.dayLow) + '</div></div>' +
      '<div class="cell"><div class="k">거래량</div><div class="v num">' + fvol(q.volume) + '</div></div>' +
      '</div>';
    html += '<div class="prepost">';
    if (s.key === 'crypto') {
      html += '<span>24시간 거래 · 암호화폐는 휴장이 없습니다</span>';
    } else if (q.market === 'KR') {
      html += '<span>시간외 단일가: <b>미확인</b> — 이 데이터 소스(Yahoo 일봉)는 제공하지 않습니다</span>';
    } else {
      var c = curCode();
      if (s.pre) {
        var prePct = isNum(q.prevClose) && q.prevClose > 0 ? (s.pre.price / q.prevClose - 1) * 100 : null;
        html += '<span>프리마켓 <b class="num">' + fp(s.pre.price) + '</b> <span class="num ' + signCls(prePct) + '">(' + pct(prePct) + ')</span> · ' + etHM(s.pre.time) + ' ET</span>';
      }
      if (s.post) {
        var postPct = isNum(q.prevClose) && q.prevClose > 0 ? (s.post.price / q.prevClose - 1) * 100 : null;
        html += '<span>애프터마켓 <b class="num">' + fp(s.post.price) + '</b> <span class="num ' + signCls(postPct) + '">(' + pct(postPct) + ')</span> · ' + etHM(s.post.time) + ' ET</span>';
      }
      if (!s.pre && !s.post) html += '<span>' + esc(s.note || '프리·애프터마켓 가격 미확인') + '</span>';
    }
    html += '</div>';
    html += '<div class="src">일봉 ' + esc(q.date) + ' · Yahoo Finance · ' + esc(q.tz || '') + ' 거래소 시간 기준' + (q.stale ? ' · 캐시(지연)' : '') + '</div>';
    el.innerHTML = html;
  }

  // -------------------------------------------------------------- indices card
  function renderIndices() {
    var el = $('#indicesBody');
    if (!el) return;
    if (!S.data || !S.data.ok) { el.innerHTML = S.err ? errorHtml(S.err) : loadingHtml(); return; }
    var list = (S.data.market && S.data.market.indices) ? S.data.market.indices : [];
    var html = '<div class="g2">';
    list.forEach(function (x) {
      if (!x.ok || !isNum(x.value)) {
        html += '<div class="idx"><div class="idx-h"><span class="idx-n">' + esc(x.name) + '</span><span class="mini-badge ' + (x.badge === 'KR' ? 'kr' : 'us') + '">' + esc(x.badge || '') + '</span></div>' +
          '<div class="idx-v na">미확인</div><div class="src">' + esc(x.error || '데이터 없음') + '</div></div>';
        return;
      }
      html += '<div class="idx"><div class="idx-h"><span class="idx-n">' + esc(x.name) + '</span><span class="mini-badge ' + (x.badge === 'KR' ? 'kr' : 'us') + '">' + esc(x.badge || '') + '</span></div>' +
        '<div class="idx-v num">' + num(x.value, 2) + '</div>' +
        '<div class="idx-c num ' + signCls(x.changePct) + '">' + pct(x.changePct) + '</div>' +
        '<div class="src">일봉 ' + esc(x.date) + ' · Yahoo Finance</div></div>';
    });
    html += '</div>';
    el.innerHTML = html;
  }

  // ---------------------------------------------------------------- macro card
  function gaugeHtml(value, min, max, ticks, color) {
    if (!isNum(value) || !(max > min)) return '<div class="gauge na">게이지 미확인</div>';
    var pos = Math.max(0, Math.min(100, (value - min) / (max - min) * 100));
    var tt = '';
    (ticks || []).forEach(function (k) {
      var p = Math.max(0, Math.min(100, (k - min) / (max - min) * 100));
      tt += '<span class="gt" style="left:' + p.toFixed(1) + '%">' + esc(String(k)) + '</span>';
    });
    return '<div class="gauge"><div class="gtrack"><div class="gfill" style="width:' + pos.toFixed(1) + '%;background:' + color + '"></div>' +
      '<span class="gmark" style="left:' + pos.toFixed(1) + '%"></span></div><div class="gticks num">' + tt + '</div></div>';
  }
  function stateColor(key) {
    if (key === 'stable') return '#3DDC97';
    if (key === 'normal') return '#9DB0CC';
    if (key === 'watch') return '#F5C451';
    if (key === 'warn' || key === 'danger' || key === 'panic') return '#FF8080';
    return '#5B7FAE';
  }
  function stateBadgeCls(key) {
    if (key === 'stable') return 'b-buy';
    if (key === 'watch' || key === 'normal') return 'b-watch';
    if (key === 'warn' || key === 'danger' || key === 'panic') return 'b-avoid';
    return 'b-na';
  }

  function renderMacro() {
    var el = $('#macroBody');
    if (!el) return;
    if (!S.data || !S.data.ok) { el.innerHTML = S.err ? errorHtml(S.err) : loadingHtml(); return; }
    var m = S.data.market || {};
    var cfg = S.load.cfg;
    var vix = m.vix || {}, dxy = m.dxy || {}, tnx = m.us10y || {}, btc = m.btc || {};
    var esc_ = m.escape || { items: [], count: 0, action: '' };
    var rec_ = m.recovery || { items: [], count: 0, action: '' };
    var cash = m.cashGuide || {};
    var html = '';

    html += '<div class="macro-badges">' +
      '<span class="badge b-watch">' + esc(m.envBadge || '미확인') + '</span>' +
      '<span class="badge sm b-hold">' + esc(m.envSummary || '') + '</span>' +
      '</div>';

    html += '<div class="g2 macro-grid">';
    // VIX
    html += '<div class="mcard"><div class="mcard-h"><span class="mcard-t">VIX 공포지수</span><span class="badge sm ' + stateBadgeCls(vix.stateKey) + '">' + esc(vix.state || '미확인') + '</span></div>' +
      '<div class="mcard-v num">' + (isNum(vix.value) ? num(vix.value, 2) : '미확인') + '<small class="' + signCls(vix.changePct) + '">' + pct(vix.changePct) + '</small></div>' +
      '<div class="mcard-l">' + esc(vix.line || '') + '</div>' +
      gaugeHtml(vix.value, 0, cfg.vix.gaugeMax, cfg.vix.ticks, stateColor(vix.stateKey)) +
      '<div class="src">일봉 ' + esc(vix.date || '미확인') + ' · Cboe · Yahoo Finance</div></div>';
    // DXY
    html += '<div class="mcard"><div class="mcard-h"><span class="mcard-t">달러인덱스 DXY</span><span class="badge sm ' + stateBadgeCls(dxy.stateKey) + '">' + esc(dxy.state || '미확인') + '</span></div>' +
      '<div class="mcard-v num">' + (isNum(dxy.value) ? num(dxy.value, 2) : '미확인') + '<small class="' + signCls(dxy.changePct) + '">' + pct(dxy.changePct) + '</small></div>' +
      '<div class="mcard-l">' + esc(dxy.line || '') + '</div>' +
      gaugeHtml(dxy.value, cfg.dxy.gaugeMin, cfg.dxy.gaugeMax, [cfg.dxy.warn], stateColor(dxy.stateKey)) +
      '<div class="src">일봉 ' + esc(dxy.date || '미확인') + ' · ICE · Yahoo Finance</div></div>';
    // US10Y
    html += '<div class="mcard"><div class="mcard-h"><span class="mcard-t">미 10년물 금리</span><span class="badge sm ' + stateBadgeCls(tnx.stateKey) + '">' + esc(tnx.state || '미확인') + '</span></div>' +
      '<div class="mcard-v num">' + (isNum(tnx.value) ? num(tnx.value, 2) + '%' : '미확인') + '<small class="' + signCls(tnx.changePct) + '">' + pct(tnx.changePct) + '</small></div>' +
      '<div class="mcard-l">' + esc(tnx.line || '') + '</div>' +
      gaugeHtml(tnx.value, cfg.us10y.gaugeMin, cfg.us10y.gaugeMax, cfg.us10y.ticks, stateColor(tnx.stateKey)) +
      '<div class="src">일봉 ' + esc(tnx.date || '미확인') + ' · Cboe · Yahoo Finance</div></div>';
    // BTC
    var wt = btc.weeklyTrend || {};
    html += '<div class="mcard"><div class="mcard-h"><span class="mcard-t">비트코인 (BTC)</span><span class="badge sm ' + (isNum(btc.value) ? 'b-hold' : 'b-na') + '">' + (isNum(btc.ma200GapPct) ? (btc.ma200GapPct >= 0 ? '200일선 위' : '200일선 아래') : '미확인') + '</span></div>' +
      '<div class="mcard-v num">' + (isNum(btc.value) ? fpUSD(btc.value) : '미확인') + '<small class="' + signCls(btc.changePct) + '">' + pct(btc.changePct) + '</small></div>' +
      '<div class="mcard-sub num">원화 ' + (isNum(btc.krw) ? Math.round(btc.krw).toLocaleString('ko-KR') + '원' : '미확인') + ' <span class="dim">(환율 ' + (isNum(btc.usdkrw) ? num(btc.usdkrw, 2) : '미확인') + ')</span></div>' +
      '<div class="mcard-sub num">200일선 대비 ' + pct(btc.ma200GapPct) + ' · 주봉 추세 ' + (wt.count != null ? wt.count + '/' + wt.max : '미확인') + '</div>' +
      '<div class="mcard-sub">실현가격 대비: <span class="na">미확인</span> <span class="dim">(' + esc(btc.realizedNote || '온체인 데이터 미연동') + ')</span></div>' +
      gaugeHtml(btc.value, btc.low52, btc.high52, [], '#F5C451') +
      '<div class="src">일봉 ' + esc(btc.date || '미확인') + ' · Yahoo Finance · 52주 ' + (isNum(btc.low52) ? fpUSD(btc.low52) : '미확인') + '~' + (isNum(btc.high52) ? fpUSD(btc.high52) : '미확인') + '</div></div>';
    html += '</div>';

    // 탈출 / 회복 스텝
    html += '<div class="macro-steps">';
    html += '<div class="steps"><div class="steps-h"><span>탈출 4단계</span><b class="num ' + (esc_.count >= 3 ? 'red' : (esc_.count >= 2 ? 'gold' : 'muted')) + '">' + esc_.count + '/' + esc_.max + '</b></div>' +
      '<div class="segbar s4">' + (esc_.items || []).map(function (x) { return '<div class="seg' + (x.hit === true ? ' on-red' : '') + '"></div>'; }).join('') + '</div>' +
      '<div class="steplist">' + (esc_.items || []).map(function (x, i) {
        var vv = '';
        if (x.key === 'vix') vv = isNum(x.value) ? num(x.value, 2) : '미확인';
        else if (x.key === 'dxy') vv = isNum(x.value) ? num(x.value, 2) : '미확인';
        else if (x.key === 'us10y') vv = isNum(x.value) ? num(x.value, 2) + '%' : '미확인';
        else if (x.key === 'index200') vv = isNum(x.value) ? num(x.value, 2) + (isNum(x.thr) ? ' / 200일선 ' + num(x.thr, 2) : '') : '미확인';
        var mark = x.hit === true ? '✓' : (x.hit === null || x.hit === undefined ? '?' : '–');
        return '<div class="stepi' + (x.hit === true ? ' hit' : '') + (x.hit === null || x.hit === undefined ? ' unk' : '') + '"><span class="si">' + mark + '</span><span>' + (i + 1) + '. ' + esc(x.label) + '</span><span class="sv num">' + esc(vv) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="stepact">' + esc(esc_.action || '') + '</div></div>';

    html += '<div class="steps"><div class="steps-h"><span>회복 3단계</span><b class="num ' + (rec_.count >= 2 ? 'mint' : 'muted') + '">' + rec_.count + '/' + rec_.max + '</b></div>' +
      '<div class="segbar s3">' + (rec_.items || []).map(function (x) { return '<div class="seg' + (x.hit === true ? ' on-mint' : '') + '"></div>'; }).join('') + '</div>' +
      '<div class="steplist">' + (rec_.items || []).map(function (x, i) {
        var mark = x.hit === true ? '✓' : (x.hit === null || x.hit === undefined ? '?' : '–');
        return '<div class="stepi r' + (x.hit === true ? ' hit' : '') + (x.hit === null || x.hit === undefined ? ' unk' : '') + '"><span class="si">' + mark + '</span><span>' + (i + 1) + '. ' + esc(x.label) + '</span><span class="sv">' + (x.hit === true ? '충족' : (x.hit === null || x.hit === undefined ? '미확인' : '미충족')) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="stepact ' + (rec_.count >= 2 ? 'mint' : 'blue') + '">' + esc(rec_.action || '') + '</div></div>';
    html += '</div>';

    html += '<div class="cashbox"><span class="ck">현금 비중 가이드</span><span class="cv num">' + esc(cash.range || '미확인') + '</span>' +
      (cash.note ? '<span class="cn">' + esc(cash.note) + '</span>' : '') +
      '<span class="cn">탈출 0~1단계 40~50% · 2단계 50% 이상 · 3단계 60~70% · 4단계 현금화 검토 · 회복 2단계 이상+탈출 1단계 이하 → 30~40%</span></div>';
    html += '<div class="src">기준 지수: ' + esc((m.baseIndex || {}).name || '미확인') + ' (' + esc((m.baseIndex || {}).date || '') + ') · VIX·DXY·미10년물 일봉 · Yahoo Finance · ' + esc((m.qqq || {}).name || 'QQQ') + ' ' + esc((m.qqq || {}).trend || '미확인') + '</div>';
    el.innerHTML = html;
  }

  // -------------------------------------------------------------- chart card
  var TF_TABS = [{ v: 'd', n: '일봉' }, { v: 'w', n: '주봉' }, { v: 'm', n: '월봉' }, { v: 'm5', n: '분봉' }];
  var STRAT_TABS = [{ v: 'rev', n: '역추세', sub: '찐공포' }, { v: 'trend', n: '추세매매', sub: '정배열' }, { v: 'break', n: '전환돌파', sub: '돌파' }, { v: 'box', n: '박스권', sub: '밴드' }];
  var STRAT_DESC = {
    rev: '우상향 추세 vs 하락 추세 분리 · 하락 추세 구간은 패닉 매수만 · ',
    trend: '정배열(MA20>MA60>MA100) + 주봉 20주선 위에서 눌림 매수 · 주봉 20주선 하회 시 추세매수 금지 · ',
    break: '20봉 최고·박스 상단 돌파를 거래량 20봉 평균 1.2배 동반 시 확인 · 윗꼬리 실패 시 회피 · ',
    box: '박스권: 볼린저 하단 지지 매수 · 상단 저항 익절 · 100일선 기울기 평탄할 때만 · '
  };
  var TOGGLES = [{ k: 'ma', n: '이동평균' }, { k: 'bb', n: '볼린저' }, { k: 'sig', n: '신호' }, { k: 'ref', n: '기준선' }, { k: 'trend', n: '추세선' }, { k: 'log', n: '로그' }];

  function renderChartCard() {
    var d = S.data;
    var tfEl = $('#chartTf'), stEl = $('#chartTabs'), descEl = $('#chartDesc'), bgEl = $('#chartBadges'), perEl = $('#periodRow'), togEl = $('#togRow'), wrap = $('#canvasWrap');
    if (!tfEl) return;
    tfEl.innerHTML = TF_TABS.map(function (t) {
      return '<button type="button" class="tab' + (S.tf === t.v ? ' on' : '') + '" data-act="tf" data-v="' + t.v + '">' + t.n + '</button>';
    }).join('');
    stEl.innerHTML = STRAT_TABS.map(function (t) {
      return '<button type="button" class="tab' + (S.strat === t.v ? ' on' : '') + '" data-act="strat" data-v="' + t.v + '">' + t.n + '<span class="th">' + t.sub + '</span></button>';
    }).join('');
    var cfg = S.load.cfg;
    perEl.innerHTML = (cfg.periods || [60, 120, 250, 500]).map(function (p) {
      return '<button type="button" class="pbtn' + (S.period === p ? ' on' : '') + '" data-act="period" data-n="' + p + '">' + p + '일</button>';
    }).join('');
    togEl.innerHTML = TOGGLES.map(function (t) {
      return '<button type="button" class="tog' + (S.toggles[t.k] ? ' on' : '') + '" data-act="tog" data-v="' + t.k + '" aria-pressed="' + (S.toggles[t.k] ? 'true' : 'false') + '">' + t.n + '</button>';
    }).join('');

    if (!d || !d.ok) {
      descEl.textContent = ''; bgEl.innerHTML = '';
      $('#chartLegend').innerHTML = ''; $('#chartNav').innerHTML = ''; $('#safety').innerHTML = '';
      if (S.tf !== 'm5') {
        if (!document.getElementById('cv')) wrap.innerHTML = '<canvas id="cv"></canvas>';
      }
      return;
    }
    var q = d.quote, st = d.strategies || {};
    var stratKey = (S.strat === 'rev') ? 'rev' : S.strat;
    descEl.textContent = STRAT_DESC[S.strat] + ((st[stratKey] || {}).state || '');
    var base = (S.data.market && S.data.market.baseIndex) || {};
    var qqq = (S.data.market && S.data.market.qqq) || {};
    var stdBadge = q.market === 'KR' ? '국장 기준' : (q.market === 'CR' ? '코인 기준' : '미장 기준');
    bgEl.innerHTML = '<span class="mini-badge">' + stdBadge + '</span>' +
      '<span class="mini-badge">' + esc(base.name || '기준 지수') + ' 200일선 ' + (base.aboveMa200 === true ? '위' : (base.aboveMa200 === false ? '아래' : '미확인')) + '</span>' +
      '<span class="mini-badge">나스닥100(QQQ) ' + esc(qqq.trend || '미확인') + '</span>' +
      '<span class="mini-badge">기준 타임프레임 ' + (S.tf === 'd' ? '일봉' : (S.tf === 'w' ? '주봉' : (S.tf === 'm' ? '월봉' : '분봉'))) + '</span>';

    if (S.tf === 'm5') {
      wrap.innerHTML = '<div class="chart-na">분봉 데이터는 지원하지 않습니다 — 일봉 · 주봉 · 월봉 중에서 선택하세요.</div>';
      $('#chartLegend').innerHTML = '';
      $('#chartNav').innerHTML = '';
    } else if (!document.getElementById('cv')) {
      wrap.innerHTML = '<canvas id="cv"></canvas>';
    }
    renderSafety();
    drawChart();
  }

  function renderSafety() {
    var el = $('#safety');
    if (!el) return;
    var d = S.data;
    if (!d || !d.ok) { el.innerHTML = ''; return; }
    var lv = d.levels, ind = d.indicators, price = d.quote.price;
    function toNow(v) { return (isNum(v) && isNum(price) && price > 0) ? (v / price - 1) * 100 : null; }
    var html = '';
    html += '<div class="scell b-break"><div class="k">① 상단 돌파·홀딩</div><div class="v num blue">' + fp(lv.high20) + '</div><div class="s num">' + pct(toNow(lv.high20), 1) + ' · 20봉 최고</div><div class="s num">박스 상단 ' + fp(lv.boxTop) + ' ' + pct(toNow(lv.boxTop), 1) + '</div></div>';
    html += '<div class="scell b-take"><div class="k">② 1차 분할 익절</div><div class="v num gold">' + fp(lv.target1) + '</div><div class="s num">' + pct(toNow(lv.target1), 1) + ' · ' + esc(lv.target1Src || '') + '</div></div>';
    html += '<div class="scell b-sup"><div class="k">③ 깨지면 안 되는 지지</div><div class="v num mint">' + fp(lv.bbLower) + '</div><div class="s num">' + pct(toNow(lv.bbLower), 1) + ' · 볼린저 하단</div><div class="s num">찐공포 밴드 하단 ' + fp(lv.panicLower) + ' ' + pct(toNow(lv.panicLower), 1) + '</div></div>';
    html += '<div class="scell b-stop"><div class="k">④ 최종 손절</div><div class="v num red">' + fp(lv.stop) + '</div><div class="s num">' + pct(toNow(lv.stop), 1) + ' · 2차 매수 −0.5 ATR</div><div class="s">종가 이탈 시 계획 무효</div></div>';
    el.innerHTML = html;
  }

  // -------------------------------------------------------------- indicators
  function smaArr(a, n) {
    var o = new Array(a.length); var s = 0;
    for (var i = 0; i < a.length; i++) { s += a[i]; if (i >= n) s -= a[i - n]; o[i] = (i >= n - 1) ? s / n : null; }
    return o;
  }
  function sdArr(a, n) {
    var o = new Array(a.length);
    for (var i = 0; i < a.length; i++) o[i] = null;
    for (var j = n - 1; j < a.length; j++) {
      var m = 0, k;
      for (k = j - n + 1; k <= j; k++) m += a[k];
      m /= n;
      var v = 0;
      for (k = j - n + 1; k <= j; k++) { var d = a[k] - m; v += d * d; }
      o[j] = Math.sqrt(v / n);
    }
    return o;
  }
  function rsiArr(a, n) {
    var o = new Array(a.length);
    for (var i = 0; i < a.length; i++) o[i] = null;
    if (a.length <= n) return o;
    var g = 0, l = 0, k;
    for (k = 1; k <= n; k++) { var d = a[k] - a[k - 1]; if (d > 0) g += d; else l -= d; }
    var ag = g / n, al = l / n;
    o[n] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    for (k = n + 1; k < a.length; k++) {
      var dd = a[k] - a[k - 1];
      ag = (ag * (n - 1) + (dd > 0 ? dd : 0)) / n;
      al = (al * (n - 1) + (dd < 0 ? -dd : 0)) / n;
      o[k] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    }
    return o;
  }
  function stochArr(h, l, c, n) {
    var o = new Array(c.length);
    for (var i = 0; i < c.length; i++) {
      if (i < n - 1) { o[i] = null; continue; }
      var hh = -Infinity, ll = Infinity;
      for (var k = i - n + 1; k <= i; k++) { if (h[k] > hh) hh = h[k]; if (l[k] < ll) ll = l[k]; }
      o[i] = (hh === ll) ? 50 : (c[i] - ll) / (hh - ll) * 100;
    }
    return o;
  }
  function cciArr(h, l, c, n) {
    var o = new Array(c.length);
    var tp = new Array(c.length);
    for (var i = 0; i < c.length; i++) tp[i] = (h[i] + l[i] + c[i]) / 3;
    for (var j = 0; j < c.length; j++) {
      if (j < n - 1) { o[j] = null; continue; }
      var m = 0, k;
      for (k = j - n + 1; k <= j; k++) m += tp[k];
      m /= n;
      var md = 0;
      for (k = j - n + 1; k <= j; k++) md += Math.abs(tp[k] - m);
      md /= n;
      o[j] = md === 0 ? 0 : (tp[j] - m) / (0.015 * md);
    }
    return o;
  }
  function resampleBars(bars, tf) {
    if (tf === 'd') return bars;
    var out = [], cur = null, key = null;
    for (var i = 0; i < bars.length; i++) {
      var b = bars[i];
      var d = new Date(b[0] * 1000);
      var k;
      if (tf === 'w') {
        var day = (d.getUTCDay() + 6) % 7;
        k = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day)).toISOString().slice(0, 10);
      } else {
        k = d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1);
      }
      if (k !== key) {
        if (cur) out.push(cur);
        key = k;
        cur = { t: b[0], o: b[1], h: b[2], l: b[3], c: b[4], v: b[5] };
      } else {
        cur.t = b[0];
        if (b[2] > cur.h) cur.h = b[2];
        if (b[3] < cur.l) cur.l = b[3];
        cur.c = b[4];
        cur.v += b[5];
      }
    }
    if (cur) out.push(cur);
    return out;
  }
  function getChartSeries() {
    var barsAll = (S.data && S.data.bars) ? S.data.bars : [];
    var bars = (S.tf === 'd') ? barsAll.map(function (b) { return { t: b[0], o: b[1], h: b[2], l: b[3], c: b[4], v: b[5] }; }) : resampleBars(barsAll, S.tf);
    var c = bars.map(function (b) { return b.c; });
    var h = bars.map(function (b) { return b.h; });
    var l = bars.map(function (b) { return b.l; });
    var v = bars.map(function (b) { return b.v; });
    var ma5 = smaArr(c, 5), ma20 = smaArr(c, 20), ma60 = smaArr(c, 60), ma100 = smaArr(c, 100);
    var sd20 = sdArr(c, 20);
    var bbUp = [], bbLo = [], pctB = [];
    for (var i = 0; i < c.length; i++) {
      if (ma20[i] != null && sd20[i] != null) {
        bbUp[i] = ma20[i] + 2 * sd20[i]; bbLo[i] = ma20[i] - 2 * sd20[i];
        pctB[i] = (bbUp[i] > bbLo[i]) ? (c[i] - bbLo[i]) / (bbUp[i] - bbLo[i]) * 100 : null;
      } else { bbUp[i] = null; bbLo[i] = null; pctB[i] = null; }
    }
    var ser = {
      bars: bars, c: c, h: h, l: l, v: v, ma5: ma5, ma20: ma20, ma60: ma60, ma100: ma100,
      bbUp: bbUp, bbLo: bbLo, pctB: pctB,
      k14: stochArr(h, l, c, 14), cci20: cciArr(h, l, c, 20), rsi14: rsiArr(c, 14)
    };
    return ser;
  }
  function computeSignals(ser, strat) {
    var out = [];
    var n = ser.bars.length, c = ser.c, h = ser.h, v = ser.v;
    for (var i = 20; i < n; i++) {
      if (strat === 'rev') {
        var pb = ser.pctB[i], k = ser.k14[i], cc = ser.cci20[i], r = ser.rsi14[i];
        if (pb != null && k != null && cc != null && r != null && pb <= 2 && k <= 15 && cc <= -130 && r <= 28) out.push({ i: i, type: 'buy' });
      } else if (strat === 'trend') {
        var m20 = ser.ma20, m60 = ser.ma60, m100 = ser.ma100;
        if (m20[i] != null && m60[i] != null && m20[i - 1] != null && m60[i - 1] != null) {
          if (m20[i] > m60[i] && m20[i - 1] <= m60[i - 1]) out.push({ i: i, type: 'buy' });
          if (m20[i] < m60[i] && m20[i - 1] >= m60[i - 1]) out.push({ i: i, type: 'sell' });
        }
        if (m20[i] != null && m60[i] != null && m100[i] != null && m20[i] > m60[i] && m60[i] > m100[i] && c[i - 1] <= m20[i - 1] && c[i] > m20[i]) out.push({ i: i, type: 'buy' });
      } else if (strat === 'break') {
        var hi = -Infinity, kk, vs = 0;
        for (kk = i - 20; kk < i; kk++) { if (h[kk] > hi) hi = h[kk]; vs += v[kk]; }
        var va = vs / 20;
        if (c[i] > hi && va > 0 && v[i] >= 1.2 * va) out.push({ i: i, type: 'buy' });
      } else if (strat === 'box') {
        if (ser.bbLo[i] != null && ser.bbUp[i] != null) {
          if (c[i] <= ser.bbLo[i]) out.push({ i: i, type: 'buy' });
          if (c[i] >= ser.bbUp[i]) out.push({ i: i, type: 'sell' });
        }
      }
    }
    return out;
  }

  // ------------------------------------------------------------------ drawing
  function drawChart() {
    var d = S.data;
    if (!d || !d.ok || S.tf === 'm5') return;
    var cv = document.getElementById('cv');
    var wrap = document.getElementById('canvasWrap');
    if (!cv || !wrap) return;
    var W = Math.max(260, wrap.clientWidth || 340);
    var H = 318;
    var dpr = Math.min(3, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    var ser = getChartSeries();
    var n = ser.bars.length;
    if (n < 5) return;
    var size = Math.min(n, Math.max(15, S.win.size || S.period));
    var off = Math.min(Math.max(0, S.win.off || 0), Math.max(0, n - size));
    S.win.size = size; S.win.off = off;
    var start = n - size - off, end = n - off;

    var padL = 4, padR = 56, padT = 8, rsiH = 56, gapH = 10, axisH = 16;
    var priceTop = padT, priceBot = H - axisH - 6 - rsiH - gapH;
    var rsiTop = priceBot + gapH, rsiBot = rsiTop + rsiH;
    var plotW = W - padL - padR;
    var slot = plotW / size;

    var lo = Infinity, hi = -Infinity, i;
    for (i = start; i < end; i++) {
      if (ser.l[i] < lo) lo = ser.l[i];
      if (ser.h[i] > hi) hi = ser.h[i];
      if (S.toggles.bb && ser.bbLo[i] != null && ser.bbLo[i] < lo) lo = ser.bbLo[i];
      if (S.toggles.bb && ser.bbUp[i] != null && ser.bbUp[i] > hi) hi = ser.bbUp[i];
    }
    if (!(hi > lo)) { hi = lo * 1.01 + 1; lo = lo * 0.99 - 1; }
    var pad = (hi - lo) * 0.05;
    lo -= pad; hi += pad;
    if (S.toggles.log && lo > 0) { lo = Math.log(lo); hi = Math.log(hi); }
    function yOf(v) {
      var t = S.toggles.log ? Math.log(Math.max(v, 1e-9)) : v;
      return priceTop + (hi - t) / (hi - lo) * (priceBot - priceTop);
    }
    function xOf(idx) { return padL + (idx - start + 0.5) * slot; }

    // grid
    ctx.font = '500 9.5px Pretendard, -apple-system, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = 'rgba(36,52,79,.55)';
    ctx.lineWidth = 1;
    for (var g = 0; g <= 4; g++) {
      var gy = priceTop + (priceBot - priceTop) * g / 4;
      ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(W - padR + 2, gy); ctx.stroke();
      var gv = S.toggles.log ? Math.exp(hi - (hi - lo) * g / 4) : (hi - (hi - lo) * g / 4);
      ctx.fillStyle = '#7F92AE';
      ctx.textAlign = 'left';
      ctx.fillText(fmtAxis(gv), W - padR + 4, gy);
    }

    // candles
    var upC = S.flip ? '#5B8CFF' : '#FF6B6B';
    var dnC = S.flip ? '#FF6B6B' : '#5B8CFF';
    var bw = Math.max(1, Math.min(11, slot * 0.62));
    for (i = start; i < end; i++) {
      var b = ser.bars[i];
      var up = b.c >= b.o;
      ctx.strokeStyle = up ? upC : dnC;
      ctx.fillStyle = up ? upC : dnC;
      var x = xOf(i);
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, yOf(b.h)); ctx.lineTo(x, yOf(b.l)); ctx.stroke();
      var yO = yOf(b.o), yC = yOf(b.c);
      var top = Math.min(yO, yC), hh = Math.max(1, Math.abs(yC - yO));
      ctx.fillRect(x - bw / 2, top, bw, hh);
    }

    function drawLine(arr, color, width, dash) {
      ctx.save();
      ctx.strokeStyle = color; ctx.lineWidth = width || 1.2;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      var started = false;
      for (var j = start; j < end; j++) {
        var val = arr[j];
        if (val == null || !isFinite(val)) { started = false; continue; }
        var px = xOf(j), py = yOf(val);
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    if (S.toggles.bb) {
      drawLine(ser.bbUp, 'rgba(107,176,255,.55)', 1, null);
      drawLine(ser.bbLo, 'rgba(107,176,255,.55)', 1, null);
      drawLine(ser.ma20, 'rgba(107,176,255,.35)', 1, [2, 3]);
    }
    if (S.toggles.ma) {
      drawLine(ser.ma5, '#F5C451', 1.3, null);
      drawLine(ser.ma20, '#5CC8FF', 1.3, null);
      drawLine(ser.ma60, '#A78BFA', 1.3, null);
      drawLine(ser.ma100, '#E9EFF9', 1.4, [4, 3]);
    }

    // trend line (least squares over visible closes)
    if (S.toggles.trend) {
      var sx = 0, sy = 0, sxx = 0, sxy = 0, cnt = 0;
      for (i = start; i < end; i++) {
        var tv = S.toggles.log ? Math.log(Math.max(ser.c[i], 1e-9)) : ser.c[i];
        sx += i; sy += tv; sxx += i * i; sxy += i * tv; cnt++;
      }
      if (cnt > 2) {
        var den = cnt * sxx - sx * sx;
        if (den !== 0) {
          var a2 = (cnt * sxy - sx * sy) / den, b2 = (sy - a2 * sx) / cnt;
          var v0 = S.toggles.log ? Math.exp(a2 * start + b2) : (a2 * start + b2);
          var v1 = S.toggles.log ? Math.exp(a2 * (end - 1) + b2) : (a2 * (end - 1) + b2);
          ctx.save(); ctx.strokeStyle = 'rgba(245,196,81,.55)'; ctx.lineWidth = 1.2; ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.moveTo(xOf(start), yOf(v0)); ctx.lineTo(xOf(end - 1), yOf(v1)); ctx.stroke(); ctx.restore();
        }
      }
    }

    // reference lines
    if (S.toggles.ref) {
      var lv = d.levels || {};
      var refs = [
        { v: lv.high20, c: '#6BB0FF', l: '돌파' },
        { v: lv.target1, c: '#F5C451', l: '익절' },
        { v: lv.bbLower, c: '#3DDC97', l: '지지' },
        { v: lv.stop, c: '#FF8080', l: '손절' },
        { v: d.quote.price, c: '#E9EFF9', l: '현재' }
      ];
      ctx.font = '600 9.5px Pretendard, -apple-system, sans-serif';
      refs.forEach(function (r) {
        if (!isNum(r.v)) return;
        var tv2 = S.toggles.log ? Math.log(r.v) : r.v;
        if (tv2 < lo || tv2 > hi) return;
        var yy = priceTop + (hi - tv2) / (hi - lo) * (priceBot - priceTop);
        ctx.save();
        ctx.strokeStyle = r.c; ctx.lineWidth = 1; ctx.setLineDash(r.l === '현재' ? [1, 3] : [3, 3]);
        ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(W - padR + 2, yy); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = r.c; ctx.textAlign = 'left';
        ctx.fillText(r.l, padL + 2, yy - 6);
        ctx.restore();
      });
    }

    // signals
    if (S.toggles.sig) {
      var sigs = computeSignals(ser, S.strat);
      sigs.forEach(function (sg) {
        if (sg.i < start || sg.i >= end) return;
        var sx2 = xOf(sg.i);
        var isBuy = sg.type === 'buy';
        var yy2 = isBuy ? yOf(ser.l[sg.i]) + 7 : yOf(ser.h[sg.i]) - 7;
        ctx.beginPath();
        if (isBuy) { ctx.moveTo(sx2, yy2 + 5); ctx.lineTo(sx2 - 3.5, yy2 - 1); ctx.lineTo(sx2 + 3.5, yy2 - 1); }
        else { ctx.moveTo(sx2, yy2 - 5); ctx.lineTo(sx2 - 3.5, yy2 + 1); ctx.lineTo(sx2 + 3.5, yy2 + 1); }
        ctx.closePath();
        ctx.fillStyle = isBuy ? '#3DDC97' : '#FF8080';
        ctx.fill();
      });
    }

    // RSI pane
    ctx.fillStyle = 'rgba(19,29,49,.55)';
    ctx.fillRect(padL, rsiTop, plotW, rsiH);
    function yr(v) { return rsiTop + (100 - Math.max(0, Math.min(100, v))) / 100 * rsiH; }
    ctx.save();
    ctx.strokeStyle = 'rgba(157,176,204,.35)'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    [30, 70].forEach(function (t) {
      ctx.beginPath(); ctx.moveTo(padL, yr(t)); ctx.lineTo(W - padR + 2, yr(t)); ctx.stroke();
      ctx.fillStyle = '#7F92AE'; ctx.textAlign = 'left'; ctx.font = '500 9px Pretendard, -apple-system, sans-serif';
      ctx.fillText(String(t), W - padR + 4, yr(t));
    });
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = '#A78BFA'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    var st = false;
    for (i = start; i < end; i++) {
      var rv = ser.rsi14[i];
      if (rv == null) { st = false; continue; }
      var rx = xOf(i), ry = yr(rv);
      if (!st) { ctx.moveTo(rx, ry); st = true; } else ctx.lineTo(rx, ry);
    }
    ctx.stroke();
    ctx.restore();
    var lastRsi = ser.rsi14[end - 1];
    if (lastRsi != null) {
      ctx.beginPath(); ctx.arc(xOf(end - 1), yr(lastRsi), 2.6, 0, Math.PI * 2);
      ctx.fillStyle = '#F5C451'; ctx.fill();
      ctx.fillStyle = '#E9EFF9'; ctx.font = '700 10px Pretendard, -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('RSI ' + lastRsi.toFixed(1), padL + 4, rsiTop + 10);
    }

    // x axis labels
    ctx.font = '500 9.5px Pretendard, -apple-system, sans-serif';
    ctx.fillStyle = '#7F92AE'; ctx.textBaseline = 'middle';
    var tickCount = W > 520 ? 6 : 4;
    for (var k2 = 0; k2 < tickCount; k2++) {
      var idx2 = start + Math.round((size - 1) * (k2 / (tickCount - 1)));
      if (idx2 >= end) idx2 = end - 1;
      var dt = new Date(ser.bars[idx2].t * 1000);
      var lab = S.tf === 'm' ? (dt.getUTCFullYear() + '-' + String(dt.getUTCMonth() + 1).padStart(2, '0')) : (String(dt.getUTCMonth() + 1).padStart(2, '0') + '-' + String(dt.getUTCDate()).padStart(2, '0'));
      ctx.textAlign = k2 === 0 ? 'left' : (k2 === tickCount - 1 ? 'right' : 'center');
      ctx.fillText(lab, Math.max(padL, Math.min(W - padR, xOf(idx2))), H - axisH / 2 - 1);
    }

    // legend + nav text
    var li = end - 1;
    function lvOr(arr, v) { return (arr[li] != null) ? fmtPriceAxis(arr[li], d.quote.currency) : '미확인'; }
    var legend = '';
    legend += '<i style="background:#F5C451"></i>MA5 ' + lvOr(ser.ma5) + ' · ';
    legend += '<i style="background:#5CC8FF"></i>MA20 ' + lvOr(ser.ma20) + ' · ';
    legend += '<i style="background:#A78BFA"></i>MA60 ' + lvOr(ser.ma60) + '<br>';
    legend += '<i style="background:rgba(107,176,255,.6)"></i>볼린저(20,2) ' + (ser.bbLo[li] != null ? fmtPriceAxis(ser.bbLo[li], d.quote.currency) + '~' + fmtPriceAxis(ser.bbUp[li], d.quote.currency) : '미확인') + ' · ';
    legend += '<i style="background:#E9EFF9"></i>100일선 ' + lvOr(ser.ma100) + '<br>';
    legend += '<i style="background:#FF6B6B"></i>상승 ' + (S.flip ? '파랑' : '빨강') + ' · <i style="background:#5B8CFF"></i>하락 ' + (S.flip ? '빨강' : '파랑') + ' · RSI14 ' + (ser.rsi14[li] != null ? ser.rsi14[li].toFixed(1) : '미확인');
    var lgEl = $('#chartLegend');
    if (lgEl) lgEl.innerHTML = legend;

    var nav = $('#chartNav');
    if (nav) {
      var d0 = new Date(ser.bars[start].t * 1000), d1 = new Date(ser.bars[end - 1].t * 1000);
      function ds(dt) { return dt.getUTCFullYear() + '-' + String(dt.getUTCMonth() + 1).padStart(2, '0') + '-' + String(dt.getUTCDate()).padStart(2, '0'); }
      nav.innerHTML = '<button type="button" class="nbtn" data-act="pan" data-v="l" aria-label="과거로 이동">◀ 과거</button>' +
        '<span class="rng num">' + ds(d0) + ' ~ ' + ds(d1) + ' · ' + size + '봉</span>' +
        '<button type="button" class="nbtn" data-act="pan" data-v="r" aria-label="최근으로 이동">최근 ▶</button>' +
        '<button type="button" class="nbtn" data-act="zoom" data-v="in" aria-label="확대">＋</button>' +
        '<button type="button" class="nbtn" data-act="zoom" data-v="out" aria-label="축소">−</button>';
    }
  }

  function fmtAxis(v) {
    var a = Math.abs(v);
    if (a >= 1000) return Math.round(v).toLocaleString('en-US');
    if (a >= 100) return v.toFixed(1);
    if (a >= 1) return v.toFixed(2);
    return v.toFixed(4);
  }
  function fmtPriceAxis(v, cur) {
    var a = Math.abs(v);
    if (cur === 'KRW') return Math.round(v).toLocaleString('ko-KR');
    if (a >= 1000) return '$' + Math.round(v).toLocaleString('en-US');
    if (a >= 1) return '$' + v.toFixed(2);
    return '$' + v.toFixed(4);
  }

  // -------------------------------------------------------------- criteria
  function condRow(x, isSell) {
    var v = isNum(x.value) ? (x.key === 'cci' ? x.value.toFixed(1) : x.value.toFixed(1)) : '미확인';
    return '<div class="cond' + (isSell ? ' sell' : '') + (x.hit ? ' hit' : '') + '">' +
      '<span class="cond-n">' + esc(x.name) + '</span>' +
      '<span class="cond-v num">' + esc(v) + '</span>' +
      '<span class="cond-t num">' + esc(x.op || '') + ' ' + esc(String(x.thr)) + '</span>' +
      '<span class="cond-i">' + (x.hit ? '✓' : '✗') + '</span></div>';
  }

  function renderCriteria() {
    var el = $('#criteriaBody');
    if (!el) return;
    if (!S.data || !S.data.ok) { el.innerHTML = S.err ? errorHtml(S.err) : loadingHtml(); return; }
    var d = S.data, lv = d.levels, ind = d.indicators, cr = d.criteria, q = d.quote, wk = d.weekly, cfg = S.load.cfg;
    var price = q.price;
    function toNow(v) { return (isNum(v) && isNum(price) && price > 0) ? (v / price - 1) * 100 : null; }
    var avgBuy = (lv.firstBuy + lv.secondBuy) / 2;
    function toAvg(v) { return (isNum(v) && avgBuy > 0) ? (v / avgBuy - 1) * 100 : null; }
    var html = '';

    // 어디서 매수하나
    html += '<div class="sub-title">어디서 매수하나 <span class="src">일봉 ' + esc(q.date) + ' 기준</span></div>';
    html += '<div class="g4">' +
      '<div class="cell"><div class="k">1차 매수</div><div class="v num gold">' + fp(lv.firstBuy) + '</div><div class="s num ' + signCls(toNow(lv.firstBuy)) + '">' + pct(toNow(lv.firstBuy), 1) + '</div></div>' +
      '<div class="cell"><div class="k">2차 바닥</div><div class="v num gold">' + fp(lv.secondBuy) + '</div><div class="s num ' + signCls(toNow(lv.secondBuy)) + '">' + pct(toNow(lv.secondBuy), 1) + '</div></div>' +
      '<div class="cell"><div class="k">1차 목표</div><div class="v num mint">' + fp(lv.target1) + '</div><div class="s num">매수평균 대비 ' + pct(toAvg(lv.target1), 1) + '</div></div>' +
      '<div class="cell"><div class="k">손절</div><div class="v num red">' + fp(lv.stop) + '</div><div class="s num ' + signCls(toNow(lv.stop)) + '">' + pct(toNow(lv.stop), 1) + '</div></div>' +
      '</div>';
    var verdictLine;
    if (price > lv.firstBuy) {
      verdictLine = '지금은 매수 자리가 아닙니다. 1차 ' + fp(lv.firstBuy) + '까지 ' + ((price / lv.firstBuy - 1) * 100).toFixed(1) + '% 더 내려와야 하고, 2차는 ' + fp(lv.secondBuy) + '입니다.';
    } else if (price > lv.secondBuy) {
      verdictLine = '현재가가 1차 매수 구간(' + fp(lv.firstBuy) + ') 이하입니다. 종가가 밴드 안으로 회복하고 거래량이 20봉 평균 1.2배 이상일 때 1차 분할(비중 50%)을 검토합니다. 2차는 ' + fp(lv.secondBuy) + '입니다.';
    } else {
      verdictLine = '현재가가 2차 매수 구간(' + fp(lv.secondBuy) + ') 이하입니다. 찐공포 4/4와 종가 회복·거래량 확인 전에는 분할을 멈춥니다. 손절 ' + fp(lv.stop) + ' 종가 이탈 시 계획 무효.';
    }
    html += '<div class="note">' + esc(verdictLine) + '</div>';

    // 매수·매도 기준
    html += '<div class="divider"></div>';
    html += '<div class="sub-title">매수·매도 기준 (찐공포 참고용) <span class="src">기준 타임프레임: 일봉 · 기준일 ' + esc(q.date) + '</span></div>';
    html += '<div class="cond-h"><span class="cat">매수 4조건 동시 충족 <span class="badge sm ' + (cr.buyCount === 4 ? 'b-buy' : 'b-na') + '">현재 ' + cr.buyCount + '/4</span></span>' +
      '<span class="src">' + (cr.above100 ? '100일선 위 → 완화 기준' : '100일선 아래 → 엄격 기준') + '</span></div>';
    (cr.buyItems || []).forEach(function (x) { html += condRow(x, false); });
    html += '<div class="note">100일선 ' + fp(cr.ma100) + ' (' + pct(cr.ma100GapPct, 1) + ') · 현재 적용: ' +
      (cr.above100 ? '완화(눌림, 100일선 위)' : '엄격(패닉, 100일선 아래)') + ' 기준' +
      '<br>완화(100일선 위) %B≤' + cfg.buyRelaxed.pctB + ' · %K≤' + cfg.buyRelaxed.k + ' · CCI≤' + cfg.buyRelaxed.cci + ' · RSI≤' + cfg.buyRelaxed.rsi +
      ' / 엄격(100일선 아래) %B≤' + cfg.buyStrict.pctB + ' · %K≤' + cfg.buyStrict.k + ' · CCI≤' + cfg.buyStrict.cci + ' · RSI≤' + cfg.buyStrict.rsi + '</div>';
    html += '<div class="note">추가 필터: 최근 20봉 하위 15% 구간 — 현재 위치 ' + (isNum(cr.rangePos) ? cr.rangePos.toFixed(1) + '%' : '미확인') + ' (' + (cr.rangeLowFilter ? '충족' : '미충족') + ') · 극단 패닉(4/4)이면 예외 허용. 엄격 기준 충족 ' + cr.strictCount + '/4.</div>';

    html += '<div class="cond-h" style="margin-top:10px"><span class="cat">매도 4조건 중 ' + cfg.sell.minCount + '개 이상 <span class="badge sm ' + (cr.sellSignal ? 'b-avoid' : 'b-na') + '">현재 ' + cr.sellCount + '/4' + (cr.sellSignal ? ' · 매도 신호' : '') + '</span></span><span class="src">매도 뒤 10봉 쿨다운</span></div>';
    (cr.sellItems || []).forEach(function (x) { html += condRow(x, true); });
    html += '<div class="note">%B≥' + cfg.sell.pctB + ' · %K≥' + cfg.sell.k + ' · CCI≥+' + cfg.sell.cci + ' · RSI≥' + cfg.sell.rsi + ' — 4개 중 3개 이상이면 매도 후보(매수 시점을 맞힌다는 뜻이 아닙니다).</div>';

    // 가격 5칸과 손익비
    html += '<div class="divider"></div>';
    html += '<div class="sub-title">가격 5칸과 손익비 <span class="src">매수평균 ' + fp(avgBuy) + ' (1·2차 평균)</span></div>';
    html += '<div class="prow"><span class="pk">1차 매수</span><span class="pv num gold">' + fp(lv.firstBuy) + '</span><span class="pd num ' + signCls(toNow(lv.firstBuy)) + '">' + pct(toNow(lv.firstBuy), 1) + '</span><span class="pn">볼린저 밴드 하단 · 찐공포 밴드 하단 ' + fp(lv.panicLower) + ' (' + pct(toNow(lv.panicLower), 1) + ')</span></div>';
    html += '<div class="prow"><span class="pk">2차 매수</span><span class="pv num gold">' + fp(lv.secondBuy) + '</span><span class="pd num ' + signCls(toNow(lv.secondBuy)) + '">' + pct(toNow(lv.secondBuy), 1) + '</span><span class="pn">1차 매수 −10% 패닉 분할 · 직전 저점(' + fp(ind.low60) + ')이 가까우면 그 지지</span></div>';
    html += '<div class="prow"><span class="pk">1차 목표</span><span class="pv num mint">' + fp(lv.target1) + '</span><span class="pd num">매수평균 대비 ' + pct(toAvg(lv.target1), 1) + '</span><span class="pn">' + esc(lv.target1Src || '') + ' · 현재가 대비 ' + pct(toNow(lv.target1), 1) + '</span></div>';
    html += '<div class="prow"><span class="pk">2차 목표</span><span class="pv num mint">' + fp(lv.target2) + '</span><span class="pd num">매수평균 대비 ' + pct(toAvg(lv.target2), 1) + '</span><span class="pn">20봉 최고 · 직전 박스 상단</span></div>';
    html += '<div class="prow"><span class="pk">손절(방어)</span><span class="pv num red">' + fp(lv.stop) + '</span><span class="pd num ' + signCls(toNow(lv.stop)) + '">' + pct(toNow(lv.stop), 1) + '</span><span class="pn">2차 매수 −0.5 ATR · 종가 이탈 시 계획 무효</span></div>';
    html += '<div class="rrbox"><div class="cell big"><div class="k">손익비 (1차 매수 → 1차 목표)</div><div class="v num gold">1 : ' + (isNum(lv.rr) ? lv.rr.toFixed(2) : '미확인') + '</div><div class="s">(1차 목표 − 1차 매수) ÷ (1차 매수 − 손절)</div></div>' +
      '<div class="cell big"><div class="k">현재가로 바로 들어갈 때의 손익비</div><div class="v num ' + (isNum(lv.rrNow) && lv.rrNow >= 1 ? 'up' : 'red') + '">1 : ' + (isNum(lv.rrNow) ? lv.rrNow.toFixed(2) : '미확인') + '</div><div class="s">' + (isNum(lv.rrNow) && lv.rrNow < 1 ? '현재가 진입은 손익비 불리' : '현재가 기준 손익비') + '</div></div></div>';
    html += '<div class="note">진입 조건: 1차 진입은 종가가 그 자리 위에서 마감(장중 이탈 후 회복)하고 거래량이 20봉 평균 1.2배 이상일 때 비중 50%. 2차는 1차 진입 후에만 비중 30%, 하락 추세면 총 비중 30% 상한.</div>';

    // 주봉 20주선 필터
    html += '<div class="divider"></div>';
    html += '<div class="sub-title">주봉 20주선 필터</div>';
    html += '<div class="wkbox"><span class="badge ' + (wk.above ? 'b-buy' : 'b-avoid') + '">' + (wk.above ? '주봉 20주선 위' : '주봉 20주선 하회 · 추세매수 금지') + '</span>' +
      '<div class="g3">' +
      '<div><span>20주선</span><b class="num">' + fp(wk.ma20) + '</b></div>' +
      '<div><span>이격률</span><b class="num ' + signCls(wk.gapPct) + '">' + pct(wk.gapPct, 1) + '</b></div>' +
      '<div><span>기울기(4주)</span><b class="num ' + signCls(wk.slope) + '">' + pct(wk.slope, 2) + '</b></div>' +
      '</div>' +
      '<div class="note">주봉 20주선 아래에서는 추세매매·골든크로스 매수 신호를 끄고 극단 4/4 동시 분할만 남깁니다. 20일선·60일선 반등은 매수 근거가 아닙니다.</div></div>';

    // ATR 권장 비중
    html += '<div class="sub-title">ATR(14) 기반 권장 비중</div>';
    html += '<div class="wkbox"><div class="g3">' +
      '<div><span>ATR(14)</span><b class="num">' + (isNum(ind.atr14) ? fp(ind.atr14) : '미확인') + '</b></div>' +
      '<div><span>ATR 비율</span><b class="num">' + (isNum(ind.atrPct) ? ind.atrPct.toFixed(2) + '%' : '미확인') + '</b></div>' +
      '<div><span>권장 비중(상한 ' + cfg.maxPositionPct + '%)</span><b class="num gold">' + (isNum(lv.posPct) ? '≤' + lv.posPct.toFixed(1) + '%' : '미확인') + '</b></div>' +
      '</div><div class="note">1회 허용 손실률 ' + cfg.allowLossPct + '% ÷ 손절 폭(2×ATR ' + (isNum(ind.atrPct) ? ind.atrPct.toFixed(1) + '%' : '미확인') + ') = ' + (isNum(lv.posPct) ? lv.posPct.toFixed(1) + '%' : '미확인') + ' → 상한 ' + cfg.maxPositionPct + '% 적용.</div></div>';

    el.innerHTML = html;
  }

  // -------------------------------------------------------------- scorecard
  function donutSvg(persp, agree, verdict) {
    var r = 38, C = 2 * Math.PI * r;
    var acc = 0, segs = '';
    (persp || []).forEach(function (p) {
      var frac = (p.weight || 0) / 100;
      var len = C * frac;
      var col = (p.verdict === verdict) ? '#F5C451' : '#2A3A57';
      segs += '<circle cx="50" cy="50" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="10" stroke-dasharray="' + Math.max(0.1, len - 3).toFixed(1) + ' ' + (C - len + 3).toFixed(1) + '" stroke-dashoffset="' + (-C * acc).toFixed(1) + '" transform="rotate(-90 50 50)"></circle>';
      acc += frac;
    });
    return '<svg viewBox="0 0 100 100" class="donut" aria-hidden="true"><circle cx="50" cy="50" r="' + r + '" fill="none" stroke="#1C2A43" stroke-width="10"></circle>' + segs +
      '<text x="50" y="48" text-anchor="middle" class="donut-num">' + agree + '%</text><text x="50" y="61" text-anchor="middle" class="donut-sub">합의 일치</text></svg>';
  }
  function barColor(score) {
    if (!isNum(score)) return '#5B7FAE';
    if (score >= 65) return '#3DDC97';
    if (score >= 45) return '#F5C451';
    return '#FF8080';
  }

  function renderScorecard() {
    var el = $('#scoreBody');
    if (!el) return;
    if (!S.data || !S.data.ok) { el.innerHTML = S.err ? errorHtml(S.err) : loadingHtml(); return; }
    var d = S.data, sc = d.scorecard, h = d.hero, m = d.market || {};
    var persp = sc.perspectives || [];
    var vTxt = sc.verdict === '매수' ? '매수' : (sc.verdict === '대기' ? '대기(관망)' : (sc.verdict === '회피' ? '회피' : '미확인'));
    var html = '';
    html += '<div class="donut-row">' + donutSvg(persp, sc.agree, sc.verdict) +
      '<div class="donut-txt"><b>' + esc(vTxt) + ' · 4개 관점 중 ' + esc(sc.verdict) + ' ' + sc.agreeCount + '개 (가중 ' + sc.agree + '%)</b>' +
      esc(m.envSummary || '') + '<br><span class="dim">도넛: 4관점 가중(30·20·20·30) 중 종합 판정과 같은 관점 = 골드</span></div></div>';

    html += '<div class="persp">';
    persp.forEach(function (p) {
      var s = isNum(p.score) ? p.score : 0;
      html += '<div class="pr"><div class="pr-h"><span class="pr-n">' + esc(p.name) + '</span>' +
        '<span class="badge sm b-' + vcls(p.verdict) + '">' + esc(p.verdict) + '</span>' +
        '<span class="pr-s num">' + (isNum(p.score) ? p.score : '—') + '</span></div>' +
        '<div class="bar"><span style="width:' + Math.max(0, Math.min(100, s)) + '%;background:' + barColor(p.score) + '"></span></div>' +
        '<div class="pr-d">' + esc(p.detail || '') + ' · 가중 ' + p.weight + '%</div></div>';
    });
    html += '</div>';

    html += '<div class="diag">' + (sc.diagnostics || []).map(function (x) {
      return '<div class="diag-i ' + (x.ok ? 'ok' : 'warn') + '"><span class="di">' + (x.ok ? '✓' : '!') + '</span><span><b>' + esc(x.title) + '</b>' + esc(x.text) + '</span></div>';
    }).join('') + '</div>';

    // 성향별 탭
    html += '<div class="divider"></div>';
    html += '<div class="tabs" role="tablist" aria-label="성향별 전략">' + (d.personas || []).map(function (p) {
      return '<button type="button" class="tab' + (S.persona === p.key ? ' on' : '') + '" data-act="persona" data-v="' + p.key + '">' + esc(p.name) + '</button>';
    }).join('') + '</div>';
    var cur = null;
    (d.personas || []).forEach(function (p) { if (p.key === S.persona) cur = p; });
    if (!cur && d.personas && d.personas.length) cur = d.personas[0];
    if (cur) {
      html += '<div class="pcard"><div class="pcard-h"><span class="badge b-watch">' + esc(cur.name) + '</span><span class="pcard-fit num">' + cur.fit + '<span> /100 적합도</span></span></div>' +
        '<div class="pcard-row"><span class="pk">상황</span><span class="pv">' + esc(cur.situation) + '</span></div>' +
        '<div class="pcard-row"><span class="pk">진입</span><span class="pv">' + esc(cur.entry) + '</span></div>' +
        '<div class="pcard-row"><span class="pk">손절</span><span class="pv num">' + esc(cur.stop) + '</span></div>' +
        '<div class="pcard-row"><span class="pk">목표</span><span class="pv">' + esc(cur.target) + '</span></div>' +
        '<div class="pcard-row"><span class="pk">원칙</span><span class="pv">' + esc(cur.rule) + '</span></div>' +
        '</div>';
    }
    el.innerHTML = html;
  }

  // ------------------------------------------------------------- fear & greed
  function fgColor(s) {
    if (!isNum(s)) return '#5B7FAE';
    if (s <= 24) return '#6BB0FF';
    if (s <= 44) return '#5CC8FF';
    if (s <= 55) return '#8FA3BF';
    if (s <= 75) return '#F5C451';
    return '#FFA24C';
  }
  function fgGaugeSvg(score, label) {
    var cx = 110, cy = 102, r = 80;
    function pt(t) { var a = Math.PI - t * Math.PI; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
    var segs = [[0, 0.25, '#6BB0FF'], [0.25, 0.45, '#5CC8FF'], [0.45, 0.55, '#8FA3BF'], [0.55, 0.75, '#F5C451'], [0.75, 1, '#FFA24C']];
    var paths = '';
    segs.forEach(function (sg) {
      var p0 = pt(sg[0]), p1 = pt(sg[1]);
      paths += '<path d="M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + '" stroke="' + sg[2] + '" stroke-width="11" fill="none"></path>';
    });
    var val = isNum(score) ? Math.max(0, Math.min(100, score)) : 0;
    var t = val / 100;
    var a2 = Math.PI - t * Math.PI;
    var nx = cx + (r - 18) * Math.cos(a2), ny = cy - (r - 18) * Math.sin(a2);
    var needle = isNum(score) ? '<line x1="' + cx + '" y1="' + cy + '" x2="' + nx.toFixed(1) + '" y2="' + ny.toFixed(1) + '" stroke="#E9EFF9" stroke-width="3" stroke-linecap="round"></line><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#E9EFF9"></circle>' : '';
    return '<svg viewBox="0 0 220 130" role="img" aria-label="공포탐욕 지수 ' + (isNum(score) ? score : '미확인') + ' ' + esc(label || '') + '">' +
      paths + needle +
      '<text x="' + cx + '" y="88" text-anchor="middle" class="fg-g-num">' + (isNum(score) ? Math.round(score) : '미확인') + '</text>' +
      '<text x="' + cx + '" y="120" text-anchor="middle" class="fg-g-lab" fill="' + fgColor(score) + '">' + esc(label || '') + '</text>' +
      '<text x="18" y="122" text-anchor="middle" font-size="9" fill="#7F92AE">0</text>' +
      '<text x="204" y="122" text-anchor="middle" font-size="9" fill="#7F92AE">100</text>' +
      '</svg>';
  }

  function renderFearGreed() {
    var el = $('#fgBody');
    if (!el) return;
    var markets = (S.load && S.load.fgMarkets) ? S.load.fgMarkets : [{ key: 'kospi', name: '코스피' }];
    var tabs = '<div class="tabs" role="tablist" aria-label="공포탐욕 시장">' + markets.map(function (m) {
      return '<button type="button" class="tab' + (S.fgMarket === m.key ? ' on' : '') + '" data-act="fgm" data-v="' + m.key + '">' + esc(m.name) + '</button>';
    }).join('') + '</div>';
    var fg = S.fg[S.fgMarket];
    if (!fg && S.fgLoading) { el.innerHTML = tabs + loadingHtml(); return; }
    if (!fg) { el.innerHTML = tabs + errorHtml(S.fgErr || '공포탐욕 지수를 불러오지 못했습니다'); return; }
    if (!fg.ok) { el.innerHTML = tabs + errorHtml(fg.error || '공포탐욕 지수를 불러오지 못했습니다'); return; }

    var html = tabs;
    html += '<div class="fg-top"><div class="fg-gauge">' + fgGaugeSvg(fg.score, fg.label) + '</div><div class="fg-cmp">';
    var cmp = [{ k: '전일', v: fg.prev && fg.prev.day }, { k: '1주 전', v: fg.prev && fg.prev.week }, { k: '1개월 전', v: fg.prev && fg.prev.month }, { k: '1년 전', v: fg.prev && fg.prev.year }];
    cmp.forEach(function (c) {
      var v = c.v;
      html += '<div class="fg-c"><div class="k">' + c.k + '</div><div class="v num" style="color:' + (v ? fgColor(v.score) : '#7F92AE') + '">' + (v ? v.score : '미확인') + '</div><div class="s">' + (v ? esc(v.label) + ' · ' + esc(v.date.slice(5)) : '—') + '</div></div>';
    });
    html += '</div></div>';

    html += '<div class="fg-axes">' + (fg.axes || []).map(function (a) {
      return '<div class="fg-ax"><span class="n">' + esc(a.name) + '</span><span class="b"><span style="width:' + Math.max(0, Math.min(100, a.score)) + '%;background:' + fgColor(a.score) + '"></span></span><span class="v num">' + a.score + '</span>' +
        '<span class="d">' + esc(a.detail || '') + '</span></div>';
    }).join('') + '</div>';

    var hist = fg.hist30 || [];
    var bars = hist.map(function (h, i) {
      var hh = Math.max(3, Math.round(h.score / 100 * 52));
      return '<span class="hb' + (i === hist.length - 1 ? ' last' : '') + '" style="height:' + hh + 'px;background:' + (i === hist.length - 1 ? '#F5C451' : fgColor(h.score)) + '" title="' + esc(h.date + ' ' + h.score) + '"></span>';
    }).join('');
    html += '<div class="fg-hist">' + bars + '</div>' +
      '<div class="fg-hist-x"><span>' + (hist.length ? esc(hist[0].date.slice(5)) : '') + '</span><span>최근 ' + hist.length + '거래일</span><span>' + (hist.length ? esc(hist[hist.length - 1].date.slice(5)) : '') + '</span></div>' +
      '<div class="fg-stats num">30일 최저 ' + (fg.stats ? fg.stats.min : '미확인') + ' · 평균 ' + (fg.stats ? fg.stats.avg : '미확인') + ' · 최고 ' + (fg.stats ? fg.stats.max : '미확인') + '</div>';

    var ref = fg.reference;
    html += '<div class="fg-ref"><div class="t">참고값 · ' + esc(ref ? (ref.name + ' · ' + ref.source) : '미확인') + '</div>';
    if (ref && isNum(ref.score)) {
      html += '<div class="v num" style="color:' + fgColor(ref.score) + '">' + num(ref.score, 1) + ' <small>' + esc(ref.label || '') + ' · ' + esc(ref.date || '') + ' 기준</small></div>';
      if (ref.prev) {
        html += '<div class="src num">전일 ' + (isNum(ref.prev.day) ? ref.prev.day.toFixed(1) : '미확인') + ' · 1주 ' + (isNum(ref.prev.week) ? ref.prev.week.toFixed(1) : '미확인') + ' · 1개월 ' + (isNum(ref.prev.month) ? ref.prev.month.toFixed(1) : '미확인') + ' · 1년 ' + (isNum(ref.prev.year) ? ref.prev.year.toFixed(1) : '미확인') + '</div>';
      }
    } else {
      html += '<div class="v na">미확인</div>';
    }
    html += '</div>';
    html += '<div class="src">산출: ' + esc(fg.method || '') + ' · ' + esc(fg.source || '') + ' · 기준일 ' + esc(fg.date || '미확인') + (fg.stale ? ' · 캐시(지연)' : '') + '</div>';
    html += '<div class="note">0~24 극단 공포 · 25~44 공포 · 45~55 중립 · 56~75 탐욕 · 76~100 극단 탐욕. 지수 모멘텀(125일선 대비)·하락 변동성·RSI14·52주 고점 대비·단기 추세(20/50일선)·장기 추세(200일선) 6축을 0~100으로 단순평균한 참고용 지표입니다.</div>';
    el.innerHTML = html;
  }

  // ------------------------------------------------------------------- render
  function renderAll() {
    renderTopStatus();
    renderWatch();
    renderHero();
    renderQuote();
    renderIndices();
    renderMacro();
    renderChartCard();
    renderCriteria();
    renderScorecard();
    renderFearGreed();
    renderBottomBar();
  }

  // -------------------------------------------------------------------- events
  function onAction(t) {
    var act = t.getAttribute('data-act');
    if (act === 'toggle') {
      var id = t.getAttribute('data-card');
      var card = document.getElementById('card-' + id);
      if (!card) return;
      var col = !card.classList.contains('collapsed');
      card.classList.toggle('collapsed', col);
      t.setAttribute('aria-expanded', col ? 'false' : 'true');
      S.collapsed[id] = col;
      saveSession(SS.collapsed, JSON.stringify(S.collapsed));
      if (id === 'chart' && !col) { drawChart(); }
    } else if (act === 'sym') {
      var sym = t.getAttribute('data-sym');
      var q = $('#q'), sr = $('#searchRes');
      if (q) q.value = '';
      if (sr) sr.innerHTML = '';
      setSymbol(sym);
    } else if (act === 'del') {
      var ds = t.getAttribute('data-sym');
      removeWatch(ds);
      renderWatch();
      if (S.data && S.data.symbol === ds) renderQuote();
    } else if (act === 'star') {
      if (!S.data || !S.data.symbol) return;
      var cs = S.data.symbol;
      if (hasWatch(cs)) removeWatch(cs); else addWatch(cs);
      renderWatch(); renderQuote();
    } else if (act === 'focussearch') {
      var qi = $('#q'); if (qi) { qi.focus(); }
    } else if (act === 'period') {
      var pn = parseInt(t.getAttribute('data-n'), 10);
      if (pn) { S.period = pn; S.win = { size: pn, off: 0 }; saveSession(SS.period, String(pn)); renderChartCard(); }
    } else if (act === 'tf') {
      S.tf = t.getAttribute('data-v');
      S.win.off = 0;
      saveSession(SS.tf, S.tf);
      renderChartCard();
    } else if (act === 'strat') {
      S.strat = t.getAttribute('data-v');
      saveSession(SS.strat, S.strat);
      renderChartCard();
    } else if (act === 'tog') {
      var k = t.getAttribute('data-v');
      S.toggles[k] = !S.toggles[k];
      saveSession(SS.toggles, JSON.stringify(S.toggles));
      renderChartCard();
    } else if (act === 'zoom') {
      var dir = t.getAttribute('data-v');
      var step = Math.max(5, Math.round(S.win.size * 0.2));
      S.win.size = Math.max(20, S.win.size + (dir === 'in' ? -step : step));
      S.win.off = Math.max(0, S.win.off);
      drawChart();
    } else if (act === 'pan') {
      var pd = t.getAttribute('data-v');
      var ps = Math.max(5, Math.round(S.win.size * 0.5));
      S.win.off = Math.max(0, S.win.off + (pd === 'l' ? ps : -ps));
      drawChart();
    } else if (act === 'persona') {
      S.persona = t.getAttribute('data-v');
      saveSession(SS.persona, S.persona);
      renderScorecard();
    } else if (act === 'fgm') {
      S.fgMarket = t.getAttribute('data-v');
      saveSession(SS.fg, S.fgMarket);
      renderFearGreed();
      if (!S.fg[S.fgMarket]) loadFg(false); else loadFg(true);
    } else if (act === 'refresh') {
      refresh(false);
      loadFg(true);
    } else if (act === 'autocycle') {
      cycleAuto();
    }
  }

  // ---------------------------------------------------------------------- init
  function init() {
    initState();
    var raw = window.initialData || null;
    if (typeof raw === 'string') { try { raw = JSON.parse(raw); } catch (e) { raw = null; } }
    if (raw && raw.ok && raw.universe) {
      S.load = raw; applyLoad();
      start();
    } else {
      fetch('api/load').then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.ok) { S.load = j; applyLoad(); }
        else { S.load = { cfg: S.load ? S.load.cfg : {}, universe: [], defaultWatchlist: [], fgMarkets: [] }; }
        start();
      }).catch(function () {
        S.load = { universe: [], defaultWatchlist: [], cfg: { periods: [60, 120, 250, 500], allowLossPct: 1, maxPositionPct: 15, vix: { gaugeMax: 45, ticks: [22, 28, 40] }, dxy: { warn: 106, gaugeMin: 100, gaugeMax: 110 }, us10y: { ticks: [4.5, 5.0], gaugeMin: 3, gaugeMax: 6 }, sell: { minCount: 3 }, buyStrict: {}, buyRelaxed: {} } };
        start();
      });
    }
  }

  function start() {
    if (!S.symbol) S.symbol = (S.load && S.load.defaultSymbol) || '005930.KS';
    // collapsed state from session
    Object.keys(S.collapsed).forEach(function (id) {
      if (S.collapsed[id]) {
        var c = document.getElementById('card-' + id);
        if (c) c.classList.add('collapsed');
        var hb = document.querySelector('[data-card="' + id + '"]');
        if (hb) hb.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-act]') : null;
      if (t) onAction(t);
    });
    var qi = $('#q');
    if (qi) qi.addEventListener('input', function () { onSearchInput(qi.value); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        restartTimer();
        refresh(true);
        loadFg(true);
      } else if (S.timer) {
        clearInterval(S.timer); S.timer = null;
      }
    });
    var rz = null;
    window.addEventListener('resize', function () {
      clearTimeout(rz);
      rz = setTimeout(function () { drawChart(); }, 150);
    });
    if (typeof ResizeObserver !== 'undefined') {
      var wrap = document.getElementById('canvasWrap');
      if (wrap) {
        var ro = new ResizeObserver(function () { clearTimeout(rz); rz = setTimeout(function () { drawChart(); }, 120); });
        ro.observe(wrap);
      }
    }
    tickClock();
    if (S.clockTimer) clearInterval(S.clockTimer);
    S.clockTimer = setInterval(tickClock, 1000);
    renderAll();
    restartTimer();
    refresh(false);
    loadFg(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
