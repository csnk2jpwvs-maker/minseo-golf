/* 청약·LH 공고 보드 — 앱 로직 (정적 미니앱, 서버 없음)
 * 저장(localStorage — 값 하나에 키 하나)
 *   hb.star.<공고 id>   "1"        관심 공고(★)
 *   hb.crit.<조건 id>   yes|no|unknown   내 조건 체크
 *   hb.prep.<준비 id>   "1"        준비물 체크
 * 화면 상태(탭·필터·펼친 공고·유형 펼침)는 저장하지 않는다. 탭만 sessionStorage(hb.tab).
 * 테스트 훅: window.__HOUSING_NOW__ (ISO 시각 고정) · window.__housingState · window.__housingRender
 */
(function () {
  'use strict';

  var DATA = window.HOUSING_DATA || { meta: {}, channels: [], notices: [], criteria: [], thresholds: [], types: [], timeline: [], prep: [] };
  var META = DATA.meta || {};
  var CHANNELS = DATA.channels || [];
  var NOTICES = DATA.notices || [];
  var CRITERIA = DATA.criteria || [];
  var THRESHOLDS = DATA.thresholds || [];
  var TYPES = DATA.types || [];
  var TIMELINE = DATA.timeline || [];
  var PREP = DATA.prep || [];
  var CAUTION = DATA.caution || null;

  var KEY_STAR = 'hb.star.';
  var KEY_CRIT = 'hb.crit.';
  var KEY_PREP = 'hb.prep.';
  var SS_TAB = 'hb.tab';

  var NOTICE_BY_ID = {};
  (function () {
    for (var i = 0; i < NOTICES.length; i++) NOTICE_BY_ID[NOTICES[i].id] = NOTICES[i];
  })();

  var state = { tab: 'notices', filter: 'all', open: {}, typesOpen: false };

  /* ── 저장소 ── */
  function lsGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function lsSet(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }
  function lsDel(key) { try { localStorage.removeItem(key); } catch (e) {} }
  function ssGet(key) { try { return sessionStorage.getItem(key); } catch (e) { return null; } }
  function ssSet(key, v) { try { sessionStorage.setItem(key, v); } catch (e) {} }

  function isStar(id) { return lsGet(KEY_STAR + id) === '1'; }
  function toggleStar(id) {
    if (!NOTICE_BY_ID[id]) return;
    if (isStar(id)) lsDel(KEY_STAR + id); else lsSet(KEY_STAR + id, '1');
  }
  function countStar() {
    var n = 0;
    for (var i = 0; i < NOTICES.length; i++) if (isStar(NOTICES[i].id)) n++;
    return n;
  }
  function isPrep(id) { return lsGet(KEY_PREP + id) === '1'; }
  function togglePrep(id) {
    if (isPrep(id)) lsDel(KEY_PREP + id); else lsSet(KEY_PREP + id, '1');
  }
  function critValue(c) {
    var v = lsGet(KEY_CRIT + c.id);
    if (v === 'yes' || v === 'no' || v === 'unknown') return v;
    return c.def || 'unknown';
  }

  /* ── 글자 도구 ── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* ── 날짜 도구 (한국 시간 KST 고정, 기기 시간대와 무관) ── */
  var KST = 9 * 3600000;
  var DAY = 86400000;
  var WD = ['일', '월', '화', '수', '목', '금', '토'];

  function nowMs() {
    if (window.__HOUSING_NOW__) {
      var t = Date.parse(window.__HOUSING_NOW__);
      if (!isNaN(t)) return t;
    }
    return new Date().getTime();
  }
  function kstDayIdx(ms) { return Math.floor((ms + KST) / DAY); }
  function dayIdxOf(s) {
    var p = String(s).split('-');
    return Math.floor(Date.UTC(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10)) / DAY);
  }
  function dayStrOf(i) {
    var d = new Date(i * DAY);
    return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
  }
  function wdOfIdx(i) { return new Date(i * DAY).getUTCDay(); }
  function todayDay() { return dayStrOf(kstDayIdx(nowMs())); }
  function diffDays(targetDay, today) { return dayIdxOf(targetDay) - dayIdxOf(today); }
  /* 2026-12-28 → "2026-12-28(월)" */
  function fullDateLabel(dayStr) {
    var p = String(dayStr).split('-');
    return p[0] + '-' + pad2(parseInt(p[1], 10)) + '-' + pad2(parseInt(p[2], 10)) + '(' + WD[wdOfIdx(dayIdxOf(dayStr))] + ')';
  }
  /* 2026-12-28 → "12-28(월)" */
  function shortDayLabel(dayStr) {
    var p = String(dayStr).split('-');
    return parseInt(p[1], 10) + '-' + pad2(parseInt(p[2], 10)) + '(' + WD[wdOfIdx(dayIdxOf(dayStr))] + ')';
  }
  /* 12.28 처럼 점 표기 */
  function dotDayLabel(dayStr) {
    var p = String(dayStr).split('-');
    return parseInt(p[1], 10) + '.' + pad2(parseInt(p[2], 10));
  }

  /* 다음 평일 17:30 (KST) */
  function nextCheck(ms) {
    var idx = kstDayIdx(ms);
    var hm = String(META.checkTime || '17:30').split(':');
    var at = (parseInt(hm[0], 10) * 60 + parseInt(hm[1], 10)) * 60000;
    for (var i = 0; i < 15; i++) {
      var d = idx + i;
      var wd = wdOfIdx(d);
      if (wd === 0 || wd === 6) continue;
      var cand = d * DAY + at - KST; /* 그날 17:30 KST 의 epoch ms */
      if (cand > ms) return { day: dayStrOf(d), isToday: i === 0 };
    }
    return null;
  }
  function nextCheckText(ms) {
    var n = nextCheck(ms);
    if (!n) return '다음 평일 17:30';
    return (n.isToday ? '오늘' : shortDayLabel(n.day)) + ' ' + (META.checkTime || '17:30');
  }

  /* ── 공고 상태 ── */
  function statusOf(n, today, ms) {
    if (n.statusMode === 'check') {
      return { code: 'check', label: '확인 필요', dday: n.endDay ? diffDays(n.endDay, today) : null, target: n.endDay || n.startDay };
    }
    if (n.startDay && today < n.startDay) {
      return { code: 'soon', label: '접수 예정', dday: diffDays(n.startDay, today), target: n.startDay };
    }
    var ended = !!(n.endDay && today > n.endDay);
    if (n.endDay && today === n.endDay && n.endTime) {
      var mins = Math.floor(((ms + KST) % DAY) / 60000);
      var hm = String(n.endTime).split(':');
      if (mins >= parseInt(hm[0], 10) * 60 + parseInt(hm[1], 10)) ended = true;
    }
    if (ended) return { code: 'closed', label: '모집종료', dday: diffDays(n.endDay, today), target: n.endDay };
    return { code: 'open', label: '접수중', dday: n.endDay ? diffDays(n.endDay, today) : null, target: n.endDay };
  }
  var PRIORITY = { open: 0, soon: 1, check: 2, closed: 3 };

  function sortedNotices(today, ms) {
    var list = [];
    for (var i = 0; i < NOTICES.length; i++) {
      list.push({ n: NOTICES[i], st: statusOf(NOTICES[i], today, ms), idx: i });
    }
    list.sort(function (a, b) {
      var pa = PRIORITY[a.st.code], pb = PRIORITY[b.st.code];
      if (pa !== pb) return pa - pb;
      var da = a.n.endDay || a.n.startDay || '';
      var db = b.n.endDay || b.n.startDay || '';
      if (a.st.code === 'closed') return da < db ? 1 : (da > db ? -1 : a.idx - b.idx);
      return da < db ? -1 : (da > db ? 1 : a.idx - b.idx);
    });
    return list;
  }
  function countsOf(today, ms) {
    var list = sortedNotices(today, ms);
    var active = 0, closed = 0;
    for (var i = 0; i < list.length; i++) {
      if (list[i].st.code === 'closed') closed++; else active++;
    }
    return { all: list.length, active: active, closed: closed, star: countStar() };
  }
  function filteredList(today, ms) {
    var all = sortedNotices(today, ms);
    if (state.filter === 'all') return all;
    var out = [];
    for (var i = 0; i < all.length; i++) {
      var it = all[i];
      if (state.filter === 'active' && it.st.code !== 'closed') out.push(it);
      else if (state.filter === 'closed' && it.st.code === 'closed') out.push(it);
      else if (state.filter === 'star' && isStar(it.n.id)) out.push(it);
    }
    return out;
  }

  /* ── 그림 ── */
  function starSvg(on) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3.7l2.55 5.2 5.75.85-4.15 4.05.98 5.72L12 16.8l-5.13 2.72.98-5.72L3.7 9.75l5.75-.85z" fill="' +
      (on ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>';
  }
  function chevSvg() {
    return '<svg class="chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  /* ── 머리글 ── */
  function renderMast() {
    var el = document.getElementById('mastCheck');
    if (!el) return;
    var ms = nowMs();
    var last = fullDateLabel(META.asOfDay || todayDay()) + ' ' + (META.asOfTime || '17:30');
    var txt = '기준 ' + last + ' 스냅샷 · 공개 공고 정리본';
    if (el.textContent !== txt) el.textContent = txt;
  }

  /* ── 새 공고 배너 ── */
  function freshHtml() {
    var ms = nowMs();
    var last = shortDayLabel(META.asOfDay || todayDay()) + ' ' + (META.asOfTime || '17:30');
    return '<div class="fresh-in">' +
      '<span class="fresh-dot" aria-hidden="true"></span>' +
      '<div class="fresh-b">' +
        '<p class="fresh-t">' + esc(last) + ' 확인 · 새 공고 없음</p>' +
        '<p class="fresh-d">LH · 청약홈 · 대전도시공사 3곳 모두 이 기준일에는 새 공고가 없었어. 새 공고는 아래 공식 사이트에서 직접 확인해.</p>' +
      '</div>' +
    '</div>';
  }

  /* ── 모니터링 3곳 요약 카드 ── */
  function channelsHtml() {
    var h = '';
    for (var i = 0; i < CHANNELS.length; i++) {
      var c = CHANNELS[i];
      h += '<article class="ch">' +
        '<div class="ch-top"><h3 class="ch-name">' + esc(c.name) + '</h3>' +
          '<span class="ch-badge ' + (c.tone === 'clear' ? 'clear' : 'closed') + '">' + esc(c.result) + '</span></div>' +
        '<p class="ch-what">' + esc(c.what) + '</p>' +
        '<p class="ch-detail">' + esc(c.detail) + '</p>' +
      '</article>';
    }
    return h;
  }

  /* ── 거르기 칩 ── */
  function filtersHtml(today, ms) {
    var c = countsOf(today, ms);
    function chip(id, label, n) {
      return '<button type="button" class="chip' + (state.filter === id ? ' on' : '') + '" data-act="filter" data-id="' + id +
        '" aria-pressed="' + (state.filter === id) + '">' + label + ' <span class="chip-n">' + n + '</span></button>';
    }
    var h = '';
    h += chip('all', '전체', c.all);
    h += chip('active', '진행 중', c.active);
    h += chip('closed', '모집종료', c.closed);
    h += '<button type="button" class="chip chip-star' + (state.filter === 'star' ? ' on' : '') + '" data-act="filter" data-id="star" aria-pressed="' +
      (state.filter === 'star') + '"><span class="chip-st" aria-hidden="true">★</span> 관심 <span class="chip-n">' + c.star + '</span></button>';
    return h;
  }

  /* ── 공고 카드 ── */
  function badgeHtml(st) {
    var b = '<span class="badge b-' + st.code + '">' + esc(st.label) + '</span>';
    if (st.code === 'open' && st.dday != null) {
      b += '<span class="n-dd">' + (st.dday === 0 ? '오늘 마감' : '마감 D-' + st.dday) + '</span>';
    } else if (st.code === 'soon' && st.dday != null) {
      b += '<span class="n-dd n-dd-soon">' + (st.dday === 0 ? '오늘 시작' : '시작 D-' + st.dday) + '</span>';
    } else if (st.code === 'closed' && st.target) {
      b += '<span class="n-dd n-dd-past">' + esc(dotDayLabel(st.target)) + ' 마감</span>';
    } else if (st.code === 'check') {
      b += '<span class="n-dd n-dd-check">현장 선착순</span>';
    }
    return b;
  }

  function factsHtml(facts) {
    var h = '<dl class="facts">';
    for (var i = 0; i < facts.length; i++) {
      h += '<div class="fact"><dt>' + esc(facts[i][0]) + '</dt><dd>' + esc(facts[i][1]) + '</dd></div>';
    }
    return h + '</dl>';
  }

  function stagesHtml(stages) {
    var h = '<ol class="stages">';
    for (var i = 0; i < stages.length; i++) {
      h += '<li class="stage"><span class="stage-k">' + esc(stages[i][0]) + '</span><span class="stage-v">' + esc(stages[i][1]) + '</span></li>';
    }
    return h + '</ol>';
  }

  function detailHtml(n) {
    var h = '<div class="detail" id="detail-' + esc(n.id) + '">';
    h += '<section class="d-block"><h3 class="d-h">공고 내용</h3>' + factsHtml(n.facts || []) + '</section>';
    if (n.stages && n.stages.length) {
      h += '<section class="d-block"><h3 class="d-h">일정</h3>' + stagesHtml(n.stages) + '</section>';
    }
    if (n.fit) {
      h += '<section class="d-block"><h3 class="d-h">참고</h3><p class="fit">' + esc(n.fit) + '</p></section>';
    }
    if (n.memo) {
      h += '<p class="memo"><span class="d-k">메모</span>' + esc(n.memo) + '</p>';
    }
    h += '<p class="d-link">공식 원문은 이 탭 아래 <b>공고 원문 링크</b>에서 열 수 있어.</p>';
    h += '</div>';
    return h;
  }

  function cardHtml(n, st) {
    var open = !!state.open[n.id];
    var star = isStar(n.id);
    var h = '<li class="notice' + (open ? ' is-open' : '') + '" id="notice-' + esc(n.id) + '">';
    h += '<article class="card">';
    h += '<div class="n-top">';
    h += '<div class="n-head">';
    h += '<p class="n-org">' + esc(n.org) + ' · ' + esc(n.typeLabel) + '</p>';
    h += '<h2 class="n-title">' + esc(n.title) + '</h2>';
    h += '<p class="n-region">' + esc(n.region) + '</p>';
    h += '</div>';
    h += '<button type="button" class="star' + (star ? ' on' : '') + '" data-act="star" data-id="' + esc(n.id) + '" aria-pressed="' + star +
      '" aria-label="' + esc(n.title) + ' 관심 공고' + (star ? '에서 빼기' : '에 담기') + '">' + starSvg(star) + '</button>';
    h += '</div>';
    h += '<button type="button" class="card-main" data-act="toggle" data-id="' + esc(n.id) + '" aria-expanded="' + open + '" aria-controls="detail-' + esc(n.id) + '">';
    h += '<span class="n-badges">' + badgeHtml(st) + '</span>';
    h += '<span class="n-period">' + esc(n.period) + '</span>';
    h += '<span class="n-sum">' + esc(n.summary) + '</span>';
    h += '<span class="c-more">' + (open ? '접기' : '자세히') + ' ' + chevSvg() + '</span>';
    h += '</button>';
    if (open) h += detailHtml(n);
    h += '</article></li>';
    return h;
  }

  function emptyHtml() {
    if (state.filter === 'star') {
      return '<p class="empty-t">아직 ★한 공고가 없어.</p>' +
        '<p class="empty-d">공고 카드 오른쪽 ★를 누르면 여기에 모여.</p>' +
        '<button type="button" class="empty-btn" data-act="filter" data-id="all">전체 공고 보기</button>';
    }
    return '<p class="empty-t">이 조건에 맞는 공고가 없어.</p>' +
      '<p class="empty-d">공고가 더 쌓이면 여기에 보여.</p>' +
      '<button type="button" class="empty-btn" data-act="filter" data-id="all">전체 공고 보기</button>';
  }

  function renderCards() {
    var el = document.getElementById('cards');
    if (!el) return;
    var ms = nowMs(), today = todayDay();
    var list = filteredList(today, ms);
    if (!list.length) { el.innerHTML = '<li class="empty">' + emptyHtml() + '</li>'; return; }
    var h = '';
    for (var i = 0; i < list.length; i++) h += cardHtml(list[i].n, list[i].st);
    el.innerHTML = h;
  }

  function renderFilters(today, ms) {
    var el = document.getElementById('filters');
    if (el) el.innerHTML = filtersHtml(today, ms);
  }

  function renderResult(today, ms) {
    var el = document.getElementById('result');
    if (!el) return;
    var c = countsOf(today, ms);
    var list = filteredList(today, ms);
    var label = { all: '', active: '진행 중', closed: '모집종료', star: '★ 관심' }[state.filter] || '';
    var h = '공고 <b>' + c.all + '</b>건 · 진행 중 <b>' + c.active + '</b>건';
    if (state.filter !== 'all') h += ' · ' + esc(label) + ' <b>' + list.length + '</b>건';
    el.innerHTML = h;
  }

  /* ── 공고 유형 한입 (접이식) ── */
  function typesHtml() {
    var open = !!state.typesOpen;
    var h = '<button type="button" class="g-head" data-act="types" aria-expanded="' + open + '">' +
      '<span class="g-ht"><span class="g-title">공고 유형 한입</span><span class="g-count">' + TYPES.length + '가지 · 유형별 참고</span></span>' +
      chevSvg() + '</button>';
    if (!open) return h;
    h += '<ul class="g-list">';
    for (var i = 0; i < TYPES.length; i++) {
      var t = TYPES[i];
      h += '<li class="g-term">' +
        '<div class="g-t"><span class="g-en">' + esc(t.name) + '</span><span class="g-ko">' + esc(t.who) + '</span></div>' +
        '<p class="g-mean">' + esc(t.desc) + '</p>' +
        '<p class="g-say"><span class="d-k">참고</span>' + esc(t.fit) + '</p>' +
      '</li>';
    }
    h += '</ul>';
    return h;
  }
  function renderTypes() {
    var el = document.getElementById('types');
    if (el) el.innerHTML = typesHtml();
  }

  /* ── 내 조건: 판정 ── */
  function answers() {
    var a = {};
    for (var i = 0; i < CRITERIA.length; i++) a[CRITERIA[i].id] = critValue(CRITERIA[i]);
    return a;
  }

  function verdictOf(a) {
    var level, title, detail;
    var coreOk = a.house === 'yes' && a.age === 'yes';
    if (!coreOk) {
      level = 'no';
      title = '기본 요건에서 걸려';
      detail = (a.house !== 'yes' ? '무주택 세대구성원 요건을 다시 확인해. ' : '') +
        (a.age !== 'yes' ? '청년 나이(만 19~39세) 기준을 확인해 — 대학생·취업준비생 예외가 있는 공고도 있어.' : '');
    } else if (a.income === 'yes' && a.asset === 'yes') {
      level = 'ok';
      title = '가능성 높음 (참고 판정)';
      detail = '무주택·청년 나이·소득·자산 기준을 모두 충족한다고 답했어. 실제 순위·가점은 공고문과 자산심사로 정해져.';
    } else if (a.income === 'no' || a.asset === 'no') {
      level = 'check';
      title = '일부 기준 미달 — 공고별로 달라';
      detail = '답 기준으로 소득·자산 기준 하나가 넘어. 청년 3순위·전세임대 I/II처럼 공고마다 문턱이 달라서 다른 공고는 가능할 수 있어.';
    } else {
      level = 'check';
      title = '기본 요건 통과 · 소득·자산 확인 필요';
      detail = '무주택·청년 나이는 해당해. 소득·자산은 아래 기준표와 비교해 ‘예/아니오’를 골라 줘.';
    }
    var tips = [];
    if (a.marriage === 'yes') tips.push('신혼부부 공고(신혼·신생아 전세임대 I·II, 행복주택 신혼부부)도 신청할 수 있어.');
    else tips.push('지금은 청년 유형 중심 — 신혼부부 공고는 예비신혼부부 3순위(혼인 예정 증빙)만 가능해.');
    if (a.account === 'yes') tips.push('주택청약종합저축 보유 — 납입 24회 이상이면 청년매입임대 가점 3점.');
    else tips.push('청약통장이 없으면 일반 청약·가점에서 불리해 — 보유·납입 내역을 확인해.');
    if (a.income === 'unknown' || a.asset === 'unknown') tips.push('소득·자산이 ‘모름’이면 기준표를 보고 바꿔 봐.');
    return { level: level, title: title, detail: detail, tips: tips };
  }

  function verdictHtml() {
    var v = verdictOf(answers());
    var h = '<div class="v-top"><span class="v-tag v-' + v.level + '">참고 판정</span><h2 class="v-t">' + esc(v.title) + '</h2></div>';
    h += '<p class="v-d">' + esc(v.detail) + '</p>';
    h += '<ul class="v-tips">';
    for (var i = 0; i < v.tips.length; i++) h += '<li>' + esc(v.tips[i]) + '</li>';
    h += '</ul>';
    h += '<p class="v-dis">※ 간이 참고 판정 — 공식 공고문과 소득·자산 심사가 우선이야. 기준 숫자는 2026년 12월 공고 기준.</p>';
    return h;
  }

  function criteriaHtml() {
    var a = answers();
    var opts = [['yes', '예'], ['no', '아니오'], ['unknown', '모름']];
    var h = '';
    for (var i = 0; i < CRITERIA.length; i++) {
      var c = CRITERIA[i];
      var cur = a[c.id];
      h += '<li class="crit" id="crit-' + esc(c.id) + '">';
      h += '<div class="crit-top"><span class="crit-label">' + esc(c.label) + '</span><span class="crit-basis">' + esc(c.basis) + '</span></div>';
      h += '<p class="crit-hint">' + esc(c.hint) + '</p>';
      h += '<div class="seg" role="group" aria-label="' + esc(c.label) + '">';
      for (var j = 0; j < opts.length; j++) {
        var on = cur === opts[j][0];
        h += '<button type="button" class="seg-b' + (on ? ' on' : '') + '" data-act="crit" data-id="' + esc(c.id) + '" data-v="' + opts[j][0] +
          '" aria-pressed="' + on + '">' + opts[j][1] + '</button>';
      }
      h += '</div>';
      h += '<p class="crit-note">' + esc(c.note) + '</p>';
      h += '</li>';
    }
    return h;
  }

  function thresholdsHtml() {
    var h = '<h2 class="sec-h">참고 기준표 <span class="sec-n">2026년 공고 기준 · 확인 필요</span></h2><ul class="th-list">';
    for (var i = 0; i < THRESHOLDS.length; i++) {
      h += '<li class="th"><b class="th-k">' + esc(THRESHOLDS[i].k) + '</b><span class="th-v">' + esc(THRESHOLDS[i].v) + '</span></li>';
    }
    h += '</ul><p class="th-note">' + esc(DATA.thresholdNote || '') + '</p>';
    return h;
  }

  function renderCheck() {
    var v = document.getElementById('verdict');
    if (v) v.innerHTML = verdictHtml();
    var c = document.getElementById('criteria');
    if (c) c.innerHTML = criteriaHtml();
    var t = document.getElementById('thresholds');
    if (t) t.innerHTML = thresholdsHtml();
  }

  /* ── 준비·일정 ── */
  function timelineHtml() {
    var today = todayDay();
    var h = '';
    for (var i = 0; i < TIMELINE.length; i++) {
      var t = TIMELINE[i];
      var diff = diffDays(t.day, today);
      var past = diff < 0;
      var dd = '';
      if (!t.noDday) {
        if (past) dd = '<span class="tl-dd past">지남</span>';
        else if (diff === 0) dd = '<span class="tl-dd today">오늘</span>';
        else dd = '<span class="tl-dd">D-' + diff + '</span>';
      }
      var when = t.whenText || fullDateLabel(t.day);
      h += '<li class="tl-item k-' + esc(t.kind) + (past ? ' is-past' : '') + '">' +
        '<div class="tl-when"><span class="tl-date">' + esc(when) + (t.time ? ' ' + esc(t.time) : '') + '</span>' + dd + '</div>' +
        '<div class="tl-body"><p class="tl-label">' + esc(t.label) + '</p>' +
          (t.note ? '<p class="tl-note">' + esc(t.note) + '</p>' : '') + '</div>' +
      '</li>';
    }
    return h;
  }

  function prepHtml() {
    var h = '';
    for (var g = 0; g < PREP.length; g++) {
      h += '<section class="prep-grp"><h3 class="prep-phase">' + esc(PREP[g].phase) + '</h3><ul class="prep-list">';
      var items = PREP[g].items || [];
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        var done = isPrep(it.id);
        h += '<li><button type="button" class="prep-item' + (done ? ' on' : '') + '" data-act="prep" data-id="' + esc(it.id) + '" aria-pressed="' + done + '">' +
          '<span class="prep-box" aria-hidden="true">' + (done ? '✓' : '') + '</span>' +
          '<span class="prep-b"><span class="prep-t">' + esc(it.t) + '</span>' +
            '<span class="prep-why">' + esc(it.why) + '</span>' +
            '<span class="prep-src">' + (it.src === '기억' ? '참고' : '일반 안내 · 참고') + '</span></span>' +
        '</button></li>';
      }
      h += '</ul></section>';
    }
    return h;
  }

  function cautionHtml() {
    if (!CAUTION) return '';
    return '<h2 class="caution-t">' + esc(CAUTION.title) + '</h2><p class="caution-d">' + esc(CAUTION.body) + '</p>';
  }

  function renderPlan() {
    var tl = document.getElementById('timeline');
    if (tl) tl.innerHTML = timelineHtml();
    var p = document.getElementById('prep');
    if (p) p.innerHTML = prepHtml();
    var c = document.getElementById('caution');
    if (c) c.innerHTML = cautionHtml();
    var nw = document.getElementById('nextWhen');
    if (nw) nw.textContent = fullDateLabel(META.asOfDay || todayDay()) + ' ' + (META.asOfTime || '17:30') + ' 스냅샷';
  }

  /* ── 탭 ── */
  var TABS = ['notices', 'check', 'plan'];
  function applyTab() {
    for (var i = 0; i < TABS.length; i++) {
      var k = TABS[i];
      var b = document.getElementById('tab-' + k);
      var p = document.getElementById('panel-' + k);
      var on = k === state.tab;
      if (b) {
        b.setAttribute('class', 'tab' + (on ? ' on' : ''));
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.setAttribute('tabindex', on ? '0' : '-1');
      }
      if (p) p.hidden = !on;
    }
  }
  function setTab(id) {
    if (TABS.indexOf(id) === -1) return;
    state.tab = id;
    ssSet(SS_TAB, id);
    applyTab();
    if (id === 'check') renderCheck();
    if (id === 'plan') renderPlan();
    if (id === 'notices') renderAll();
  }

  /* ── 전체 그리기 ── */
  function renderAll() {
    var ms = nowMs(), today = todayDay();
    renderMast();
    var f = document.getElementById('fresh');
    if (f) f.innerHTML = freshHtml();
    var ch = document.getElementById('channels');
    if (ch) ch.innerHTML = channelsHtml();
    renderFilters(today, ms);
    renderResult(today, ms);
    renderCards();
    renderTypes();
    renderCheck();
    renderPlan();
    applyTab();
    var tn = document.getElementById('tabNNotice');
    if (tn) tn.textContent = String(NOTICES.length);
    var nc = document.getElementById('noticeCount');
    if (nc) nc.textContent = NOTICES.length + '건';
  }

  /* ── 조작 ── */
  function onClick(e) {
    var t = e && e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'tab') {
      setTab(t.getAttribute('data-id'));
    } else if (act === 'filter') {
      var fid = t.getAttribute('data-id') || 'all';
      if (fid !== 'all' && fid !== 'active' && fid !== 'closed' && fid !== 'star') fid = 'all';
      state.filter = fid;
      var today = todayDay(), ms = nowMs();
      renderFilters(today, ms);
      renderResult(today, ms);
      renderCards();
    } else if (act === 'star') {
      toggleStar(t.getAttribute('data-id'));
      var td = todayDay(), mm = nowMs();
      renderFilters(td, mm);
      renderResult(td, mm);
      renderCards();
    } else if (act === 'toggle') {
      var nid = t.getAttribute('data-id');
      if (!NOTICE_BY_ID[nid]) return;
      state.open[nid] = !state.open[nid];
      renderCards();
    } else if (act === 'types') {
      state.typesOpen = !state.typesOpen;
      renderTypes();
    } else if (act === 'crit') {
      var cid = t.getAttribute('data-id');
      var v = t.getAttribute('data-v');
      if (v !== 'yes' && v !== 'no' && v !== 'unknown') return;
      var found = false;
      for (var i = 0; i < CRITERIA.length; i++) if (CRITERIA[i].id === cid) found = true;
      if (!found) return;
      lsSet(KEY_CRIT + cid, v);
      renderCheck();
    } else if (act === 'prep') {
      togglePrep(t.getAttribute('data-id'));
      var p = document.getElementById('prep');
      if (p) p.innerHTML = prepHtml();
    }
  }

  function onKey(e) {
    if (!e) return;
    var k = e.key;
    if (k !== 'ArrowLeft' && k !== 'ArrowRight') return;
    var tgt = e.target;
    if (!tgt || !tgt.getAttribute || !tgt.getAttribute('data-act') || tgt.getAttribute('data-act') !== 'tab') return;
    var idx = TABS.indexOf(state.tab);
    if (idx === -1) return;
    var next = (idx + (k === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length;
    setTab(TABS[next]);
    var b = document.getElementById('tab-' + TABS[next]);
    if (b && b.focus) b.focus();
  }

  function init() {
    var savedTab = ssGet(SS_TAB);
    if (savedTab === 'notices' || savedTab === 'check' || savedTab === 'plan') state.tab = savedTab;
    renderAll();
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    window.__housingState = state;
    window.__housingRender = renderAll;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
