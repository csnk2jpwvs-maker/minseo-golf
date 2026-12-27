/* 무료 이벤트 보드 — 앱 로직 (정적 공개판, 서버 없음)
 * 저장(localStorage — 이벤트 하나에 키 하나): ev.star.<id> = "1"  (관심 ★)
 * 화면 상태(필터·분류·검색어·펼침)는 저장하지 않는다.
 * 테스트 훅: window.__EVENT_NOW__ (ISO 시각 고정) · window.__eventState · window.__eventRender
 */
(function () {
  'use strict';

  var DATA = window.EVENT_DATA || { meta: {}, events: [] };
  var META = DATA.meta || {};
  var EVENTS = DATA.events || [];
  var BY_ID = {};
  for (var bi = 0; bi < EVENTS.length; bi++) BY_ID[EVENTS[bi].id] = EVENTS[bi];

  var KEY_STAR = 'ev.star.';
  var state = { filter: 'all', cat: 'all', q: '', open: {} };
  var CATS = [];
  for (var ci = 0; ci < EVENTS.length; ci++) {
    if (CATS.indexOf(EVENTS[ci].category) === -1) CATS.push(EVENTS[ci].category);
  }

  /* ── 저장소 ── */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function isStar(id) { return lsGet(KEY_STAR + id) === '1'; }
  function toggleStar(id) {
    if (!BY_ID[id]) return;
    if (isStar(id)) lsDel(KEY_STAR + id); else lsSet(KEY_STAR + id, '1');
  }
  function countStar() {
    var n = 0;
    for (var i = 0; i < EVENTS.length; i++) if (isStar(EVENTS[i].id)) n++;
    return n;
  }

  /* ── 날짜 (한국 시간 KST 고정) ── */
  var KST = 9 * 3600000;
  var DAY = 86400000;
  function nowMs() {
    if (window.__EVENT_NOW__) {
      var t = Date.parse(window.__EVENT_NOW__);
      if (!isNaN(t)) return t;
    }
    return new Date().getTime();
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function kst(ms) {
    var d = new Date(ms + KST);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), hm: pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes()) };
  }
  function dayStr(ms) { var p = kst(ms); return p.y + '-' + pad2(p.m) + '-' + pad2(p.d); }
  function dayIdx(s) {
    var p = String(s).split('-');
    return Math.floor(Date.UTC(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10)) / DAY);
  }
  function diffDays(endDay, ms) { return dayIdx(endDay) - dayIdx(dayStr(ms)); }

  function statusOf(ev, ms) {
    var dd = diffDays(ev.endDay, ms);
    if (dd > 0) return { code: 'open', dday: dd, label: 'D-' + dd };
    if (dd === 0) {
      if (ev.endTime && kst(ms).hm >= ev.endTime) return { code: 'closed', dday: 0, label: '마감' };
      return { code: 'open', dday: 0, label: '오늘 마감' };
    }
    return { code: 'closed', dday: dd, label: '마감' };
  }
  function isSoon(st) { return st.code === 'open' && st.dday <= 7; }

  /* ── 글자 도구 ── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ── 목록 정렬·거르기 ── */
  function sortedList(ms) {
    var list = [];
    for (var i = 0; i < EVENTS.length; i++) list.push({ ev: EVENTS[i], st: statusOf(EVENTS[i], ms), idx: i });
    list.sort(function (a, b) {
      var ac = a.st.code === 'closed' ? 1 : 0, bc = b.st.code === 'closed' ? 1 : 0;
      if (ac !== bc) return ac - bc;
      if (a.ev.endDay === b.ev.endDay) return a.idx - b.idx;
      if (ac === 1) return a.ev.endDay < b.ev.endDay ? 1 : -1; /* 마감된 건 최근 마감 먼저 */
      return a.ev.endDay < b.ev.endDay ? -1 : 1;              /* 진행 중은 마감 임박 먼저 */
    });
    return list;
  }
  function matchesQuery(ev, q) {
    if (!q) return true;
    var hay = [ev.org, ev.title, ev.reward, ev.category, ev.method || '', ev.deadline || ''].join(' ').toLowerCase();
    return hay.indexOf(q) !== -1;
  }
  function filteredList(ms) {
    var all = sortedList(ms);
    var q = String(state.q || '').trim().toLowerCase();
    var out = [];
    for (var i = 0; i < all.length; i++) {
      var it = all[i];
      if (state.cat !== 'all' && it.ev.category !== state.cat) continue;
      if (!matchesQuery(it.ev, q)) continue;
      if (state.filter === 'open' && it.st.code === 'closed') continue;
      if (state.filter === 'soon' && !isSoon(it.st)) continue;
      if (state.filter === 'closed' && it.st.code !== 'closed') continue;
      if (state.filter === 'star' && !isStar(it.ev.id)) continue;
      out.push(it);
    }
    return out;
  }
  function countsOf(ms) {
    var all = sortedList(ms);
    var c = { all: all.length, open: 0, soon: 0, closed: 0, star: countStar() };
    for (var i = 0; i < all.length; i++) {
      if (all[i].st.code === 'closed') c.closed++;
      else { c.open++; if (isSoon(all[i].st)) c.soon++; }
    }
    return c;
  }

  /* ── 그리기 ── */
  function renderAsOf() {
    var el = document.getElementById('asOf');
    if (el) el.textContent = (META.asOf || '') + ' 스냅샷 · 이벤트 ' + EVENTS.length + '건 · 공개 정보만';
  }

  function renderStats(ms) {
    var el = document.getElementById('stats');
    if (!el) return;
    var c = countsOf(ms);
    el.innerHTML =
      '<li><b>' + c.open + '</b><span>진행 중</span></li>' +
      '<li><b>' + c.soon + '</b><span>7일 내 마감</span></li>' +
      '<li><b>' + c.closed + '</b><span>마감</span></li>';
  }

  function renderFilters(ms) {
    var el = document.getElementById('filters');
    if (!el) return;
    var c = countsOf(ms);
    function chip(id, label, n) {
      return '<button type="button" class="chip' + (state.filter === id ? ' on' : '') + '" data-act="filter" data-id="' + id +
        '" aria-pressed="' + (state.filter === id) + '">' + label + ' <span class="chip-n">' + n + '</span></button>';
    }
    el.innerHTML = chip('all', '전체', c.all) + chip('open', '진행 중', c.open) + chip('soon', '7일 내 마감', c.soon) +
      chip('closed', '마감', c.closed) + chip('star', '★ 관심', c.star);
    var ce = document.getElementById('catFilters');
    if (ce) {
      var h = '<button type="button" class="chip' + (state.cat === 'all' ? ' on' : '') + '" data-act="cat" data-id="all" aria-pressed="' +
        (state.cat === 'all') + '">분류 전체</button>';
      for (var i = 0; i < CATS.length; i++) {
        var on = state.cat === CATS[i];
        h += '<button type="button" class="chip' + (on ? ' on' : '') + '" data-act="cat" data-id="' + esc(CATS[i]) + '" aria-pressed="' + on + '">' + esc(CATS[i]) + '</button>';
      }
      ce.innerHTML = h;
    }
  }

  function renderResult(ms) {
    var el = document.getElementById('result');
    if (!el) return;
    var c = countsOf(ms);
    var list = filteredList(ms);
    var h = '이벤트 <b>' + c.all + '</b>건 · 진행 중 <b>' + c.open + '</b>건';
    if (state.filter !== 'all' || state.cat !== 'all' || String(state.q || '').trim()) {
      h += ' · 보이는 이벤트 <b>' + list.length + '</b>건';
    }
    el.innerHTML = h;
  }

  function detailHtml(ev) {
    var h = '<div class="detail" id="detail-' + esc(ev.id) + '">';
    if (ev.method) h += '<section class="dblock"><h3>참여 방법</h3><p>' + esc(ev.method) + '</p></section>';
    if (ev.quiz && ev.quiz.length) {
      h += '<section class="dblock"><h3>퀴즈 참고 · 공개 정리 기준</h3><ul class="quiz">';
      for (var i = 0; i < ev.quiz.length; i++) {
        h += '<li><b>' + esc(ev.quiz[i].label) + '</b>' + esc(ev.quiz[i].value) + '</li>';
      }
      h += '</ul></section>';
    }
    h += '<section class="dblock"><h3>링크</h3><div class="links">';
    if (ev.links && ev.links.length) {
      for (var j = 0; j < ev.links.length; j++) {
        h += '<a class="btn" href="' + esc(ev.links[j].url) + '" target="_blank" rel="noopener">' + esc(ev.links[j].label) + ' ↗</a>';
      }
      h += '<button type="button" class="btn ghost" data-act="copy" data-id="' + esc(ev.id) + '">링크 복사</button>';
    } else {
      h += '<span class="no-link">' + esc(ev.linkNote || '공식 링크가 정리돼 있지 않아요 — 기관 공지에서 확인하세요.') + '</span>';
    }
    h += '</div></section></div>';
    return h;
  }

  function badgeCls(st) {
    if (st.code === 'closed') return 'b-closed';
    return st.dday <= 7 ? 'b-soon' : 'b-open';
  }

  function cardHtml(ev, st) {
    var open = !!state.open[ev.id];
    var star = isStar(ev.id);
    return '<li class="ev' + (st.code === 'closed' ? ' is-closed' : '') + '" id="ev-' + esc(ev.id) + '">' +
      '<article>' +
        '<div class="ev-top">' +
          '<span class="ev-org">' + esc(ev.org) + '<em>' + esc(ev.category) + '</em></span>' +
          '<button type="button" class="star' + (star ? ' on' : '') + '" data-act="star" data-id="' + esc(ev.id) + '" aria-pressed="' + star +
            '" aria-label="' + esc(ev.title) + ' 관심 ' + (star ? '빼기' : '담기') + '">' + (star ? '★' : '☆') + '</button>' +
        '</div>' +
        '<h2 class="ev-title">' + esc(ev.title) + '</h2>' +
        '<p class="ev-reward"><span class="k">보상</span>' + esc(ev.reward) + '</p>' +
        '<p class="ev-dl"><span class="badge ' + badgeCls(st) + '">' + esc(st.label) + '</span><span>' + esc(ev.deadline || '') + '</span></p>' +
        '<p class="ev-res">' + esc(ev.resultDateText || '') + '</p>' +
        '<button type="button" class="more" data-act="toggle" data-id="' + esc(ev.id) + '" aria-expanded="' + open +
          '" aria-controls="detail-' + esc(ev.id) + '">참여 방법 · 링크 <span class="chev" aria-hidden="true">▾</span></button>' +
        (open ? detailHtml(ev) : '') +
      '</article></li>';
  }

  function renderList(ms) {
    var el = document.getElementById('list');
    if (!el) return;
    var list = filteredList(ms);
    var h = '';
    for (var i = 0; i < list.length; i++) h += cardHtml(list[i].ev, list[i].st);
    el.innerHTML = h;
    var em = document.getElementById('empty');
    if (em) {
      if (list.length) { em.hidden = true; em.innerHTML = ''; }
      else {
        em.hidden = false;
        em.innerHTML = '<b>조건에 맞는 이벤트가 없어요.</b><span>검색어를 지우거나 다른 칩을 눌러 보세요.</span>' +
          '<button type="button" class="btn ghost" data-act="reset">전체 보기</button>';
      }
    }
  }

  function renderAll() {
    var ms = nowMs();
    renderAsOf();
    renderStats(ms);
    renderFilters(ms);
    renderResult(ms);
    renderList(ms);
  }

  /* ── 복사 · 토스트 ── */
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast on';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = 'toast'; }, 2600);
  }
  function copyText(text) {
    var done = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
        done = true;
        toast('링크를 복사했어요 · ' + text);
        return;
      }
    } catch (e) { /* 아래 대체 방법 */ }
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      done = document.execCommand && document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e2) { done = false; }
    toast(done ? ('링크를 복사했어요 · ' + text) : ('복사가 막혀 있으면 길게 눌러 선택하세요 · ' + text));
  }
  function copyLink(id) {
    var ev = BY_ID[id];
    if (!ev || !ev.links || !ev.links.length) { toast('복사할 링크가 없어요'); return; }
    copyText(ev.links[0].url);
  }

  /* ── 조작 ── */
  function setFilter(id) {
    if (id !== 'all' && id !== 'open' && id !== 'soon' && id !== 'closed' && id !== 'star') return;
    state.filter = id;
    renderFilters(nowMs()); renderResult(nowMs()); renderList(nowMs());
  }
  function setCat(id) {
    if (id !== 'all' && CATS.indexOf(id) === -1) return;
    state.cat = id;
    renderFilters(nowMs()); renderResult(nowMs()); renderList(nowMs());
  }

  function onClick(e) {
    var t = e && e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!t) return;
    var act = t.getAttribute('data-act');
    var id = t.getAttribute('data-id');
    if (act === 'filter') setFilter(id || 'all');
    else if (act === 'cat') setCat(id || 'all');
    else if (act === 'star') {
      toggleStar(id);
      renderStats(nowMs()); renderFilters(nowMs()); renderResult(nowMs()); renderList(nowMs());
    } else if (act === 'toggle') {
      if (!BY_ID[id]) return;
      state.open[id] = !state.open[id];
      renderList(nowMs());
    } else if (act === 'copy') {
      copyLink(id);
    } else if (act === 'reset') {
      state.filter = 'all'; state.cat = 'all'; state.q = '';
      var q = document.getElementById('q');
      if (q) q.value = '';
      renderAll();
    }
  }

  function init() {
    var q = document.getElementById('q');
    if (q && q.addEventListener) {
      q.addEventListener('input', function () {
        state.q = q.value || '';
        renderResult(nowMs()); renderList(nowMs());
      });
    }
    document.addEventListener('click', onClick);
    renderAll();
    window.__eventState = state;
    window.__eventRender = renderAll;
    window.__eventNow = nowMs;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
