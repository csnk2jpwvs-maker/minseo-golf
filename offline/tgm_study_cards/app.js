/* TGM 공부 카드 — 앱 로직 (정적 미니앱, 서버 없음)
 * 저장: localStorage (키 하나에 값 하나, 단원별 키)
 *   tgm.u.<slug>     "1"        단원 완료 체크
 *   tgm.q.<slug>     "o" | "x"  미니 퀴즈 채점
 *   tgm.note.<slug>  문자열      내 메모 (비우면 키 삭제)
 *   tgm.last.<slug>  YYYY-MM-DD 마지막으로 본 날짜 (복습 기록)
 * sessionStorage
 *   tgm.draw         오늘 뽑은 카드 {d:"YYYY-MM-DD", s:slug}
 * 화면 상태(보던 화면·열린 답)는 저장하지 않는다. 첫 로드에서는 저장소에 쓰지 않는다.
 * 0번 guide(#용어 가이드)는 고정 섹션 — 단원 배열(UNITS) 밖에 있어 진도·페이저·용어집 수에
 * 끼어들지 않고, tgm.* 저장 키도 새로 만들지 않는다.
 */
(function () {
  'use strict';

  var DATA = window.TGM_DATA || { meta: {}, units: [], glossary: [], guide: null };
  var UNITS = DATA.units || [];
  var GLOSS = DATA.glossary || [];
  var GUIDE = DATA.guide || null;
  var SOURCE = (DATA.meta && DATA.meta.source) || '원문: 골핑머신 7판 한글 스터디 PDF · 정리: 민서님 레슨 노트';

  var BY_SLUG = {};
  for (var i = 0; i < UNITS.length; i++) BY_SLUG[UNITS[i].slug] = i;

  var KEY_U = 'tgm.u.';
  var KEY_Q = 'tgm.q.';
  var KEY_NOTE = 'tgm.note.';
  var KEY_LAST = 'tgm.last.';
  var SS_DRAW = 'tgm.draw';

  var state = { view: 'home', idx: 0, qOpen: false, zoom: false, zoomBig: false, zoomIdx: 0, gq: '', from: 'home', fromY: 0 };

  /* ── 저장소 ── */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function ssSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  function isDone(slug) { return lsGet(KEY_U + slug) === '1'; }
  function markOf(slug) { var m = lsGet(KEY_Q + slug); return (m === 'o' || m === 'x') ? m : ''; }
  function noteOf(slug) { return lsGet(KEY_NOTE + slug) || ''; }
  function lastOf(slug) {
    var v = lsGet(KEY_LAST + slug) || '';
    return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '';
  }
  function countDone() { var n = 0; for (var i = 0; i < UNITS.length; i++) if (isDone(UNITS[i].slug)) n++; return n; }
  function countMark(v) { var n = 0; for (var i = 0; i < UNITS.length; i++) if (markOf(UNITS[i].slug) === v) n++; return n; }
  function countSeen() { var n = 0; for (var i = 0; i < UNITS.length; i++) if (markOf(UNITS[i].slug)) n++; return n; }
  function countNote() { var n = 0; for (var i = 0; i < UNITS.length; i++) if (noteOf(UNITS[i].slug)) n++; return n; }

  /* ── 도구 ── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function shortDate(d) {
    if (!d) return '';
    if (d === todayStr()) return '오늘';
    return d.slice(5).replace('-', '/');
  }
  function markViewed(slug) {
    if (slug && Object.prototype.hasOwnProperty.call(BY_SLUG, slug)) lsSet(KEY_LAST + slug, todayStr());
  }
  function latestViewed() {
    var best = '', bestD = '';
    for (var i = 0; i < UNITS.length; i++) {
      var d = lastOf(UNITS[i].slug);
      if (d && d >= bestD) { bestD = d; best = UNITS[i].slug; }
    }
    return best;
  }
  /* 오늘의 복습 — ① 틀린 퀴즈 ② 완료했는데 오늘 아직 안 본 단원 */
  function reviewUnits() {
    var wrong = [], due = [];
    var today = todayStr();
    for (var i = 0; i < UNITS.length; i++) {
      var u = UNITS[i];
      var m = markOf(u.slug);
      if (m === 'x') wrong.push({ u: u, why: '틀린 퀴즈 · 다시 보기' });
      else if (isDone(u.slug) && lastOf(u.slug) !== today) {
        due.push({ u: u, why: lastOf(u.slug) ? '복습 차례 · 지난번 ' + shortDate(lastOf(u.slug)) : '복습 차례 · 아직 복습 기록 없음' });
      }
    }
    return wrong.concat(due);
  }

  /* ── 오늘의 카드 ── */
  function getDraw() {
    var raw = ssGet(SS_DRAW);
    if (!raw) return '';
    try {
      var o = JSON.parse(raw);
      if (o && o.d === todayStr() && typeof o.s === 'string' && Object.prototype.hasOwnProperty.call(BY_SLUG, o.s)) return o.s;
    } catch (e) {}
    return '';
  }
  function saveDraw(slug) { ssSet(SS_DRAW, JSON.stringify({ d: todayStr(), s: slug })); }
  function drawToday(exclude) {
    var pool = [];
    for (var i = 0; i < UNITS.length; i++) if (!isDone(UNITS[i].slug)) pool.push(UNITS[i]);
    if (!pool.length) pool = UNITS.slice();
    if (exclude && pool.length > 1) {
      var p2 = [];
      for (var j = 0; j < pool.length; j++) if (pool[j].slug !== exclude) p2.push(pool[j]);
      pool = p2;
    }
    if (!pool.length) pool = UNITS.slice();
    var pick = pool[Math.floor(Math.random() * pool.length)];
    saveDraw(pick.slug);
    return pick.slug;
  }

  /* ── 화면 조각 ── */
  function tabbarHTML(active) {
    if (state.view === 'unit' || state.view === 'guide') return '';
    var h = active === 'home';
    var g = active === 'glossary';
    return '<nav class="tabbar" aria-label="화면 전환"><div class="tab-in">' +
      '<button type="button" class="tab' + (h ? ' on' : '') + '" data-act="tab" data-v="home" aria-pressed="' + h + '">단원 카드</button>' +
      '<button type="button" class="tab' + (g ? ' on' : '') + '" data-act="tab" data-v="glossary" aria-pressed="' + g + '">용어집</button>' +
      '</div></nav>';
  }

  function checkSvg() {
    return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  /* ── 홈: 오늘의 복습 · 최근 본 단원 ── */
  function reviewHTML() {
    var list = reviewUnits();
    var h = '<section class="review" aria-label="오늘의 복습">' +
      '<h2 class="list-h rev-h">오늘의 복습 <span class="list-c">' + (list.length ? list.length + '개' : '없음') + '</span></h2>';
    if (!list.length) {
      h += '<p class="rev-empty">오늘 복습할 단원이 없어요 — 아래에서 새 카드 한 장을 뽑아 보세요.</p>';
    } else {
      var show = Math.min(list.length, 3);
      h += '<ol class="rev-list">';
      for (var i = 0; i < show; i++) {
        var r = list[i];
        h += '<li><button type="button" class="rev-item" data-act="open" data-slug="' + esc(r.u.slug) + '">' +
          '<span class="rev-n">' + pad2(r.u.num) + '</span>' +
          '<span class="rev-b"><span class="rev-t">' + esc(r.u.title) + '</span>' +
          '<span class="rev-why">' + esc(r.why) + '</span></span>' +
          '<span class="rev-go" aria-hidden="true">›</span></button></li>';
      }
      h += '</ol>';
      if (list.length > show) h += '<p class="rev-more">외 ' + (list.length - show) + '단원 더 있어요.</p>';
    }
    var lv = latestViewed();
    if (lv) {
      var lu = UNITS[BY_SLUG[lv]];
      h += '<button type="button" class="resume" data-act="open" data-slug="' + esc(lu.slug) + '">' +
        '<span class="resume-k">최근 본 단원 · ' + esc(shortDate(lastOf(lu.slug))) + '</span>' +
        '<span class="resume-t">' + pad2(lu.num) + ' · ' + esc(lu.title) + '</span>' +
        '</button>';
    }
    h += '</section>';
    return h;
  }

  /* ── 0번 #용어 가이드 (고정 섹션) ── */
  function shortName(s) { return String(s == null ? '' : s).replace(/\s*\([^)]*\)/g, ''); }

  function guideCardHTML() {
    if (!GUIDE) return '';
    var chips = '';
    for (var i = 0; i < GUIDE.pairs.length; i++) {
      var p = GUIDE.pairs[i];
      chips += '<span class="gc-chip"><b>' + esc(p.n) + '</b> ' + esc(shortName(p.pp)) + ' ↔ ' + esc(shortName(p.pa)) + '</span>';
    }
    return '<button type="button" class="guide-card" data-act="guide" aria-label="0번 #용어 가이드 열기">' +
      '<span class="gc-top"><span class="gc-num">' + pad2(GUIDE.num) + '</span><span class="gc-kick">' + esc(GUIDE.kicker) + '</span><span class="gc-go" aria-hidden="true">›</span></span>' +
      '<span class="gc-title">' + esc(GUIDE.title) + '</span>' +
      '<span class="gc-sub">' + esc(GUIDE.sub) + '</span>' +
      '<span class="gc-pairs">' + chips + '</span>' +
    '</button>';
  }

  function guideLightboxHTML() {
    var im = (GUIDE && GUIDE.images && GUIDE.images[state.zoomIdx]) ? GUIDE.images[state.zoomIdx] : null;
    if (!im) return '';
    return lightboxHTML(im.src, im.alt, im.title);
  }

  function guideHTML() {
    if (!GUIDE) return '';
    var head = '', rows = '', figs = '';
    for (var h = 0; h < GUIDE.head.length; h++) head += '<th scope="col">' + esc(GUIDE.head[h]) + '</th>';
    for (var i = 0; i < GUIDE.pairs.length; i++) {
      var p = GUIDE.pairs[i];
      rows += '<tr>' +
        '<th scope="row">' + esc(p.n) + '</th>' +
        '<td>' + esc(p.pp) + '</td>' +
        '<td>' + esc(p.pa) + '</td>' +
        '<td>' + esc(p.use) + '</td>' +
      '</tr>';
    }
    for (var k = 0; k < GUIDE.images.length; k++) {
      var im = GUIDE.images[k];
      figs += '<section class="s-sec">' +
        '<h2 class="s-h">' + esc(im.sec) + '</h2>' +
        '<button type="button" class="thumb" data-act="gzoom" data-i="' + k + '" aria-label="' + esc(im.title) + ' 크게 보기">' +
          '<img src="' + esc(im.src) + '" alt="' + esc(im.alt) + '" loading="lazy">' +
          '<span class="thumb-hint">탭해서 크게 보기</span>' +
        '</button>' +
        '<p class="thumb-cap">' + esc(im.cap) + '</p>' +
      '</section>';
    }
    var first = UNITS.length ? UNITS[0].slug : '';
    var html = '<div class="wrap">' +
      '<nav class="crumb">' +
        '<button type="button" class="back" data-act="back"><span aria-hidden="true">←</span> 단원 목록</button>' +
        '<span class="pager">00 / GUIDE</span>' +
      '</nav>' +
      '<article class="sheet">' +
        '<header class="s-head">' +
          '<p class="s-kick"><span class="s-no">' + pad2(GUIDE.num) + '</span><span>' + esc(GUIDE.kicker) + '</span></p>' +
          '<h1 class="s-title">' + esc(GUIDE.title) + '</h1>' +
          '<p class="s-sub">' + esc(GUIDE.sub) + '</p>' +
          '<p class="s-ref"><span class="s-ref-k">원문 근거</span><span>' + esc(GUIDE.source) + '</span></p>' +
        '</header>' +
        '<section class="s-sec">' +
          '<h2 class="s-h">PP 센서 vs PA 힘 모으는 관절 — 1초 암기 짝꿍 표</h2>' +
          '<p class="s-p">' + esc(GUIDE.lead) + '</p>' +
          '<div class="pair-wrap"><table class="pair-t">' +
            '<thead><tr>' + head + '</tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
          '</table></div>' +
          '<p class="thumb-cap">같은 번호끼리 짝꿍 — PP는 어디에 압력이 오는지(센서), PA는 어디에서 힘이 나오는지(엔진)예요.</p>' +
        '</section>' +
        figs +
      '</article>' +
      (first ? '<nav class="pnav">' +
        '<button type="button" class="pbtn" data-act="home">← 단원 목록</button>' +
        '<button type="button" class="pbtn next" data-act="open" data-slug="' + esc(first) + '">1번 단원 →</button>' +
      '</nav>' : '') +
      '<p class="src">0번 #용어 가이드 — 진도(' + UNITS.length + '단원)에는 세지 않아요<br>' + esc(SOURCE) + '</p>' +
    '</div>';

    if (state.zoom) html += guideLightboxHTML();
    return html;
  }

  /* ── 홈 ── */
  function homeHTML() {
    var total = UNITS.length;
    var done = countDone();
    var qo = countMark('o');
    var qseen = countSeen();
    var pct = total ? Math.round(done * 100 / total) : 0;
    var notes = countNote();

    var segs = '';
    var unitsHtml = '';
    for (var i = 0; i < total; i++) {
      var u = UNITS[i];
      var d = isDone(u.slug);
      var m = markOf(u.slug);
      var last = lastOf(u.slug);
      var hasNote = !!noteOf(u.slug);
      segs += '<span class="seg' + (d ? ' on' : '') + '"></span>';
      var qtag = m === 'o' ? ' · 퀴즈 ✓' : (m === 'x' ? ' · 퀴즈 다시' : '');
      var ltag = last ? ' · 본 날 ' + shortDate(last) : '';
      unitsHtml += '<li class="u' + (d ? ' is-done' : '') + '">' +
        '<button type="button" class="u-main" data-act="open" data-slug="' + esc(u.slug) + '">' +
          '<span class="u-num">' + pad2(u.num) + '</span>' +
          '<span class="u-body">' +
            '<span class="u-meta">' + esc(u.kicker) + ' · ' + esc(u.pages) + esc(qtag) + esc(ltag) + '</span>' +
            '<span class="u-title">' + esc(u.title) + (d ? ' <span class="u-done-tag">완료</span>' : '') + (hasNote ? ' <span class="u-note-tag">메모</span>' : '') + '</span>' +
            '<span class="u-sub">' + esc(u.sub) + '</span>' +
            '<span class="u-core">' + esc(u.core) + '</span>' +
          '</span>' +
          '<span class="u-go" aria-hidden="true">›</span>' +
        '</button>' +
        '<button type="button" class="u-check' + (d ? ' on' : '') + '" data-act="toggle" data-slug="' + esc(u.slug) + '" aria-pressed="' + d + '" aria-label="' + esc(u.title) + ' 완료 표시">' + checkSvg() + '</button>' +
      '</li>';
    }

    var drawSlug = getDraw();
    var drawHtml = '';
    if (drawSlug) {
      var du = UNITS[BY_SLUG[drawSlug]];
      drawHtml = '<button type="button" class="today" data-act="open" data-slug="' + esc(du.slug) + '">' +
        '<span class="today-k">오늘 뽑은 카드</span>' +
        '<span class="today-t">' + pad2(du.num) + ' · ' + esc(du.title) + '</span>' +
        '<span class="today-c">' + esc(du.core) + '</span>' +
      '</button>';
    }

    var progFoot = done === total
      ? '<p class="prog-left prog-all">' + total + '단원 모두 완료! 남은 건 위 ‘오늘의 복습’에서 챙겨요.</p>'
      : '<p class="prog-left">남은 단원 <b>' + (total - done) + '</b>개' + (notes ? ' · 내 메모 <b>' + notes + '</b>개' : '') + '</p>';

    return '<div class="wrap">' +
      '<header class="mast">' +
        '<p class="mast-kick">THE GOLFING MACHINE · 7판 한글 스터디</p>' +
        '<h1 class="mast-title">TGM 공부 카드</h1>' +
        '<p class="mast-sub">매일 한 단원 — 원문 용어 · 회원 멘트 · 미니 퀴즈</p>' +
      '</header>' +

      guideCardHTML() +

      '<section class="prog" aria-label="학습 진도">' +
        '<div class="prog-row">' +
          '<span class="prog-k">진도</span>' +
          '<span class="prog-v"><strong>' + done + '</strong> / ' + total + ' 단원 완료 <span class="prog-pct">' + pct + '%</span></span>' +
        '</div>' +
        '<div class="bar" role="img" aria-label="' + total + '단원 중 ' + done + '개 완료 (' + pct + '%)">' + segs + '</div>' +
        '<div class="prog-meta">' +
          '<span>퀴즈 맞힘 <b>' + qo + '</b> / ' + total + '</span>' +
          '<span>퀴즈 확인 <b>' + qseen + '</b> / ' + total + '</span>' +
        '</div>' +
        progFoot +
      '</section>' +

      reviewHTML() +

      '<button type="button" class="draw" data-act="draw">' +
        '<span class="draw-t">오늘의 카드 뽑기</span>' +
        '<span class="draw-s">아직 완료 안 한 단원에서 한 장</span>' +
      '</button>' + drawHtml +

      '<h2 class="list-h">단원 카드 <span class="list-c">' + total + '장</span></h2>' +
      '<ol class="units">' + unitsHtml + '</ol>' +

      '<p class="src">' + esc(SOURCE) + '</p>' +
    '</div>' + tabbarHTML('home');
  }

  /* ── 단원 카드 ── */
  function unitCodes(u) {
    var out = [];
    for (var i = 0; i < u.terms.length; i++) {
      var c = u.terms[i].c || '';
      if (/^[0-9]{1,2}-[0-9A-Z]/.test(c) && !c.match(/p\./)) {
        if (out.indexOf(c) < 0) out.push(c);
      }
    }
    return out.join(' · ');
  }

  function unitHTML() {
    var u = UNITS[state.idx];
    var d = isDone(u.slug);
    var m = markOf(u.slug);
    var open = state.qOpen || !!m;
    var note = noteOf(u.slug);
    var last = lastOf(u.slug);
    var codes = unitCodes(u);

    var terms = '';
    for (var i = 0; i < u.terms.length; i++) {
      var t = u.terms[i];
      terms += '<div class="term">' +
        '<dt><span class="t-n">' + esc(t.n) + '</span>' + (t.c ? '<span class="t-c">' + esc(t.c) + '</span>' : '') + '</dt>' +
        '<dd>' + esc(t.d) + '</dd>' +
      '</div>';
    }

    var quiz = '<div class="quiz">' +
      '<p class="quiz-q">' + esc(u.quiz.q) + '</p>';
    if (!open) {
      quiz += '<button type="button" class="btn-reveal" data-act="reveal">정답 보기</button>';
    } else {
      quiz += '<div class="ans">' +
          '<p class="ans-k">정답</p>' +
          '<p class="ans-a">' + esc(u.quiz.a) + '</p>' +
          '<p class="ans-e">' + esc(u.quiz.e) + '</p>' +
        '</div>' +
        '<div class="grade">' +
          '<span class="grade-k">맞혔어요?</span>' +
          '<button type="button" class="gbtn g-o' + (m === 'o' ? ' on' : '') + '" data-act="grade" data-v="o" aria-pressed="' + (m === 'o') + '">맞혔어요</button>' +
          '<button type="button" class="gbtn g-x' + (m === 'x' ? ' on' : '') + '" data-act="grade" data-v="x" aria-pressed="' + (m === 'x') + '">틀렸어요</button>' +
        '</div>';
    }
    quiz += '</div>';

    var prevDis = state.idx <= 0 ? ' disabled' : '';
    var nextDis = state.idx >= UNITS.length - 1 ? ' disabled' : '';

    var html = '<div class="wrap">' +
      '<nav class="crumb">' +
        '<button type="button" class="back" data-act="back"><span aria-hidden="true">←</span> ' + (state.from === 'glossary' ? '용어집' : (state.from === 'guide' ? '가이드' : '단원 목록')) + '</button>' +
        '<span class="pager">' + (state.idx + 1) + ' / ' + UNITS.length + '</span>' +
      '</nav>' +
      '<article class="sheet">' +
        '<header class="s-head">' +
          '<p class="s-kick"><span class="s-no">' + pad2(u.num) + '</span><span>' + esc(u.kicker) + ' · ' + esc(u.pages) + '</span></p>' +
          '<h1 class="s-title">' + esc(u.title) + '</h1>' +
          '<p class="s-sub">' + esc(u.sub) + '</p>' +
          '<p class="s-ref"><span class="s-ref-k">원문 위치</span><span>7판 한글 스터디 PDF · ' + esc(u.pages) + (codes ? ' · 코드 ' + esc(codes) : '') + '</span></p>' +
          (last ? '<p class="s-last">마지막 복습 · ' + esc(shortDate(last)) + '</p>' : '') +
        '</header>' +

        '<section class="s-sec">' +
          '<h2 class="s-h">핵심 요약</h2>' +
          '<p class="s-p">' + esc(u.summary) + '</p>' +
          (u.formula ? '<p class="formula"><span class="f-k">한 줄 공식</span><span class="f-v">' + esc(u.formula) + '</span></p>' : '') +
        '</section>' +

        '<section class="s-sec">' +
          '<h2 class="s-h">원문 용어</h2>' +
          '<dl class="terms">' + terms + '</dl>' +
        '</section>' +

        '<section class="s-sec quote">' +
          '<h2 class="s-h">회원에게 이렇게 말하세요</h2>' +
          '<p class="q-text">“' + esc(u.member) + '”</p>' +
        '</section>' +

        '<section class="s-sec">' +
          '<h2 class="s-h">미니 퀴즈</h2>' +
          quiz +
        '</section>' +

        '<section class="s-sec">' +
          '<h2 class="s-h">내 메모 <span class="s-hint" id="noteState">' + (note ? '저장됨' : '') + '</span></h2>' +
          '<textarea id="note" class="note" rows="3" maxlength="2000" placeholder="기억할 점, 회원에게 말할 한마디… (입력하면 바로 저장)" aria-label="' + esc(u.title) + ' 내 메모">' + esc(note) + '</textarea>' +
          '<p class="note-help">단원별로 따로 저장돼요. 비우면 지워져요.</p>' +
        '</section>' +

        '<section class="s-sec">' +
          '<h2 class="s-h">요약 시트</h2>' +
          '<button type="button" class="thumb" data-act="zoom" aria-label="' + esc(u.title) + ' 요약 시트 크게 보기">' +
            '<img src="' + esc(u.img) + '" alt="' + esc(u.imgAlt) + '" loading="lazy">' +
            '<span class="thumb-hint">탭해서 크게 보기</span>' +
          '</button>' +
          '<p class="thumb-cap">핀치 확대가 안 되면 시트를 탭해 전체 화면의 ‘크게 보기’로 봐요.</p>' +
        '</section>' +
      '</article>' +

      '<button type="button" class="done' + (d ? ' on' : '') + '" data-act="done" aria-pressed="' + d + '">' +
        '<span class="done-mark" aria-hidden="true">✓</span>' +
        '<span class="done-l">' +
          '<span class="done-a">' + (d ? '완료됨' : '이 단원 완료') + '</span>' +
          '<span class="done-b">' + (d ? '다시 누르면 해제' : '눌러서 진도에 체크') + '</span>' +
        '</span>' +
      '</button>' +

      '<nav class="pnav" aria-label="단원 넘기기">' +
        '<button type="button" class="pbtn" data-act="prev"' + prevDis + '>← 이전</button>' +
        '<button type="button" class="pbtn next" data-act="next"' + nextDis + '>다음 →</button>' +
      '</nav>' +

      '<p class="src">' + esc(u.kicker) + ' ' + esc(u.pages) + ' · ' + esc(u.learned) + ' 학습<br>' + esc(SOURCE) + '</p>' +
    '</div>';

    if (state.zoom) html += lightboxHTML(u.img, u.imgAlt, u.title + ' · 요약 시트');
    return html;
  }

  function lightboxHTML(src, alt, title) {
    return '<div class="lb" role="dialog" aria-modal="true" aria-label="' + esc(title) + ' 크게 보기">' +
      '<div class="lb-bar">' +
        '<span class="lb-t">' + esc(title) + '</span>' +
        '<span class="lb-acts">' +
          '<button type="button" class="lb-btn" data-act="zoomscale" aria-pressed="' + state.zoomBig + '">' + (state.zoomBig ? '맞춤' : '크게 보기') + '</button>' +
          '<button type="button" class="lb-btn lb-x" data-act="closezoom">닫기 ✕</button>' +
        '</span>' +
      '</div>' +
      '<p class="lb-note">‘크게 보기’를 누르면 2.4배로 커져요 — 좌우로 밀어서 보고, 핀치 대신 이 버튼을 쓰세요.</p>' +
      '<div class="lb-scroll' + (state.zoomBig ? ' big' : '') + '"><img src="' + esc(src) + '" alt="' + esc(alt) + '"></div>' +
    '</div>';
  }

  /* ── 용어집 ── */
  function glossGroups() {
    var out = [];
    for (var i = 0; i < UNITS.length; i++) {
      out.push({ key: UNITS[i].slug, label: pad2(UNITS[i].num) + ' · ' + UNITS[i].title });
    }
    out.push({ key: '', label: '기본 용어 · TGM 핵심 원리 표' });
    return out;
  }

  function glossMatch(g, q) {
    if (!q) return true;
    var hay = (g.t + ' ' + (g.ko || '') + ' ' + (g.c || '') + ' ' + (g.d || '')).toLowerCase();
    var toks = q.toLowerCase().split(/\s+/);
    for (var i = 0; i < toks.length; i++) {
      if (!toks[i]) continue;
      if (hay.indexOf(toks[i]) < 0) return false;
    }
    return true;
  }

  function glossCountTotal() {
    var q = state.gq.replace(/^\s+|\s+$/g, '');
    if (!q) return GLOSS.length;
    var n = 0;
    for (var i = 0; i < GLOSS.length; i++) if (glossMatch(GLOSS[i], q)) n++;
    return n;
  }

  function gcountText() {
    var q = state.gq.replace(/^\s+|\s+$/g, '');
    if (!q) return '전체 ' + GLOSS.length + '개 용어 — ' + UNITS.length + '단원 + 기본 용어';
    return '‘' + q + '’ — ' + glossCountTotal() + '개 맞음 (전체 ' + GLOSS.length + '개)';
  }

  function glossaryResultsHTML() {
    var q = state.gq.replace(/^\s+|\s+$/g, '');
    var groups = glossGroups();
    var html = '';
    var shown = 0;
    for (var gi = 0; gi < groups.length; gi++) {
      var grp = groups[gi];
      var rows = '';
      for (var i = 0; i < GLOSS.length; i++) {
        var g = GLOSS[i];
        if ((g.u || '') !== grp.key) continue;
        if (!glossMatch(g, q)) continue;
        shown++;
        var inner = '<span class="g-top"><span class="g-t">' + esc(g.t) + '</span>' + (g.c ? '<span class="g-c">' + esc(g.c) + '</span>' : '') + '</span>' +
          (g.ko ? '<span class="g-ko">' + esc(g.ko) + '</span>' : '') +
          '<span class="g-d">' + esc(g.d) + '</span>';
        if (g.u) {
          rows += '<button type="button" class="g-row" data-act="open" data-slug="' + esc(g.u) + '">' + inner + '<span class="g-go">' + esc(grp.label) + ' 카드 보기 ›</span></button>';
        } else {
          rows += '<div class="g-row is-static">' + inner + '</div>';
        }
      }
      if (rows) {
        var head = grp.key
          ? '<h2 class="g-grp"><button type="button" class="g-hbtn" data-act="open" data-slug="' + esc(grp.key) + '">' + esc(grp.label) + '<span class="g-hgo">카드 열기 ›</span></button></h2>'
          : '<h2 class="g-grp">' + esc(grp.label) + '</h2>';
        html += head + rows;
      }
    }
    if (!shown) {
      html = '<p class="g-empty">‘' + esc(q) + '’에 맞는 용어가 없어요. FLW · PP#3 · 힌지 · SNARES · PA#4처럼 찾아보세요.</p>';
    }
    return html;
  }

  function glossaryShellHTML() {
    return '<div class="wrap">' +
      '<header class="mast">' +
        '<p class="mast-kick">GLOSSARY · ' + UNITS.length + '단원 + 기본 용어</p>' +
        '<h1 class="mast-title">TGM 용어집</h1>' +
        '<p class="mast-sub">용어를 치면 바로 찾아줘 — 결과를 누르면 그 단원 카드가 열려</p>' +
      '</header>' +
      '<div class="search">' +
        '<input id="gq" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="용어 검색 — FLW, PP#3, 힌지, 10-12-C…" value="' + esc(state.gq) + '" aria-label="용어 검색">' +
        '<button type="button" id="gclear" class="gclear" data-act="clearq" aria-label="검색어 지우기"' + (state.gq ? '' : ' hidden') + '>✕</button>' +
      '</div>' +
      '<p class="g-count" id="gcount" aria-live="polite">' + esc(gcountText()) + '</p>' +
      '<div id="gres">' + glossaryResultsHTML() + '</div>' +
      '<p class="src">' + esc(SOURCE) + '</p>' +
    '</div>' + tabbarHTML('glossary');
  }

  function renderGlossaryResults() {
    var el = document.getElementById('gres');
    if (el) el.innerHTML = glossaryResultsHTML();
    var c = document.getElementById('gcount');
    if (c) c.textContent = gcountText();
  }

  /* ── 그리기 ── */
  function render(toTop) {
    var el = document.getElementById('screen');
    if (!el) return;
    var y = (typeof window.scrollY === 'number') ? window.scrollY : 0;
    if (state.view === 'home') el.innerHTML = homeHTML();
    else if (state.view === 'unit') el.innerHTML = unitHTML();
    else if (state.view === 'guide') el.innerHTML = guideHTML();
    else el.innerHTML = glossaryShellHTML();
    if (typeof window.scrollTo === 'function') window.scrollTo(0, toTop ? 0 : y);
  }

  function setUnit(idx) {
    if (idx < 0) idx = 0;
    if (idx > UNITS.length - 1) idx = UNITS.length - 1;
    state.idx = idx;
    state.qOpen = !!markOf(UNITS[idx].slug);
    markViewed(UNITS[idx].slug);
  }

  function goBack() {
    state.zoom = false; state.zoomBig = false; state.zoomIdx = 0;
    if (state.view === 'guide') {
      state.view = 'home';
      state.from = 'home';
      render(true);
    } else if (state.from === 'glossary') {
      var y = state.fromY || 0;
      state.view = 'glossary';
      state.from = 'home';
      render(true);
      if (typeof window.scrollTo === 'function') window.scrollTo(0, y);
    } else if (state.from === 'guide') {
      state.view = 'guide';
      state.from = 'home';
      render(true);
    } else {
      state.view = 'home';
      state.from = 'home';
      render(true);
    }
  }

  /* ── 동작 ── */
  function onClick(e) {
    var t = e && e.target;
    var el = (t && t.closest) ? t.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    var slug = el.getAttribute('data-slug');
    var v = el.getAttribute('data-v');
    var cu;

    if (act === 'tab') { state.view = (v === 'glossary') ? 'glossary' : 'home'; state.from = 'home'; state.zoom = false; state.zoomBig = false; state.zoomIdx = 0; render(true); return; }
    if (act === 'home') { state.view = 'home'; state.from = 'home'; state.zoom = false; state.zoomBig = false; state.zoomIdx = 0; render(true); return; }
    if (act === 'guide') { if (GUIDE) { state.view = 'guide'; state.from = 'home'; state.zoom = false; state.zoomBig = false; state.zoomIdx = 0; render(true); } return; }
    if (act === 'back') { goBack(); return; }

    if (act === 'open') {
      if (slug && Object.prototype.hasOwnProperty.call(BY_SLUG, slug)) {
        if (state.view === 'glossary') {
          state.from = 'glossary';
          state.fromY = (typeof window.scrollY === 'number') ? window.scrollY : 0;
        } else if (state.view === 'guide') {
          state.from = 'guide';
        } else if (state.view === 'home' || state.view === 'unit') {
          state.from = 'home';
        }
        setUnit(BY_SLUG[slug]);
        state.view = 'unit';
        state.zoom = false;
        state.zoomBig = false;
        render(true);
      }
      return;
    }

    if (act === 'toggle') {
      if (slug) { if (isDone(slug)) lsDel(KEY_U + slug); else lsSet(KEY_U + slug, '1'); }
      render(false);
      return;
    }

    if (act === 'draw') {
      var s = drawToday(getDraw());
      state.from = 'home';
      setUnit(BY_SLUG[s]);
      state.view = 'unit';
      state.zoom = false;
      state.zoomBig = false;
      render(true);
      return;
    }

    if (act === 'prev') { if (state.idx > 0) { setUnit(state.idx - 1); state.zoom = false; state.zoomBig = false; render(true); } return; }
    if (act === 'next') { if (state.idx < UNITS.length - 1) { setUnit(state.idx + 1); state.zoom = false; state.zoomBig = false; render(true); } return; }

    if (act === 'reveal') { state.qOpen = true; render(false); return; }

    if (act === 'grade') {
      cu = UNITS[state.idx];
      if (markOf(cu.slug) === v) lsDel(KEY_Q + cu.slug); else lsSet(KEY_Q + cu.slug, v);
      state.qOpen = true;
      render(false);
      return;
    }

    if (act === 'done') {
      cu = UNITS[state.idx];
      if (isDone(cu.slug)) lsDel(KEY_U + cu.slug); else lsSet(KEY_U + cu.slug, '1');
      render(false);
      return;
    }

    if (act === 'zoom') { state.zoom = true; state.zoomBig = false; render(false); return; }
    if (act === 'gzoom') {
      var gi = parseInt(el.getAttribute('data-i'), 10);
      state.zoomIdx = (gi >= 0) ? gi : 0;
      state.zoom = true; state.zoomBig = false; render(false); return;
    }
    if (act === 'zoomscale') { state.zoomBig = !state.zoomBig; render(false); return; }
    if (act === 'closezoom') { state.zoom = false; state.zoomBig = false; state.zoomIdx = 0; render(false); return; }

    if (act === 'clearq') {
      state.gq = '';
      var gi = document.getElementById('gq');
      if (gi) { gi.value = ''; if (gi.focus) gi.focus(); }
      var gc = document.getElementById('gclear');
      if (gc) gc.hidden = true;
      renderGlossaryResults();
      return;
    }
  }

  function onInput(e) {
    var t = e && e.target;
    if (!t) return;
    if (t.id === 'gq') {
      state.gq = t.value || '';
      var gc = document.getElementById('gclear');
      if (gc) gc.hidden = !state.gq;
      renderGlossaryResults();
      return;
    }
    if (t.id === 'note' && state.view === 'unit') {
      var cu = UNITS[state.idx];
      var val = (t.value == null) ? '' : String(t.value);
      var blank = val.replace(/\s+/g, '') === '';
      if (blank) lsDel(KEY_NOTE + cu.slug); else lsSet(KEY_NOTE + cu.slug, val);
      var ns = document.getElementById('noteState');
      if (ns) ns.textContent = blank ? '' : '저장됨';
    }
  }

  function onKey(e) {
    var k = e && e.key;
    if (k === 'Escape' && state.zoom) { state.zoom = false; state.zoomBig = false; state.zoomIdx = 0; render(false); return; }
    if (state.view !== 'unit' || state.zoom) return;
    if (k === 'ArrowLeft' && state.idx > 0) { setUnit(state.idx - 1); render(true); }
    if (k === 'ArrowRight' && state.idx < UNITS.length - 1) { setUnit(state.idx + 1); render(true); }
  }

  var tX = 0, tY = 0, tracking = false;
  function onTouchStart(e) {
    if (state.view !== 'unit' || state.zoom) { tracking = false; return; }
    var t = e && e.touches && e.touches[0];
    if (!t) { tracking = false; return; }
    tX = t.clientX; tY = t.clientY; tracking = true;
  }
  function onTouchEnd(e) {
    if (!tracking) return;
    tracking = false;
    var t = e && e.changedTouches && e.changedTouches[0];
    if (!t) return;
    var dx = t.clientX - tX, dy = t.clientY - tY;
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
    if (dx < 0 && state.idx < UNITS.length - 1) { setUnit(state.idx + 1); render(true); }
    else if (dx > 0 && state.idx > 0) { setUnit(state.idx - 1); render(true); }
  }

  function init() {
    state.view = 'home';
    state.idx = 0;
    render(true);
  }

  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('keydown', onKey);
  document.addEventListener('touchstart', onTouchStart, { passive: true });
  document.addEventListener('touchend', onTouchEnd, { passive: true });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* 테스트에서 상태를 들여다볼 수 있게 (앱 동작에는 영향 없음) */
  window.__tgmState = state;
})();
