/* 레슨 증상 찾기 — 앱 로직 (정적 미니앱, 서버 없음)
 * 저장(localStorage — 값 하나에 키 하나)
 *   lsw.f.<symptom id>   "1"   자주 쓰는 카드(★)
 *   lsw.lesson           "1"   레슨 모드(카드 글씨 1.3배)
 * 화면 상태(검색어·칩·펼친 카드·열린 단원)는 저장하지 않고, 새로 열면 기본값으로 돌아간다.
 * 코드 번역기: 검색어가 코드 모양(6-D · 6d · 1014 · 12-5.1 …)이면 codes.js 의 window.CODE_DICT 에서 찾아
 *   맨 위 '코드 번역 카드'(이름·챕터·쪽수·한 줄 뜻·회원 1줄 멘트·단원/증상 점프)를 보여 주고, 아래에는 연결된 증상 카드를 나열한다.
 * 테스트 훅: window.__lessonState · window.__lessonRender · window.__lessonOpenUnit · window.__lessonCodeLookup
 */
(function () {
  'use strict';

  var DATA = window.LESSON_DATA || { meta: {}, symptoms: [], concepts: [], units: [] };
  var META = DATA.meta || {};
  var SYMPTOMS = DATA.symptoms || [];
  var CONCEPTS = DATA.concepts || [];
  var UNITS = DATA.units || [];

  var KEY_F = 'lsw.f.';
  var KEY_LESSON = 'lsw.lesson';
  var PUNCT = /[!-\/:-@\[-`{-~·•…—–“”‘’「」『』《》〈〉、。]/g;

  var SYM_BY_ID = {}, CONCEPT_BY_ID = {}, UNIT_BY_ID = {}, UNIT_INDEX = {};
  (function buildIndex() {
    for (var i = 0; i < SYMPTOMS.length; i++) SYM_BY_ID[SYMPTOMS[i].id] = SYMPTOMS[i];
    for (var j = 0; j < CONCEPTS.length; j++) CONCEPT_BY_ID[CONCEPTS[j].id] = CONCEPTS[j];
    for (var k = 0; k < UNITS.length; k++) { UNIT_BY_ID[UNITS[k].id] = UNITS[k]; UNIT_INDEX[UNITS[k].id] = k; }
  })();

  var state = { q: '', chip: '', starOnly: false, open: {}, unit: null, lesson: false, gloss: false };

  /* ── TGM 코드 번역기 (codes.js · window.CODE_DICT) ── */
  var DICT = window.CODE_DICT || [];
  var QUICK = window.CODE_QUICK || ['6-D', '10-14-C', '10-18-A', '10-19-C', '12-5.1', '14-0'];
  var CODE_STRIP = /[\s\u00a0\u200b\-_.·#]/g;
  var CODE_SHAPE = /^[0-9]+([a-z]?[0-9]+)*[a-z]?$/;
  var CODE_KID_CAP = 12;
  var CODE_SYM_CAP = 6;

  function codeNorm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(CODE_STRIP, '');
  }
  /* 코드 모양: 숫자로 시작해 숫자·한 글자 영문이 번갈아 나오는 짧은 문자열 (6d · 1014 · 12-5.1 · 10-18-a · 6-c-1#3) */
  function isCodeLike(q) {
    var t = codeNorm(q);
    return !!t && t.length <= 14 && CODE_SHAPE.test(t);
  }

  var CODE_INDEX = [];
  (function buildCodeIndex() {
    for (var i = 0; i < DICT.length; i++) {
      var e = DICT[i];
      CODE_INDEX.push({ e: e, n: codeNorm(e.c) });
      var al = e.al || [];
      for (var j = 0; j < al.length; j++) CODE_INDEX.push({ e: e, n: codeNorm(al[j]) });
    }
  })();

  function codeCmp(a, b) {
    var la = codeNorm(a.c).length, lb = codeNorm(b.c).length;
    if (la !== lb) return la - lb;
    return a.c < b.c ? -1 : (a.c > b.c ? 1 : 0);
  }

  /* 돌려주는 값: null(코드 모양이 아님) | { main, kids, miss, exact, t } */
  function codeLookup(q) {
    if (!isCodeLike(q)) return null;
    var t = codeNorm(q), i, it;
    var exact = null, kids = [], parents = [];
    for (i = 0; i < CODE_INDEX.length; i++) {
      it = CODE_INDEX[i];
      if (it.n === t) { if (!exact) exact = it.e; }
      else if (it.n.length > t.length && it.n.indexOf(t) === 0) kids.push(it.e);
      else if (it.n.length < t.length && t.indexOf(it.n) === 0) parents.push(it.e);
    }
    var main = exact;
    if (!main && parents.length) {
      parents.sort(function (a, b) { return codeNorm(b.c).length - codeNorm(a.c).length; });
      main = parents[0];
    }
    if (!main && kids.length) {
      kids.sort(codeCmp);
      main = kids.shift();
    }
    if (!main) return { main: null, kids: [], miss: true, exact: false, t: t };
    var mn = codeNorm(main.c), sub = [], seen = {};
    for (i = 0; i < kids.length; i++) {
      if (kids[i].c === main.c) continue;
      if (exact && codeNorm(kids[i].c).indexOf(mn) !== 0) continue;
      if (seen[kids[i].c]) continue;
      seen[kids[i].c] = 1;
      sub.push(kids[i]);
    }
    return { main: main, kids: sub, miss: false, exact: !!exact, t: t };
  }

  /* 코드에 연결된 증상 카드 — 단원이 있으면 그 단원에 연결된 증상, 없으면 사전의 syms */
  function symsOfEntry(e) {
    if (!e) return [];
    var out = [], i, j;
    if (e.unit) {
      for (i = 0; i < SYMPTOMS.length; i++) {
        var us = SYMPTOMS[i].units || [];
        for (j = 0; j < us.length; j++) {
          if (us[j].id === e.unit) { out.push(SYMPTOMS[i]); break; }
        }
      }
      return out;
    }
    var ids = e.syms || [];
    for (i = 0; i < SYMPTOMS.length; i++) {
      for (j = 0; j < ids.length; j++) {
        if (ids[j] === SYMPTOMS[i].id) { out.push(SYMPTOMS[i]); break; }
      }
    }
    return out;
  }

  /* ── 저장소 ── */
  function lsGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function lsSet(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }
  function lsDel(key) { try { localStorage.removeItem(key); } catch (e) {} }
  function isStar(id) { return lsGet(KEY_F + id) === '1'; }
  function toggleStar(id) {
    if (!SYM_BY_ID[id]) return;
    if (isStar(id)) lsDel(KEY_F + id); else lsSet(KEY_F + id, '1');
  }
  function countStar() {
    var n = 0;
    for (var i = 0; i < SYMPTOMS.length; i++) if (isStar(SYMPTOMS[i].id)) n++;
    return n;
  }

  /* ── 글자 도구 ── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function quote(text) { return '“' + esc(text) + '”'; }
  /* 검색 정규화: 소문자, 띄어쓰기·문장부호 제거 (한국어 부분 일치) */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[\s\u00a0\u200b]/g, '')
      .replace(PUNCT, '');
  }

  /* 검색용 문자열
   *   _hayMain — 증상 말·개념 이름: 제목, 회원 표현, 별칭, 개념 이름/태그, 연결 단원 이름
   *   _hayAll  — _hayMain + 설명 문장(원인 한 줄, 개념 코드, 단원 연결 이유, 개념 1줄 멘트)
   * 검색어가 모두 _hayMain 에 있으면 그 카드만 보여 주고(정확한 증상 일치 우선),
   * 없을 때만 _hayAll 일치 카드(연결된 설명에 걸린 카드)를 보여 준다. */
  function buildHay() {
    for (var i = 0; i < SYMPTOMS.length; i++) {
      var s = SYMPTOMS[i];
      var main = [s.title, s.titleSub, s.row, s.chip, s.conceptNote];
      main = main.concat(s.voices || []).concat(s.aliases || []);
      var all = main.concat([s.causeShort, s.line]);
      for (var j = 0; j < (s.concepts || []).length; j++) {
        var c = CONCEPT_BY_ID[s.concepts[j]];
        if (c) { main.push(c.en, c.ko, c.tag); all.push(c.en, c.ko, c.tag, c.code, c.line); }
      }
      for (var k = 0; k < (s.units || []).length; k++) {
        var u = UNIT_BY_ID[s.units[k].id];
        all.push(s.units[k].why);
        if (u) { main.push(u.en, u.ko, u.label); all.push(u.en, u.ko, u.label, u.num, u.ref); }
      }
      s._hayMain = norm(main.join(' '));
      s._hayAll = norm(all.join(' '));
    }
  }

  function queryTerms() {
    var raw = String(state.q == null ? '' : state.q).trim().toLowerCase();
    if (!raw) return [];
    var parts = raw.split(/\s+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var t = norm(parts[i]);
      if (t) out.push(t);
    }
    return out;
  }

  function allTerms(hay, terms) {
    for (var j = 0; j < terms.length; j++) {
      if (hay.indexOf(terms[j]) === -1) return false;
    }
    return true;
  }

  function filtered() {
    var lk = codeLookup(state.q);
    if (lk) return lk.main ? symsOfEntry(lk.main) : [];
    var terms = queryTerms();
    var pool = [];
    for (var i = 0; i < SYMPTOMS.length; i++) {
      var s = SYMPTOMS[i];
      if (state.starOnly && !isStar(s.id)) continue;
      if (state.chip && s.id !== state.chip) continue;
      pool.push(s);
    }
    if (!terms.length) return pool;
    var strong = [], weak = [];
    for (var j = 0; j < pool.length; j++) {
      var c = pool[j];
      if (allTerms(c._hayMain, terms)) strong.push(c);
      else if (allTerms(c._hayAll, terms)) weak.push(c);
    }
    return strong.length ? strong : weak;
  }

  /* ── 그림 ── */
  function starSvg(on) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3.7l2.55 5.2 5.75.85-4.15 4.05.98 5.72L12 16.8l-5.13 2.72.98-5.72L3.7 9.75l5.75-.85z" fill="' +
      (on ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>';
  }
  function chevSvg() {
    return '<svg class="chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  /* ── 빠른 코드 칩 (자주 찾는 TGM 코드 6개) ── */
  function codeChipsHtml() {
    var t = codeNorm(state.q);
    var h = '<span class="coderow-k">코드 번역</span>';
    for (var i = 0; i < QUICK.length; i++) {
      var c = QUICK[i];
      var on = t !== '' && t === codeNorm(c);
      h += '<button type="button" class="cchip' + (on ? ' on' : '') + '" data-act="code" data-code="' + esc(c) + '" aria-pressed="' + on + '">' + esc(c) + '</button>';
    }
    return h;
  }

  /* ── 코드 번역 카드 (검색어가 코드 모양일 때 맨 위에) ── */
  function codeCardHtml(lk) {
    if (!lk) return '';
    if (!lk.main) {
      var quickNames = [];
      for (var q = 0; q < QUICK.length; q++) quickNames.push(esc(QUICK[q]));
      return '<article class="cc cc-miss">' +
        '<p class="cc-miss-t">‘' + esc(String(state.q == null ? '' : state.q).trim()) + '’에 해당하는 TGM 코드가 아직 없어요</p>' +
        '<p class="cc-miss-d">아직 빈 페이지 정리 중이라 없는 코드예요 — CH 1~9 / 10-1~10-9는 순서대로 채우는 중이에요. 없는 번호일 수도 있어요.</p>' +
        '<p class="cc-miss-d">있는 코드 예: ' + quickNames.join(' · ') + '</p>' +
        '</article>';
    }
    var e = lk.main;
    var h = '<article class="cc">';
    h += '<div class="cc-top"><span class="cc-code">' + esc(e.c) + '</span><span class="cc-ch">' + esc(e.ch) + ' · ' + esc(e.pg) + '</span></div>';
    h += '<h2 class="cc-en">' + esc(e.en) + '</h2>';
    h += '<p class="cc-ko">' + esc(e.ko) + '</p>';
    h += '<p class="cc-mean"><span class="d-k">한 줄 뜻</span>' + esc(e.mean) + '</p>';
    h += '<blockquote class="cc-say"><span class="d-k">회원 1줄 멘트</span>' + quote(e.say) + '</blockquote>';

    var u = (e.unit && UNIT_BY_ID[e.unit]) ? UNIT_BY_ID[e.unit] : null;
    var syms = symsOfEntry(e);
    var links = '';
    if (u) links += '<button type="button" class="cc-jump cc-jump-unit" data-act="unit" data-id="' + esc(u.id) + '">단원 시트 · ' + esc(u.num + ' ' + u.label) + '</button>';
    var sn = Math.min(syms.length, CODE_SYM_CAP);
    for (var s = 0; s < sn; s++) {
      links += '<button type="button" class="cc-jump cc-jump-sym" data-act="gosym" data-id="' + esc(syms[s].id) + '">증상 카드 · ' + esc(syms[s].chip) + '</button>';
    }
    if (links) h += '<div class="cc-links">' + links + '</div>';
    if (syms.length > sn) h += '<p class="cc-note">연결된 증상 카드 ' + syms.length + '개 중 ' + sn + '개만 바로 가기 — 아래 카드 목록에 모두 있어요.</p>';
    if (!u && !syms.length) h += '<p class="cc-note">아직 단원 시트·증상 카드로 연결되지 않은 코드예요.</p>';

    if (lk.kids.length) {
      h += '<p class="cc-kids-h">' + (lk.exact ? '이 코드 아래 변형 ' + lk.kids.length + '개' : '비슷한 코드 ' + lk.kids.length + '개 — 더 정확히 입력하면 좁혀져요') + '</p><div class="cc-kids">';
      var kn = Math.min(lk.kids.length, CODE_KID_CAP);
      for (var k = 0; k < kn; k++) {
        var kid = lk.kids[k];
        h += '<button type="button" class="cc-kid" data-act="code" data-code="' + esc(kid.c) + '"><span class="cc-kid-c">' + esc(kid.c) + '</span><span class="cc-kid-n">' + esc(kid.ko) + '</span></button>';
      }
      h += '</div>';
      if (lk.kids.length > kn) h += '<p class="cc-note">… 외 ' + (lk.kids.length - kn) + '개 — 코드를 더 정확히 입력해 보세요.</p>';
    }
    h += '</article>';
    return h;
  }

  function renderCode() {
    var el = document.getElementById('codeCard');
    if (!el) return;
    var lk = codeLookup(state.q);
    if (!lk) { el.innerHTML = ''; el.hidden = true; return; }
    el.innerHTML = codeCardHtml(lk);
    el.hidden = false;
  }

  /* ── 빠른 칩 ── */
  function chipsHtml() {
    var n = countStar();
    var h = '';
    h += '<button type="button" class="chip' + (state.chip === '' ? ' on' : '') + '" data-act="chip" data-id="" aria-pressed="' + (state.chip === '') + '">전체</button>';
    h += '<button type="button" class="chip chip-star' + (state.starOnly ? ' on' : '') + '" data-act="staronly" aria-pressed="' + state.starOnly + '"><span class="chip-st" aria-hidden="true">★</span>만 보기' +
      (n ? ' <span class="chip-n">' + n + '</span>' : '') + '</button>';
    for (var i = 0; i < SYMPTOMS.length; i++) {
      var s = SYMPTOMS[i];
      h += '<button type="button" class="chip' + (state.chip === s.id ? ' on' : '') + '" data-act="chip" data-id="' + esc(s.id) + '" aria-pressed="' + (state.chip === s.id) + '">' + esc(s.chip) + '</button>';
    }
    return h;
  }

  /* ── 카드 ── */
  function causeBlock(c) {
    var h = '<li class="cause">';
    h += '<div class="cause-head"><span class="cause-en">' + esc(c.en) + '</span><span class="cause-ko">' + esc(c.ko) + '</span></div>';
    h += '<p class="cause-mean">' + esc(c.meaning) + '</p>';
    h += '<p class="cause-say"><span class="d-k">개념 1줄 멘트</span>' + quote(c.line) + '</p>';
    if (c.shorts) h += '<p class="cause-shorts">연관 쇼츠 · ' + esc(c.shorts) + '</p>';
    h += '</li>';
    return h;
  }

  function tgmList(cs) {
    var h = '<ul class="tgm-list">';
    for (var i = 0; i < cs.length; i++) {
      h += '<li class="tgm-item"><span class="tgm-en">' + esc(cs[i].en) + '</span><span class="tgm-code">' + esc(cs[i].code) + '</span></li>';
    }
    h += '</ul>';
    return h;
  }

  /* ── 현장 3단계: ① 물어보기(회원 말) → ② 한마디(1줄 멘트) → ③ 확인 포인트(원인 한 줄·개념 태그) — 모두 기존 원문 필드만 사용 ── */
  function flowBlock(s) {
    var vs = [];
    for (var v = 0; v < s.voices.length; v++) vs.push(quote(s.voices[v]));
    var tags = '';
    for (var i = 0; i < s.concepts.length; i++) {
      var c = CONCEPT_BY_ID[s.concepts[i]];
      if (c) tags += '<span class="tag tag-c">' + esc(c.tag) + '</span>';
    }
    return '<section class="d-block flow-block" aria-label="현장 3단계">' +
      '<h3 class="d-h">현장 3단계 <span class="d-count">물어보기 → 한마디 → 확인</span></h3>' +
      '<ol class="flow">' +
        '<li class="flow-li"><span class="flow-n" aria-hidden="true">1</span><div class="flow-b">' +
          '<b class="flow-t">물어보기</b><p class="flow-p">' + vs.join(' ') + '</p></div></li>' +
        '<li class="flow-li"><span class="flow-n" aria-hidden="true">2</span><div class="flow-b">' +
          '<b class="flow-t">한마디</b><p class="flow-p flow-say">' + quote(s.line) + '</p></div></li>' +
        '<li class="flow-li"><span class="flow-n" aria-hidden="true">3</span><div class="flow-b">' +
          '<b class="flow-t">확인 포인트</b><p class="flow-p">' + esc(s.causeShort) + '</p>' +
          '<p class="flow-tags">' + tags + '</p></div></li>' +
      '</ol></section>';
  }

  /* ── 근거: TGM 7판 PDF 쪽 이미지로 확인한 코드·쪽수(원문 확인) / 적용·추론 구분 ── */
  function refsBlock(s) {
    if (!s.refs || !s.refs.length) return '';
    var okN = 0, apN = 0;
    for (var i = 0; i < s.refs.length; i++) { if (s.refs[i].basis === 'confirmed') okN++; else apN++; }
    var h = '<section class="d-block"><h3 class="d-h">근거 <span class="d-count">TGM 7판 PDF · 원문 확인 ' + okN + ' · 적용·추론 ' + apN + '</span></h3><ul class="refs">';
    for (var j = 0; j < s.refs.length; j++) {
      var r = s.refs[j];
      var ok = r.basis === 'confirmed';
      h += '<li class="ref"><span class="ref-b ' + (ok ? 'ref-ok' : 'ref-ap') + '">' + (ok ? '원문 확인' : '적용·추론') + '</span>' +
        '<span class="ref-bd">' + ((ok && r.code) ? '<b class="ref-code">' + esc(r.code) + '</b> ' : '') +
        (r.pages ? '<span class="ref-pages">' + esc(r.pages) + '</span> ' : '') +
        '<span class="ref-what">' + esc(r.what) + '</span></span></li>';
    }
    h += '</ul></section>';
    return h;
  }

  function symsOfConcept(cid) {
    var out = [];
    for (var i = 0; i < SYMPTOMS.length; i++) {
      var cs = SYMPTOMS[i].concepts || [];
      for (var j = 0; j < cs.length; j++) {
        if (cs[j] === cid) { out.push(SYMPTOMS[i]); break; }
      }
    }
    return out;
  }

  function detailHtml(s) {
    var cs = [];
    for (var i = 0; i < s.concepts.length; i++) {
      var c = CONCEPT_BY_ID[s.concepts[i]];
      if (c) cs.push(c);
    }
    var h = '<div class="detail" id="detail-' + esc(s.id) + '">';

    if (s.draft) {
      h += '<p class="draft-warn"><span class="tag tag-draft">AI 초안</span>' +
        '<span class="draft-warn-t">TGM 원리로 AI가 정리한 초안이에요 — 레슨프로 검토 전</span></p>';
    }

    h += flowBlock(s);

    h += '<section class="d-block"><h3 class="d-h">증상</h3>';
    h += '<p class="d-row">' + esc(s.row) + '</p>';
    var vs = [];
    for (var v = 0; v < s.voices.length; v++) vs.push(quote(s.voices[v]));
    h += '<p class="d-voices"><span class="d-k">회원 말</span>' + vs.join(' ') + '</p>';
    h += '</section>';

    h += '<section class="d-block"><h3 class="d-h">원인 후보 <span class="d-count">먼저 꺼낼 개념 ' + cs.length + '개</span></h3>';
    h += '<ul class="causes">';
    for (var j = 0; j < cs.length; j++) h += causeBlock(cs[j]);
    h += '</ul></section>';

    h += '<section class="d-block"><h3 class="d-h">TGM 시각 <span class="d-count">원문 용어 · 코드</span></h3>' + tgmList(cs) + '</section>';

    h += '<section class="d-block"><h3 class="d-h">회원 1줄 레슨 멘트 <span class="d-count">현장에서 그대로 읽기</span></h3>';
    h += '<blockquote class="say">' + quote(s.line) + '</blockquote></section>';

    h += refsBlock(s);

    var links = [];
    for (var k = 0; k < s.units.length; k++) {
      var u = UNIT_BY_ID[s.units[k].id];
      if (u) links.push({ u: u, why: s.units[k].why });
    }
    h += '<section class="d-block"><h3 class="d-h">관련 단원 <span class="d-count">' + links.length + '개</span></h3><div class="ulinks">';
    for (var m = 0; m < links.length; m++) {
      var it = links[m];
      h += '<button type="button" class="ulink" data-act="unit" data-id="' + esc(it.u.id) + '">' +
        '<span class="ulink-n" aria-hidden="true">' + esc(it.u.num) + '</span>' +
        '<span class="ulink-b"><span class="ulink-t">' + esc(it.u.en) + ' <span class="ulink-ko">' + esc(it.u.ko) + '</span></span>' +
        '<span class="ulink-why">' + esc(it.why) + '</span></span>' +
        '<span class="ulink-go" aria-hidden="true">›</span>' +
        '</button>';
    }
    h += '</div></section>';
    h += '</div>';
    return h;
  }

  function cardHtml(s) {
    var open = !!state.open[s.id];
    var star = isStar(s.id);
    var h = '<li class="sym' + (open ? ' is-open' : '') + '" id="sym-' + esc(s.id) + '">';
    h += '<article class="card">';
    h += '<div class="sym-top">';
    h += '<div class="sym-head"><h2 class="sym-title">' + esc(s.title) + '</h2>';
    if (s.titleSub) h += '<p class="sym-sub">' + esc(s.titleSub) + '</p>';
    if (s.draft) h += '<span class="tag tag-draft">AI 초안</span>';
    h += '</div>';
    h += '<button type="button" class="star' + (star ? ' on' : '') + '" data-act="star" data-id="' + esc(s.id) + '" aria-pressed="' + star + '" aria-label="' + esc(s.title) + ' 자주 쓰는 카드' + (star ? '에서 빼기' : '에 담기') + '">' + starSvg(star) + '</button>';
    h += '</div>';

    h += '<button type="button" class="card-main" data-act="toggle" data-id="' + esc(s.id) + '" aria-expanded="' + open + '" aria-controls="detail-' + esc(s.id) + '">';
    h += '<span class="c-cause">' + esc(s.causeShort) + '</span>';
    h += '<span class="c-tags">';
    for (var i = 0; i < s.concepts.length; i++) {
      var c = CONCEPT_BY_ID[s.concepts[i]];
      if (c) h += '<span class="tag tag-c">' + esc(c.tag) + '</span>';
    }
    for (var k = 0; k < s.units.length; k++) {
      var u = UNIT_BY_ID[s.units[k].id];
      if (u) h += '<span class="tag tag-u">' + esc(u.num + ' ' + u.label) + '</span>';
    }
    h += '</span>';
    h += '<span class="c-more">' + (open ? '접기' : '자세히') + ' ' + chevSvg() + '</span>';
    h += '</button>';

    if (open) h += detailHtml(s);
    h += '</article></li>';
    return h;
  }

  function emptyHtml() {
    if (state.starOnly && countStar() === 0) {
      return '<p class="empty-t">아직 ★한 카드가 없어요.</p>' +
        '<p class="empty-d">카드 오른쪽 ★를 누르면 여기에 모여요.</p>' +
        '<button type="button" class="empty-btn" data-act="reset">전체 카드 보기</button>';
    }
    var q = String(state.q == null ? '' : state.q).trim();
    var t = q ? '‘' + esc(q) + '’에 맞는 증상 카드가 없어요.' : '조건에 맞는 카드가 없어요.';
    var names = [];
    for (var i = 0; i < SYMPTOMS.length; i++) names.push(esc(SYMPTOMS[i].chip));
    return '<p class="empty-t">' + t + '</p>' +
      '<p class="empty-d">레슨 노트 증상 표에 있는 말 — ' + names.join(' · ') + '</p>' +
      '<button type="button" class="empty-btn" data-act="reset">검색·필터 지우기</button>';
  }

  /* ── TGM 개념 표 (토글 3 메인 표 9개 — 기본 접힘) ── */
  function glossHtml() {
    var open = !!state.gloss;
    var h = '<button type="button" class="g-head" data-act="gloss" aria-expanded="' + open + '">' +
      '<span class="g-ht"><span class="g-title">TGM 개념 표</span><span class="g-count">' + CONCEPTS.length + '개 · 회원 설명 멘트</span></span>' +
      chevSvg() + '</button>';
    if (!open) return h;
    h += '<ul class="g-list">';
    for (var i = 0; i < CONCEPTS.length; i++) {
      var c = CONCEPTS[i];
      h += '<li class="g-term">' +
        '<div class="g-t"><span class="g-en">' + esc(c.en) + '</span><span class="g-ko">' + esc(c.ko) + '</span></div>' +
        '<p class="g-code">' + esc(c.code) + '</p>' +
        '<p class="g-mean">' + esc(c.meaning) + '</p>' +
        '<p class="g-say"><span class="d-k">1줄 멘트</span>' + quote(c.line) + '</p>' +
        (c.shorts ? '<p class="cause-shorts">연관 쇼츠 · ' + esc(c.shorts) + '</p>' : '');
      var rel = symsOfConcept(c.id);
      var hasUnit = c.unit && UNIT_BY_ID[c.unit];
      if (rel.length || hasUnit) {
        h += '<div class="g-links">';
        if (hasUnit) h += '<button type="button" class="g-unit" data-act="unit" data-id="' + esc(c.unit) + '">단원 시트 · ' + esc(UNIT_BY_ID[c.unit].num + ' ' + UNIT_BY_ID[c.unit].label) + '</button>';
        for (var r = 0; r < rel.length; r++) h += '<button type="button" class="g-sym" data-act="gosym" data-id="' + esc(rel[r].id) + '">' + esc(rel[r].chip) + '</button>';
        h += '</div>';
      }
      h += '</li>';
    }
    h += '</ul>';
    return h;
  }

  function renderGloss() {
    var el = document.getElementById('gloss');
    if (el) el.innerHTML = glossHtml();
  }

  /* ── 단원 시트 ── */
  function sheetHtml(u) {
    var idx = UNIT_INDEX[u.id];
    var prev = UNITS[(idx + UNITS.length - 1) % UNITS.length];
    var next = UNITS[(idx + 1) % UNITS.length];
    var h = '<div class="sheet-back" data-act="closeunit" aria-hidden="true"></div>';
    h += '<section class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">';
    h += '<div class="sheet-top"><span class="sheet-num">TGM 단원 ' + esc(u.num) + '</span>' +
      '<button type="button" class="sheet-x" data-act="closeunit" aria-label="닫기">✕</button></div>';
    h += '<div class="sheet-idx" role="group" aria-label="TGM ' + UNITS.length + '단원 바로 가기">';
    for (var n = 0; n < UNITS.length; n++) {
      var un = UNITS[n];
      h += '<button type="button" class="sidx' + (un.id === u.id ? ' on' : '') + '" data-act="unit" data-id="' + esc(un.id) + '" aria-label="' + esc(un.num + ' ' + un.en) + '" aria-pressed="' + (un.id === u.id) + '">' + esc(un.num) + '</button>';
    }
    h += '</div>';
    h += '<h2 class="sheet-title" id="sheetTitle">' + esc(u.en) + '</h2>';
    h += '<p class="sheet-ko">' + esc(u.ko) + '</p>';
    h += '<p class="sheet-ref">' + esc(u.ref) + '</p>';
    h += '<p class="sheet-sum">' + esc(u.summary) + '</p>';

    h += '<h3 class="d-h">핵심</h3><ul class="ukeys">';
    for (var i = 0; i < u.keys.length; i++) {
      var k = u.keys[i];
      h += '<li class="ukey"><span class="ukey-n">' + esc(k.n) + '</span><span class="ukey-b">' +
        '<b class="ukey-t">' + esc(k.t) + '</b><span class="ukey-d">' + esc(k.d) + '</span></span></li>';
    }
    h += '</ul>';
    if (u.formula) h += '<p class="sheet-formula">' + esc(u.formula) + '</p>';
    if (u.extra) h += '<p class="sheet-extra">' + esc(u.extra) + '</p>';
    if (u.line) h += '<h3 class="d-h">회원 1줄 멘트</h3><blockquote class="say">' + quote(u.line) + '</blockquote>';

    var rel = [];
    for (var s = 0; s < SYMPTOMS.length; s++) {
      for (var t = 0; t < SYMPTOMS[s].units.length; t++) {
        if (SYMPTOMS[s].units[t].id === u.id) { rel.push(SYMPTOMS[s]); break; }
      }
    }
    if (rel.length) {
      h += '<h3 class="d-h">이 단원이 연결된 증상</h3><div class="sheet-syms">';
      for (var r = 0; r < rel.length; r++) {
        h += '<button type="button" class="sym-link" data-act="gosym" data-id="' + esc(rel[r].id) + '">' + esc(rel[r].title) + '</button>';
      }
      h += '</div>';
    }

    h += '<nav class="sheet-nav" aria-label="다른 단원">' +
      '<button type="button" class="snap" data-act="unitstep" data-dir="-1"><span class="snap-k">‹ 이전</span>' + esc(prev.num + ' ' + prev.en) + '</button>' +
      '<button type="button" class="snap snap-next" data-act="unitstep" data-dir="1"><span class="snap-k">다음 ›</span>' + esc(next.num + ' ' + next.en) + '</button>' +
      '</nav>';
    h += '</section>';
    return h;
  }

  function openUnit(id) {
    if (!UNIT_BY_ID[id]) return;
    state.unit = id;
    var wrap = document.getElementById('sheetWrap');
    if (wrap) {
      wrap.innerHTML = sheetHtml(UNIT_BY_ID[id]);
      wrap.hidden = false;
    }
    try { document.documentElement.setAttribute('data-sheet', '1'); } catch (e) {}
    var sh = document.getElementById('sheet');
    if (sh) sh.scrollTop = 0;
  }

  function closeUnit() {
    state.unit = null;
    var wrap = document.getElementById('sheetWrap');
    if (wrap) { wrap.hidden = true; wrap.innerHTML = ''; }
    try { document.documentElement.setAttribute('data-sheet', '0'); } catch (e) {}
  }

  function stepUnit(dir) {
    if (!state.unit) return;
    var i = UNIT_INDEX[state.unit];
    if (typeof i !== 'number') return;
    openUnit(UNITS[(i + dir + UNITS.length) % UNITS.length].id);
  }

  function gotoSymptom(id) {
    if (!SYM_BY_ID[id]) return;
    closeUnit();
    state.q = ''; state.chip = ''; state.starOnly = false;
    state.open[id] = true;
    var q = document.getElementById('q');
    if (q) q.value = '';
    var qc = document.getElementById('qClear');
    if (qc) qc.hidden = true;
    render();
    var el = document.getElementById('sym-' + id);
    if (el && el.scrollIntoView) {
      try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      catch (e) { el.scrollIntoView(); }
    }
  }

  /* ── 레슨 모드 ── */
  function applyLesson() {
    try { document.documentElement.setAttribute('data-lesson', state.lesson ? '1' : '0'); } catch (e) {}
    var b = document.getElementById('lessonBtn');
    if (b) b.setAttribute('aria-pressed', state.lesson ? 'true' : 'false');
  }
  function toggleLesson() {
    state.lesson = !state.lesson;
    if (state.lesson) lsSet(KEY_LESSON, '1'); else lsDel(KEY_LESSON);
    applyLesson();
  }

  /* ── 그리기 ── */
  function renderList() {
    var el = document.getElementById('cards');
    if (!el) return;
    var list = filtered();
    if (!list.length) {
      if (codeLookup(state.q)) { el.innerHTML = ''; return; }
      el.innerHTML = '<li class="empty">' + emptyHtml() + '</li>'; return;
    }
    var h = '';
    for (var i = 0; i < list.length; i++) h += cardHtml(list[i]);
    el.innerHTML = h;
  }

  function updateResult() {
    var el = document.getElementById('result');
    if (!el) return;
    var lk = codeLookup(state.q);
    if (lk) {
      var ch = '';
      if (lk.main) {
        ch = '코드 번역 <b>' + esc(lk.main.c) + '</b> · ' + esc(lk.main.en) + ' · 연결된 증상 카드 <b>' + filtered().length + '개</b>';
      } else {
        ch = '코드 ‘' + esc(String(state.q == null ? '' : state.q).trim()) + '’ — 번역 결과 없음';
      }
      ch += ' <button type="button" class="r-reset" data-act="reset">초기화</button>';
      el.innerHTML = ch;
      return;
    }
    var list = filtered();
    var bits = [];
    var q = String(state.q == null ? '' : state.q).trim();
    if (q) bits.push('검색 ‘' + esc(q) + '’');
    if (state.chip && SYM_BY_ID[state.chip]) bits.push(esc(SYM_BY_ID[state.chip].chip));
    if (state.starOnly) bits.push('★만 보기');
    var h = '증상 카드 ' + SYMPTOMS.length + '개 중 <b>' + list.length + '개</b>';
    if (bits.length) h += ' · ' + bits.join(' · ') + ' <button type="button" class="r-reset" data-act="reset">초기화</button>';
    var openCount = 0;
    for (var k in state.open) if (Object.prototype.hasOwnProperty.call(state.open, k) && state.open[k]) openCount++;
    if (openCount) h += ' <button type="button" class="r-reset r-collapse" data-act="collapse">펼친 카드 ' + openCount + '개 접기</button>';
    el.innerHTML = h;
  }

  function render() {
    var chips = document.getElementById('chips');
    if (chips) chips.innerHTML = chipsHtml();
    var crow = document.getElementById('coderow');
    if (crow) crow.innerHTML = codeChipsHtml();
    renderCode();
    renderList();
    updateResult();
    renderGloss();
  }

  /* ── 입력·조작 ── */
  function clearQuery() {
    state.q = '';
    var q = document.getElementById('q');
    if (q) { q.value = ''; if (q.focus) q.focus(); }
    var qc = document.getElementById('qClear');
    if (qc) qc.hidden = true;
    render();
  }

  /* 코드 칩·변형 버튼을 누르면 검색어를 그 코드로 채우고 번역 카드를 보여 준다 */
  function setQuery(v) {
    state.q = v == null ? '' : String(v);
    state.chip = '';
    var q = document.getElementById('q');
    if (q) q.value = state.q;
    var qc = document.getElementById('qClear');
    if (qc) qc.hidden = !state.q;
    render();
    var cc = document.getElementById('codeCard');
    if (cc && cc.scrollIntoView) {
      try { cc.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      catch (e2) { cc.scrollIntoView(); }
    }
  }

  function resetFilters() {
    state.q = ''; state.chip = ''; state.starOnly = false;
    var q = document.getElementById('q');
    if (q) q.value = '';
    var qc = document.getElementById('qClear');
    if (qc) qc.hidden = true;
    render();
  }

  function onClick(e) {
    var t = e && e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'chip') {
      var id = t.getAttribute('data-id') || '';
      state.chip = (state.chip === id) ? '' : id;
      render();
    } else if (act === 'staronly') {
      state.starOnly = !state.starOnly;
      render();
    } else if (act === 'star') {
      toggleStar(t.getAttribute('data-id'));
      render();
    } else if (act === 'toggle') {
      var sid = t.getAttribute('data-id');
      if (!SYM_BY_ID[sid]) return;
      state.open[sid] = !state.open[sid];
      renderList();
      updateResult();
    } else if (act === 'collapse') {
      state.open = {};
      renderList();
      updateResult();
    } else if (act === 'unit') {
      openUnit(t.getAttribute('data-id'));
    } else if (act === 'closeunit') {
      closeUnit();
    } else if (act === 'unitstep') {
      var dir = parseInt(t.getAttribute('data-dir'), 10);
      stepUnit(dir === -1 ? -1 : 1);
    } else if (act === 'gosym') {
      gotoSymptom(t.getAttribute('data-id'));
    } else if (act === 'clearq') {
      clearQuery();
    } else if (act === 'code') {
      setQuery(t.getAttribute('data-code') || '');
    } else if (act === 'reset') {
      resetFilters();
    } else if (act === 'lesson') {
      toggleLesson();
    } else if (act === 'gloss') {
      state.gloss = !state.gloss;
      renderGloss();
    }
  }

  function onInput(e) {
    var t = e && e.target;
    if (!t || t.id !== 'q') return;
    state.q = t.value || '';
    var qc = document.getElementById('qClear');
    if (qc) qc.hidden = !state.q;
    if (isCodeLike(state.q)) { state.chip = ''; state.starOnly = false; }
    render();
  }

  function onKey(e) {
    if (!e) return;
    var key = e.key;
    if ((key === 'Escape' || key === 'Esc') && state.unit) closeUnit();
  }

  function init() {
    state.lesson = lsGet(KEY_LESSON) === '1';
    applyLesson();
    buildHay();
    var st = document.getElementById('stat');
    if (st) st.textContent = '증상 카드 ' + SYMPTOMS.length + '개 · TGM 단원 ' + UNITS.length + '개 연결 · 개념 ' + CONCEPTS.length + '개';
    render();
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKey);
    window.__lessonState = state;
    window.__lessonRender = render;
    window.__lessonOpenUnit = openUnit;
    window.__lessonCodeLookup = codeLookup;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
