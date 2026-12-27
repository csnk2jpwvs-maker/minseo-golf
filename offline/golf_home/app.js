/* 「오늘의 골프」 통합 홈 — app.js
   탭 3개: 오늘(3분 핵심 카드 + 바로 열기 4개 + 1분 퀴즈) · 레슨(3초 카드 10개) · 복습(핵심 30장)
   2층 상세(원문 용어·공식 코드·세부 조건)는 모든 카드에 같은 토글로 붙는다. */
(function () {
  'use strict';

  var DATA = window.GOLF_HOME;
  if (!DATA) return;
  var CARDS = DATA.cards || [];
  var SYMS = DATA.symptoms || [];
  var CATS = DATA.cats || [];
  var TOTAL = CARDS.length;
  var CAT_NAME = {};
  var CAT_COUNT = {};
  CATS.forEach(function (c) {
    CAT_NAME[c.id] = c.name;
    CAT_COUNT[c.id] = CARDS.filter(function (x) { return x.cat === c.id; }).length;
  });

  /* ───────── 저장소 (값 하나에 키 하나) ───────── */
  var LS = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} },
    keys: function () {
      var out = [];
      try {
        for (var i = 0; i < window.localStorage.length; i++) {
          var k = window.localStorage.key(i);
          if (k !== null && k !== undefined) out.push(k);
        }
      } catch (e) {}
      return out;
    }
  };
  var SS = {
    get: function (k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} }
  };

  /* ───────── 날짜 ───────── */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function dayOfYear(d) {
    var start = new Date(d.getFullYear(), 0, 1);
    return Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - start) / 86400000) + 1;
  }
  var NOW = new Date();
  var TODAY = ymd(NOW);
  var WEEKDAY = ['일', '월', '화', '수', '목', '금', '토'];
  var DEFAULT_IDX = ((dayOfYear(NOW) - 1) % TOTAL + TOTAL) % TOTAL;

  /* ───────── 도우미 ───────── */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function letter(i) { return ['A', 'B', 'C', 'D'][i] || String(i + 1); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== null && text !== undefined) e.textContent = String(text);
    return e;
  }

  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    if (typeof setTimeout === 'function') {
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { t.hidden = true; }, 1600);
    }
  }

  function selectText(node) {
    try {
      if (!node || typeof window.getSelection !== 'function') return;
      var sel = window.getSelection();
      if (!sel) return;
      var range = document.createRange();
      range.selectNodeContents(node);
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) {}
  }

  /* 복사: 탭 안에서 바로 실행되는 textarea + execCommand 방식(iOS WKWebView에서 동작).
     그마저 막히면 할 말을 선택해 주고, 길게 눌러 복사하라고 안내한다. */
  function copyText(text, btn, textNode) {
    var done = function () {
      if (btn) {
        if (!btn.getAttribute('data-orig')) btn.setAttribute('data-orig', btn.textContent);
        btn.textContent = '복사됨 ✓';
        btn.classList.add('copied');
        if (typeof setTimeout === 'function') {
          setTimeout(function () {
            btn.textContent = btn.getAttribute('data-orig') || '복사';
            btn.classList.remove('copied');
          }, 1500);
        }
      }
      toast('복사했어요 ✓');
    };
    var manual = function () {
      selectText(textNode);
      if (btn) {
        if (!btn.getAttribute('data-orig')) btn.setAttribute('data-orig', btn.textContent);
        btn.textContent = '길게 눌러 복사';
        if (typeof setTimeout === 'function') {
          setTimeout(function () { btn.textContent = btn.getAttribute('data-orig') || '복사'; }, 2000);
        }
      }
      toast('길게 눌러서 복사해 주세요 — 글자를 선택했어요');
    };
    var ok = false;
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      try { ta.focus(); } catch (e) {}
      ta.select();
      try { if (ta.setSelectionRange) ta.setSelectionRange(0, text.length); } catch (e) {}
      ok = !!(document.execCommand && document.execCommand('copy'));
      document.body.removeChild(ta);
    } catch (e) { ok = false; }
    if (ok) done(); else manual();
  }

  /* ───────── 2층 상세: 원문 렌더 ───────── */
  function cardDetailHTML(c) {
    var d = c.detail || {};
    var h = '';
    h += '<p class="d-kicker">TGM 7판 원문 · ' + esc(d.kicker || '') + ' · ' + esc(d.pages || '') + '</p>';
    h += '<p class="d-title">' + esc(d.title || '') + '<span class="d-sub">' + esc(d.sub || '') + '</span></p>';
    h += '<div class="d-row"><span class="d-label">핵심 공식 · 코드</span><p class="d-text">' + esc(d.formula || '') + '</p></div>';
    h += '<div class="d-row"><span class="d-label">한 줄 핵심</span><p class="d-text">' + esc(d.core || '') + '</p></div>';
    h += '<div class="d-row"><span class="d-label">원문 요약</span><p class="d-text">' + esc(d.summary || '') + '</p></div>';
    h += '<div class="d-row"><span class="d-label">원문 용어 · 공식 코드 (' + (d.terms ? d.terms.length : 0) + ')</span><ul class="d-terms">';
    (d.terms || []).forEach(function (t) {
      h += '<li class="d-term"><b class="d-term-n">' + esc(t.n) + '<span class="d-term-c">' + esc(t.c || '') + '</span></b><span class="d-term-d">' + esc(t.d || '') + '</span></li>';
    });
    h += '</ul></div>';
    h += '<div class="d-row"><span class="d-label">회원 멘트 (원문)</span><p class="d-text">' + esc(d.member || '') + '</p></div>';
    if (d.quiz && d.quiz.q) {
      h += '<div class="d-row"><span class="d-label">원문 퀴즈</span><p class="d-text"><b>Q.</b> ' + esc(d.quiz.q) + '</p>';
      h += '<p class="d-text"><b>정답</b> ' + esc(d.quiz.a || '') + '</p>';
      if (d.quiz.e) h += '<p class="d-text"><b>해설</b> ' + esc(d.quiz.e) + '</p>';
      h += '</div>';
    }
    h += '<div class="d-row"><span class="d-label">출처</span><p class="d-text d-code">TGM 공부 카드 단원 ' + esc(d.num) + ' · ' + esc(d.slug) + ' · TGM 7판 한글 스터디 PDF ' + esc(d.pages || '') + '</p></div>';
    return h;
  }

  function symDetailHTML(s) {
    var d = s.detail || {};
    var h = '';
    h += '<p class="d-kicker">증상 원문 · ' + esc(d.row || s.title) + (d.draft ? ' · AI 초안(레슨프로 검토 전)' : '') + '</p>';
    if (d.voices && d.voices.length) {
      h += '<div class="d-row"><span class="d-label">회원이 말하는 표현</span><p class="d-text">' + esc(d.voices.join(' / ')) + '</p></div>';
    }
    h += '<div class="d-row"><span class="d-label">원인 (원문)</span><p class="d-text">' + esc(d.causeShort || '') + '</p></div>';
    h += '<div class="d-row"><span class="d-label">관련 개념 · 코드</span>';
    if (d.conceptNote) h += '<p class="d-text"><b>' + esc(d.conceptNote) + '</b></p>';
    (d.concepts || []).forEach(function (c) {
      h += '<p class="d-ref"><b>' + esc(c.en || c.tag || '') + '</b> ' + esc(c.ko || '') + ' <span class="d-code">' + esc(c.code || '') + '</span><br>' + esc(c.meaning || '') + '<br><span class="d-code">멘트: ' + esc(c.line || '') + '</span></p>';
    });
    h += '</div>';
    h += '<div class="d-row"><span class="d-label">연결된 TGM 단원 (' + (d.units ? d.units.length : 0) + ')</span>';
    (d.units || []).forEach(function (u) {
      h += '<p class="d-ref"><b>' + esc(u.ko || u.id) + '</b> <span class="d-code">' + esc(u.en || '') + ' · ' + esc(u.ref || '') + '</span><br>' + esc(u.why || '') + '</p>';
    });
    h += '</div>';
    if (d.refs && d.refs.length) {
      h += '<div class="d-row"><span class="d-label">근거 · 공식 코드 · PDF 페이지 (' + d.refs.length + ')</span>';
      d.refs.forEach(function (r) {
        h += '<p class="d-ref"><b>' + esc(r.code || '') + '</b> <span class="d-code">' + (r.basis === 'confirmed' ? '원문 확인' : '적용·추론') + (r.pages ? ' · ' + esc(r.pages) : '') + '</span><br>' + esc(r.what || '') + '</p>';
      });
      h += '</div>';
    }
    if (d.aliases && d.aliases.length) {
      h += '<div class="d-row"><span class="d-label">비슷한 검색 표현</span><p class="d-text d-code">' + esc(d.aliases.join(', ')) + '</p></div>';
    }
    if (d.draft) h += '<span class="d-badge">AI 초안 — 레슨프로 검토 전 (적용·추론 포함)</span>';
    return h;
  }

  function setDetailLabel(btn) {
    btn.appendChild(document.createTextNode('원문 용어 · 공식 코드 · 세부 조건 자세히 '));
    var c = el('span', 'caret', '▾');
    c.setAttribute('aria-hidden', 'true');
    btn.appendChild(c);
  }

  function resetDetail(btn, box) {
    btn.setAttribute('aria-expanded', 'false');
    box.hidden = true;
    box.innerHTML = '';
    box.setAttribute('data-filled', '0');
  }
  function toggleDetail(btn, box, htmlFn) {
    var open = btn.getAttribute('aria-expanded') === 'true';
    if (open) {
      btn.setAttribute('aria-expanded', 'false');
      box.hidden = true;
      return;
    }
    if (box.getAttribute('data-filled') !== '1') {
      box.innerHTML = htmlFn();
      box.setAttribute('data-filled', '1');
    }
    box.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
  }

  /* ───────── 탭 ───────── */
  var TABS = {
    today: { nav: 'navToday', panel: 'panelToday' },
    lesson: { nav: 'navLesson', panel: 'panelLesson' },
    review: { nav: 'navReview', panel: 'panelReview' }
  };
  var activeTab = 'today';
  function setTab(name, silent) {
    if (!TABS[name]) name = 'today';
    activeTab = name;
    Object.keys(TABS).forEach(function (k) {
      var nav = $(TABS[k].nav);
      var panel = $(TABS[k].panel);
      if (panel) panel.hidden = (k !== name);
      if (nav) {
        if (k === name) nav.setAttribute('aria-current', 'page');
        else nav.removeAttribute('aria-current');
      }
    });
    if (name === 'review') updateProgress();
    if (name === 'today') refreshQuizCount();
    if (!silent) SS.set('gh.tab', name);
    if (!silent) { try { window.scrollTo(0, 0); } catch (e) {} }
  }

  /* ───────── 오늘: 3분 핵심 카드 ───────── */
  var heroIdx = (function () {
    var saved = parseInt(SS.get('gh.pos.' + TODAY), 10);
    if (!isNaN(saved) && saved >= 0 && saved < TOTAL) return saved;
    return DEFAULT_IDX;
  })();

  function renderHero() {
    var c = CARDS[heroIdx];
    if (!c) return;
    $('heroCount').textContent = CAT_NAME[c.cat] + ' · ' + (heroIdx + 1) + ' / ' + TOTAL;
    $('heroTitle').textContent = c.title;
    var an = $('heroAnalogy');
    an.innerHTML = '';
    c.analogy.forEach(function (t) { an.appendChild(el('p', '', t)); });
    $('heroCheck').textContent = c.check;
    $('heroSay').textContent = c.say;
    var copyBtn = $('heroCopy');
    copyBtn.textContent = '복사';
    copyBtn.classList.remove('copied');
    copyBtn.removeAttribute('data-orig');
    resetDetail($('heroDetailBtn'), $('heroDetail'));
  }

  function nextHero() {
    heroIdx = (heroIdx + 1) % TOTAL;
    SS.set('gh.pos.' + TODAY, String(heroIdx));
    renderHero();
    try { $('heroCard').scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
  }

  /* ───────── 오늘: 1분 퀴즈 ───────── */
  var quizIdx = heroIdx;
  var quizLocked = false;

  function quizKey(cardId) { return 'gh.quiz.' + TODAY + '.' + cardId; }
  function todayQuizCount() {
    var prefix = 'gh.quiz.' + TODAY + '.';
    var n = 0;
    LS.keys().forEach(function (k) { if (k.indexOf(prefix) === 0) n++; });
    return n;
  }
  function refreshQuizCount() {
    var elc = $('quizCount');
    if (elc) elc.textContent = '오늘 ' + todayQuizCount() + '문제 풀었어요';
  }

  function renderQuiz() {
    var c = CARDS[quizIdx];
    if (!c) return;
    quizLocked = false;
    var q = c.quiz;
    $('quizQ').textContent = q.q;
    var opts = $('quizOpts');
    opts.innerHTML = '';
    q.opts.forEach(function (o, i) {
      var b = el('button', 'opt');
      b.type = 'button';
      b.setAttribute('data-i', String(i));
      b.appendChild(el('span', 'opt-idx', letter(i)));
      b.appendChild(el('span', 'opt-txt', o));
      b.addEventListener('click', function () { answerQuiz(i); });
      opts.appendChild(b);
    });
    $('quizResult').hidden = true;
    $('quizResult').classList.remove('bad');
    $('quizNext').hidden = true;
    refreshQuizCount();
    var prev = LS.get(quizKey(c.id));
    if (prev !== null) showQuizResult(prev === 'ok' ? q.ans : -1);
  }

  function markQuizOptions(picked) {
    var c = CARDS[quizIdx];
    var ans = c.quiz.ans;
    var btns = $('quizOpts').children;
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      b.classList.remove('right');
      b.classList.remove('wrong');
      b.classList.remove('dim');
      if (i === ans) b.classList.add('right');
      else if (i === picked && picked !== ans) b.classList.add('wrong');
      else b.classList.add('dim');
    }
  }

  function showQuizResult(picked) {
    var c = CARDS[quizIdx];
    var q = c.quiz;
    var right = picked === q.ans;
    quizLocked = true;
    markQuizOptions(right ? q.ans : picked);
    var res = $('quizResult');
    res.hidden = false;
    res.classList.toggle('bad', !right);
    $('quizVerdict').textContent = right ? '정답! ✓' : '아쉽지만 오답 — 정답은 ' + letter(q.ans) + '. ' + q.opts[q.ans];
    $('quizWhy').textContent = q.why;
    var d = c.detail || {};
    var exact = '원문: ' + (d.quiz && d.quiz.a ? d.quiz.a : '') + (d.kicker ? ' · ' + d.kicker : '') + (d.pages ? ' · TGM 7판 ' + d.pages : '');
    $('quizExact').textContent = exact;
    $('quizNext').hidden = false;
    refreshQuizCount();
  }

  function answerQuiz(i) {
    if (quizLocked) return;
    var c = CARDS[quizIdx];
    var right = i === c.quiz.ans;
    var key = quizKey(c.id);
    if (LS.get(key) === null) LS.set(key, right ? 'ok' : 'no');
    showQuizResult(i);
  }

  function nextQuiz() {
    quizIdx = (quizIdx + 1) % TOTAL;
    renderQuiz();
  }

  /* ───────── 레슨: 현장 3초 카드 ───────── */
  var currentSym = null;
  var lastChipBtn = null;

  function renderSymChips() {
    var wrap = $('symChips');
    wrap.innerHTML = '';
    SYMS.forEach(function (s) {
      var b = el('button', 'sym-chip', s.chip);
      b.type = 'button';
      b.setAttribute('data-id', s.id);
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { openSheet(s, b); });
      wrap.appendChild(b);
    });
  }

  function openSheet(s, chipBtn) {
    currentSym = s;
    lastChipBtn = chipBtn || null;
    if (lastChipBtn) lastChipBtn.setAttribute('aria-pressed', 'true');
    $('sheetTitle').textContent = s.title;
    $('sheetSub').textContent = s.titleSub || '';
    $('sheetSub').hidden = !s.titleSub;
    $('sWhy').textContent = s.why;
    $('sDrill').textContent = s.drill;
    $('sSay').textContent = s.say;
    var cp = $('sCopy');
    cp.textContent = '복사';
    cp.classList.remove('copied');
    cp.removeAttribute('data-orig');
    resetDetail($('sDetailBtn'), $('sDetail'));
    $('sheetBackdrop').hidden = false;
    try { $('sheet').scrollTop = 0; } catch (e) {}
    try { $('sheetClose').focus(); } catch (e) {}
  }

  function closeSheet() {
    if ($('sheetBackdrop').hidden) return;
    $('sheetBackdrop').hidden = true;
    if (lastChipBtn) lastChipBtn.setAttribute('aria-pressed', 'false');
    lastChipBtn = null;
    currentSym = null;
    try { $('symChips').focus(); } catch (e) {}
  }

  /* ───────── 복습: 핵심 개념 30장 ───────── */
  var catFilter = 'all';
  var revEls = {};

  function isDone(id) { return LS.get('gh.done.' + id) === '1'; }

  function updateProgress() {
    var n = 0;
    CARDS.forEach(function (c) { if (isDone(c.id)) n++; });
    var t = $('progText');
    if (t) t.textContent = TOTAL + '장 중 ' + n + '장 완료';
    var fill = $('progFill');
    if (fill) fill.style.width = (TOTAL ? Math.round(n * 100 / TOTAL) : 0) + '%';
    var bar = $('progBar');
    if (bar) bar.setAttribute('aria-valuenow', String(n));
  }

  function renderCatChips() {
    var wrap = $('catChips');
    wrap.innerHTML = '';
    var items = [{ id: 'all', name: '전체', n: TOTAL }].concat(CATS.map(function (c) {
      return { id: c.id, name: c.name, n: CAT_COUNT[c.id] || 0 };
    }));
    items.forEach(function (it) {
      var b = el('button', 'cat-chip');
      b.type = 'button';
      b.setAttribute('data-cat', it.id);
      b.setAttribute('aria-pressed', catFilter === it.id ? 'true' : 'false');
      if (it.id !== 'all') b.appendChild(el('span', 'dot ' + it.id));
      b.appendChild(el('span', '', it.name + ' ' + it.n));
      b.addEventListener('click', function () {
        catFilter = it.id;
        renderCatChips();
        renderReviewList();
      });
      wrap.appendChild(b);
    });
  }

  function buildReviewBody(ref) {
    var c = ref.card;
    var body = ref.body;

    var an = el('div', 'hero-analogy');
    c.analogy.forEach(function (t) { an.appendChild(el('p', '', t)); });
    body.appendChild(an);

    var chk = el('div', 'line check-line');
    chk.appendChild(el('span', 'line-mark', '✓'));
    var chkBody = el('div', 'line-body');
    chkBody.appendChild(el('span', 'line-label', '연습장 체크'));
    chkBody.appendChild(el('span', 'line-text', c.check));
    chk.appendChild(chkBody);
    body.appendChild(chk);

    var say = el('div', 'line say-line');
    var sayBody = el('div', 'line-body');
    sayBody.appendChild(el('span', 'line-label', '회원한테 할 말'));
    var sayEl = el('span', 'line-text say-text', c.say);
    sayBody.appendChild(sayEl);
    say.appendChild(sayBody);
    var copyBtn = el('button', 'copy-btn', '복사');
    copyBtn.type = 'button';
    copyBtn.setAttribute('aria-label', '회원한테 할 말 복사');
    copyBtn.addEventListener('click', function () { copyText(c.say, copyBtn, sayEl); });
    say.appendChild(copyBtn);
    body.appendChild(say);

    var dbtn = el('button', 'detail-toggle');
    dbtn.type = 'button';
    dbtn.setAttribute('aria-expanded', 'false');
    dbtn.setAttribute('aria-controls', 'revdetail-' + c.id);
    setDetailLabel(dbtn);
    body.appendChild(dbtn);

    var dbox = el('div', 'detail');
    dbox.id = 'revdetail-' + c.id;
    dbox.hidden = true;
    dbox.setAttribute('data-filled', '0');
    dbtn.addEventListener('click', function () {
      toggleDetail(dbtn, dbox, function () { return cardDetailHTML(c); });
    });
    body.appendChild(dbox);
    ref.detailBtn = dbtn;
    ref.detailBox = dbox;

    var doneBtn = el('button', 'done-btn', '이해했어요 ✓');
    doneBtn.type = 'button';
    doneBtn.setAttribute('aria-pressed', 'false');
    doneBtn.addEventListener('click', function () { toggleDone(c.id); });
    body.appendChild(doneBtn);
    ref.doneBtn = doneBtn;

    ref.copyBtn = copyBtn;
    updateRevState(ref);
  }

  function updateRevState(ref) {
    var done = isDone(ref.card.id);
    if (ref.state) {
      ref.state.textContent = done ? '✓ 완료' : '';
      ref.state.classList.toggle('done', done);
    }
    if (ref.doneBtn) {
      ref.doneBtn.classList.toggle('on', done);
      ref.doneBtn.setAttribute('aria-pressed', done ? 'true' : 'false');
      ref.doneBtn.textContent = done ? '✓ 이해했어요 · 누르면 취소' : '이해했어요 ✓';
    }
  }

  function toggleDone(id) {
    if (isDone(id)) LS.del('gh.done.' + id);
    else LS.set('gh.done.' + id, '1');
    var ref = revEls[id];
    if (ref) updateRevState(ref);
    updateProgress();
  }

  function toggleReview(id) {
    var ref = revEls[id];
    if (!ref) return;
    var open = ref.head.getAttribute('aria-expanded') === 'true';
    if (!ref.filled) {
      buildReviewBody(ref);
      ref.filled = true;
    }
    ref.head.setAttribute('aria-expanded', open ? 'false' : 'true');
    ref.body.hidden = open;
  }

  function renderReviewList() {
    var list = $('reviewList');
    list.innerHTML = '';
    revEls = {};
    var items = CARDS.filter(function (c) { return catFilter === 'all' || c.cat === catFilter; });
    if (!items.length) {
      list.appendChild(el('p', 'empty-note', '이 카테고리에는 아직 카드가 없어요.'));
      return;
    }
    items.forEach(function (c) {
      var card = el('div', 'rev-card');
      var bodyId = 'revbody-' + c.id;

      var head = el('button', 'rev-head');
      head.type = 'button';
      head.setAttribute('aria-expanded', 'false');
      head.setAttribute('aria-controls', bodyId);
      head.setAttribute('data-id', c.id);
      head.appendChild(el('span', 'dot ' + c.cat));
      head.appendChild(el('span', 'rev-title', c.title));
      var state = el('span', 'rev-state');
      head.appendChild(state);
      var caret = el('span', 'rev-caret', '▾');
      caret.setAttribute('aria-hidden', 'true');
      head.appendChild(caret);

      var body = el('div', 'rev-body');
      body.id = bodyId;
      body.hidden = true;

      card.appendChild(head);
      card.appendChild(body);
      list.appendChild(card);

      var ref = {
        card: c, head: head, state: state, body: body,
        doneBtn: null, detailBtn: null, detailBox: null, copyBtn: null, filled: false
      };
      revEls[c.id] = ref;
      updateRevState(ref);
      head.addEventListener('click', function () { toggleReview(c.id); });
    });
  }

  /* ───────── #용어 그림 (PP·PA #1~#4) 뷰어 ───────── */
  var HG_TABS = { guide: 'hgTabGuide', pp: 'hgTabPp', pa: 'hgTabPa' };
  var HG_VIEWS = {
    guide: {
      src: 'img/hash-guide.webp',
      alt: '#용어 그림 통합 카드 — PP #1~#4 프레슈어 포인트 · PA #1~#4 파워 어큐뮬레이터',
      cap: '통합 카드 — PP #1~#4 · PA #1~#4 (TGM 7판 원문 도해 + 직접 만든 카드)'
    },
    pp: {
      src: 'img/pp-orig.webp',
      alt: 'TGM 7판 p.445 원문 사진 — Pressure Point #1~#4 (검정 화살표 #1·#4, 흰색 화살표 #2·#3)',
      cap: 'PP 원문 사진 — p.445 · 10-11-0-1~4 · 검정 화살표 #1·#4 / 흰색 화살표 #2·#3'
    },
    pa: {
      src: 'img/pa-orig.webp',
      alt: 'TGM 7판 p.184~187 원문 사진 — Power Accumulator #1~#4 (6-B-1-0 ~ 6-B-4-0)',
      cap: 'PA 원문 사진 — p.184~187 · 6-B-1-0~6-B-4-0 · #1 근력 · #2 속도 · #3 전달 · #4 반지름'
    }
  };
  var HG_ZOOMS = { '1': 'hgZoom10', '1.5': 'hgZoom15', '2': 'hgZoom20' };
  var hgView = 'guide';
  var hgZoom = 1;

  function hgSetZoom(z) {
    hgZoom = (z === 1.5 || z === 2) ? z : 1;
    var stage = $('hgStage');
    if (stage) {
      stage.setAttribute('data-zoom', String(hgZoom));
      stage.scrollLeft = 0;
    }
    Object.keys(HG_ZOOMS).forEach(function (k) {
      var b = $(HG_ZOOMS[k]);
      if (b) b.setAttribute('aria-pressed', parseFloat(k) === hgZoom ? 'true' : 'false');
    });
  }

  function hgSetView(name) {
    var v = HG_VIEWS[name] ? name : 'guide';
    hgView = v;
    Object.keys(HG_TABS).forEach(function (k) {
      var b = $(HG_TABS[k]);
      if (b) b.setAttribute('aria-selected', k === v ? 'true' : 'false');
    });
    var info = HG_VIEWS[v];
    var img = $('hgImg');
    if (img) {
      img.alt = info.alt;
      img.src = info.src;
    }
    var cap = $('hgCap');
    if (cap) cap.textContent = info.cap;
    var err = $('hgErr');
    if (err) err.hidden = true;
    var stage = $('hgStage');
    if (stage) stage.scrollLeft = 0;
  }

  function openHashGuide() {
    var bd = $('hgBackdrop');
    if (!bd) return;
    bd.hidden = false;
    hgSetView('guide');
    hgSetZoom(1);
    try { $('hgScroll').scrollTop = 0; } catch (e) {}
    try { document.body.style.overflow = 'hidden'; } catch (e) {}
    try { $('hgClose').focus(); } catch (e) {}
  }

  function closeHashGuide() {
    var bd = $('hgBackdrop');
    if (!bd || bd.hidden) return;
    bd.hidden = true;
    try { document.body.style.overflow = ''; } catch (e) {}
    try { $('hashGuideBtn').focus(); } catch (e) {}
  }

  /* ───────── 🧩 스윙 조립기 (5단계 레시피) 뷰어 ─────────
     TGM 7판 원문 검증 사실 기반: CH 12 12-1/12-2 · CH 10 10-1/10-2/10-6/10-10 · CH 2 #07 p.100
     선택은 localStorage gh.asm.* 에 옵션마다 키를 나눠 저장한다(누를 때만). */
  var ASM_FIELDS = ['engine', 'grip', 'plane', 'release'];
  var ASM_DEFAULT = { engine: 'swinger', grip: 'neutral', plane: 'shoulder', release: 'auto' };
  var ASM_VALUES = {
    engine: ['swinger', 'hitter'],
    grip: ['neutral', 'strong', 'weak'],
    plane: ['shoulder', 'elbow'],
    release: ['auto', 'hold']
  };
  var ASM_PRESETS = {
    slice: { engine: 'swinger', grip: 'strong', plane: 'shoulder', release: 'auto' },
    swinger: { engine: 'swinger', grip: 'neutral', plane: 'shoulder', release: 'auto' },
    hitter: { engine: 'hitter', grip: 'strong', plane: 'elbow', release: 'hold' }
  };
  var ASM_PRESET_BTNS = [['slice', 'asmPresetSlice'], ['swinger', 'asmPresetSwinger'], ['hitter', 'asmPresetHitter']];
  var ASM_OPTS = [
    ['asmEngineSwinger', 'engine', 'swinger'], ['asmEngineHitter', 'engine', 'hitter'],
    ['asmGripNeutral', 'grip', 'neutral'], ['asmGripStrong', 'grip', 'strong'], ['asmGripWeak', 'grip', 'weak'],
    ['asmPlaneShoulder', 'plane', 'shoulder'], ['asmPlaneElbow', 'plane', 'elbow'],
    ['asmReleaseAuto', 'release', 'auto'], ['asmReleaseHold', 'release', 'hold']
  ];
  var ASM_SHORT = {
    engine: { swinger: '스윙어 · 12-2', hitter: '히터 · 12-1' },
    grip: { neutral: '뉴트럴 그립', strong: '스트롱 그립', weak: '위크 그립' },
    plane: { shoulder: '어깨 플레인', elbow: '팔꿈치 플레인' },
    release: { auto: '자동 풀림', hold: '유지·밀기' }
  };
  var asmState = { engine: 'swinger', grip: 'neutral', plane: 'shoulder', release: 'auto' };
  var asmRef = null; // 선수 카드에서 연 세팅 중 미확인·해석 주석이 있는 경우 { set, why }

  function asmLoadState() {
    var s = {};
    ASM_FIELDS.forEach(function (f) {
      var v = LS.get('gh.asm.' + f);
      s[f] = (v !== null && ASM_VALUES[f].indexOf(v) >= 0) ? v : ASM_DEFAULT[f];
    });
    return s;
  }
  function asmSaveState() {
    ASM_FIELDS.forEach(function (f) { LS.set('gh.asm.' + f, asmState[f]); });
  }
  function asmConflict(s) {
    return (s.engine === 'swinger' && s.release === 'hold') || (s.engine === 'hitter' && s.release === 'auto');
  }
  function asmPlaneWarn(s) {
    return (s.engine === 'swinger' && s.plane === 'elbow') || (s.engine === 'hitter' && s.plane === 'shoulder');
  }
  function asmSame(a, b) {
    return a.engine === b.engine && a.grip === b.grip && a.plane === b.plane && a.release === b.release;
  }
  function asmPresetOf(s) {
    for (var i = 0; i < ASM_PRESET_BTNS.length; i++) {
      if (asmSame(s, ASM_PRESETS[ASM_PRESET_BTNS[i][0]])) return ASM_PRESET_BTNS[i][0];
    }
    return null;
  }

  function asmVerdict(s) {
    if (asmConflict(s)) {
      if (s.engine === 'swinger') {
        return {
          ok: false,
          text: '❌ 호환 충돌! 두 절차는 호환되지 않습니다 (p.100 #07)',
          why: '스윙어는 릴리즈에서 원심력이 왼 손목을 언콕해 주는데, 유지·밀기는 히터의 오른팔 트러스트예요. 엔진을 그대로 두고 릴리즈를 자동 풀림으로 바꾸거나, 엔진을 히터로 바꾸세요.'
        };
      }
      return {
        ok: false,
        text: '❌ 호환 충돌! 두 절차는 호환되지 않습니다 (p.100 #07)',
        why: '히터는 오른팔 트러스트가 왼 손목 언콕을 만드는데, 자동 풀림은 스윙어의 원심력 릴리즈예요. 엔진을 그대로 두고 릴리즈를 유지·밀기로 바꾸거나, 엔진을 스윙어로 바꾸세요.'
      };
    }
    if (asmRef && asmSame(s, asmRef.set)) {
      return {
        ok: true,
        text: '📋 참고 세팅 (미확인·해석 포함) — 확정 궁합 판정 아님',
        why: asmRef.why
      };
    }
    if (s.engine === 'swinger') {
      return {
        ok: true,
        text: '✅ 궁합 완벽! 원심력으로 자연스럽게 풀리는 스윙',
        why: '스윙어(12-2 Drag Loading)는 어큐뮬레이터 #2·#3·#4와 원심력으로 왼 손목이 자연스럽게 풀려요. 릴리즈는 자동 풀림 그대로 두세요.'
      };
    }
    return {
      ok: true,
      text: '✅ 궁합 완벽! 오른팔 트러스트로 직선 딜리버리',
      why: '히터(12-1 Drive Loading)는 어큐뮬레이터 #1·#2·#3과 오른팔 트러스트로 클럽헤드를 밀어(PUSH) 붙여요. 릴리즈는 유지·밀기 그대로 두세요.'
    };
  }

  function asmNoteText(s) {
    var base = s.plane === 'shoulder'
      ? '긴 백스윙 턴(어깨 플레인) = 어프러치 아크(ARC of Approach)'
      : '짧은 백스윙 턴(팔꿈치 플레인) = 어프러치 앵글(ANGLE of Approach)';
    if (asmPlaneWarn(s)) {
      return '⚠ 주의 · ' + base + ' — 스윙어는 긴 턴·아크, 히터는 짧은 턴·앵글이 기본이에요 (p.96 #03)';
    }
    return base + ' · 기본 궁합 (p.96 #03)';
  }

  function asmSayText(s) {
    if (asmConflict(s)) {
      if (s.engine === 'swinger') {
        return '지금 조합은 스윙어(원심력)에 오른팔로 미는 유지·밀기가 붙어 두 절차가 충돌해요 — 손목 힘을 빼고 원심력에 맡겨 자동으로 풀리게 바꿔 주세요.';
      }
      return '지금 조합은 히터(오른팔 트러스트)에 자동 풀림이 붙어 두 절차가 충돌해요 — 임팩트까지 오른팔로 밀어 주는 유지·밀기로 바꿔 주세요.';
    }
    var gripTxt = {
      neutral: '뉴트럴 그립으로 잡고',
      strong: '스트롱 그립으로 페이스를 살짝 닫고',
      weak: '위크 그립으로 페이스가 덜 닫히게 잡고'
    }[s.grip];
    var planeTxt = s.plane === 'shoulder' ? '긴 어깨 턴(어깨 플레인·아크)' : '짧은 팔꿈치 플레인(앵글)';
    var body = s.engine === 'swinger'
      ? '몸통으로 공을 당겨(PULL) 휘두르고, 임팩트에선 손목 힘을 빼고 원심력에 맡겨 자동으로 풀리게 두세요.'
      : '오른팔로 공을 밀어(PUSH) 치고, 임팩트까지 오른팔을 펴며 클럽페이스를 유지·밀기로 가세요.';
    var line = gripTxt + ' ' + body + ' 백스윙은 ' + planeTxt + '.';
    if (asmPlaneWarn(s)) {
      line += s.engine === 'swinger' ? ' (원래 스윙어는 긴 어깨 턴·아크가 기본이에요)' : ' (원래 히터는 짧은 턴·앵글이 기본이에요)';
    }
    return line + ' 머리·척추 축은 고정!';
  }

  function asmDetailHTML(s) {
    function ref(on, inner) { return '<p class="d-ref' + (on ? ' asm-d-sel' : '') + '">' + inner + '</p>'; }
    var h = '';
    h += '<p class="d-kicker">TGM 7판 원문 · CH 12 p.546~565 · CH 10 p.383~444 · CH 2 #07 p.100 · CH 1 p.41~43</p>';
    h += '<p class="d-title">스윙 조립 5단계 — 원문 용어 · TGM 코드</p>';
    h += '<p class="d-sub">밝은 배경으로 강조한 줄이 지금 고른 조합에 해당하는 코드예요.</p>';

    h += '<div class="d-row"><span class="d-label">1단계 · 엔진 — CH 12 Stroke Patterns (12-0 GENERAL → 12-1 / 12-2)</span>';
    h += ref(s.engine === 'swinger', '<b>12-2 Swinging</b> <span class="d-code">Drag Loading Basic Pattern (Swinging) · 12-2-0 · p.559~565 · 기반 10-19-C Drag Loading</span><br>더 유연한(Flexible) 플레이어에 더 유용 · 당기는(PULL) 로프 핸들 · 어큐뮬레이터 #2·#3·#4 · PP #2·#3·#4 · Wrist Throw(10-20-E) · End(10-21-C) · Auto Snap(10-24-E)');
    h += ref(s.engine === 'hitter', '<b>12-1 Hitting</b> <span class="d-code">Drive Loading Basic Pattern (Hitting) · 12-1-0 · p.552~558 · 기반 10-19-A Drive Loading</span><br>강한(Stronger) 플레이어에게 가장 유용 · 오른팔 트러스트 · 어큐뮬레이터 #1·#2·#3 · PP #1·#3 · Right Arm Throw(10-20-B) · Top(10-21-A) · Non-Automatic Random Sweep(10-24-B)');
    h += '<p class="d-text d-code">숏 코스 7개 = 구성 요소 2·3·6·10·11·18·19 (12-1-0 · 12-2-0)</p></div>';

    h += '<div class="d-row"><span class="d-label">2단계 · 그립 + 손목 — 10-1 Basic Grips 5 · 10-2 Grip Types</span>';
    h += ref(s.grip === 'strong', '<b>스트롱 — 10-2-B Strong Single Action (V/V/A)</b> <span class="d-code">양손목 버티컬(V/V) · #3 = 클럽샤프트 뒤쪽(Aft) · Wristcock only</span><br>“스트롱 그립 = 플레인에 #1·#3 트러스트” · 슬라이스 방지: 페이스가 잘 안 열려요');
    h += ref(s.grip === 'weak', '<b>위크 — 10-2-A Weak Single Action (V/V/T)</b> <span class="d-code">양손목 버티컬 · 왼 엄지와 #3는 클럽샤프트 탑 · Wristcock only</span><br>훅 방지: 페이스가 덜 닫혀요');
    h += ref(s.grip === 'neutral', '<b>뉴트럴(균형)</b> <span class="d-code">레슨 현장의 일반 용어 — TGM 10-2 원문은 #3가 플레인에 있으면 Strong, 아니면 Weak로 분류</span><br>“#3가 플레인에 있으면 Strong, 아니면 Weak(Pull 마이너 베이직 스트로크)”');
    h += '<p class="d-text d-code">10-2 코드 = 왼 손목 · 오른 손목 · #3 프레슈어 포인트 위치 (예 V/V/A = Vertical/Vertical/Aft)</p>';
    h += '<p class="d-text">10-2-A V/V/T · 10-2-B V/V/A · 10-2-C V/R/T · 10-2-D T/V/A · 10-2-E V/T/U · 10-2-F T/T/U</p>';
    h += '<p class="d-text">10-1 그립 5타입: 10-1-A OVERLAPPING · 10-1-B BASEBALL · 10-1-C REVERSE OVERLAP · 10-1-D INTERLOCKING · 10-1-E CROSS HAND</p></div>';

    h += '<div class="d-row"><span class="d-label">3단계 · 플레인 기울기 — 10-6 The Basic Plane Angles</span>';
    h += ref(s.plane === 'shoulder', '<b>어깨 플레인 — 10-6-B TURNED SHOULDER · 10-6-C SQUARED SHOULDER · 10-6-D TURNING SHOULDER</b> <span class="d-code">어깨를 기준점으로 세우는 경사면</span><br>긴 백스윙 턴 = 어프러치 아크(ARC of Approach)');
    h += ref(s.plane === 'elbow', '<b>팔꿈치 플레인 — 10-6-A ELBOW</b> <span class="d-code">“오른 팔꿈치가 허리에 닿는 곳이 이 플레인 앵글이 사용되는 기준점” · 가장 플랫</span><br>백스핀 감소·매우 플랫한 어택 앵글 · 최대 #3 어큐뮬레이터(이른 릴리즈) 필요 · 짧은 백스윙 턴 = 어프러치 앵글(ANGLE of Approach)');
    h += '<p class="d-text d-code">“긴 백 스트로크 숄더 턴(스윙어)은 어프러치 아크(ARC of Approach)를 만들며 짧은 숄더 턴(히터)은 어프러치 앵글(ANGLE of Approach)을 만든다” — CH 2 #03 · p.96</p></div>';

    h += '<div class="d-row"><span class="d-label">4단계 · 릴리즈(임팩트 구간) — 10-10 Hinge Actions · p.100 #07</span>';
    h += ref(s.release === 'auto', '<b>자동 풀림 — 스윙어의 원심력 릴리즈</b> <span class="d-code">12-2 #03 DUAL HORIZONTAL · 10-10-D DUAL HORIZONTAL</span><br>“릴리즈 중에 원심력은 Swinger의 왼 손목을 언콕해 주고”');
    h += ref(s.release === 'hold', '<b>유지·밀기 — 히터의 오른팔 트러스트</b> <span class="d-code">12-1 #03 ANGLED HINGE · 10-10-C ANGLED (Closing and Layback)</span><br>“오른팔 트러스트는 Hitter의 왼 손목 언콕을 만든다”');
    h += '<p class="d-text">10-10-A HORIZONTAL(Closing only) · 10-10-B VERTICAL(laying back only) · 10-10-C ANGLED · 10-10-D DUAL HORIZONTAL · 10-10-E DUAL VERTICAL</p>';
    h += '<p class="d-text"><b>p.100 #07 FULL EXTENSION —</b> “릴리즈 중에 원심력은 Swinger의 왼 손목을 언콕해 주고 오른팔 트러스트는 Hitter의 왼 손목 언콕을 만든다. 하지만 두 절차는 호환되지 않는다.” <span class="d-code">CH 2 #07 · p.100</span></p></div>';

    h += '<div class="d-row"><span class="d-label">5단계 · 고정 3요소 (모든 조합 공통)</span>';
    h += '<p class="d-ref"><b>① 고정된 스윙 센터(머리·척추 축)</b> <span class="d-code">Stationary Head (THREE ESSENTIALS · p.63 #03) · CH 2 #02 · p.95</span><br>“진정한 스윙 센터는 바디 포지션과 관계없이, 고정된 머리(Stationary Head)와 발 사이에 있다” · Axis Tilt</p>';
    h += '<p class="d-ref"><b>② 임팩트 정렬</b> <span class="d-code">p.101 IMPACT ALIGNMENTS · THREE IMPERATIVES (p.63 #03 · p.4~12)</span><br>Flat Left Wrist(FLW) · Clubhead Lag Pressure Point(PP #3) · Straight Plane Line(SPL)</p>';
    h += '<p class="d-ref"><b>③ 클럽헤드 래그(손 앞섬)</b> <span class="d-code">Clubhead Lag · 클럽헤드 래그 프레슈어(PP #2·PP #3) · CH 1 #02 · p.42</span><br>“클럽헤드 래그(프레슈어 포인트)는 스윗 스팟 플레인만을 다루며 볼의 내부 후방 사분면에 있는 지점을 통해 항상 임팩트로 직접 구동된다” · Angular Inertia(12-1/12-2 #04)</p></div>';

    h += '<div class="d-row"><span class="d-label">PP/PA #1~#4 짝꿍 — 같은 번호끼리 문장이 돼요</span>';
    h += '<p class="d-ref"><b>PP #1 오른손 힐 ↔ PA #1 벤딩하는 오른팔</b> <span class="d-code">근력 · 오른팔이 미는 곳</span></p>';
    h += '<p class="d-ref"><b>PP #2 왼손 마지막 세 손가락 ↔ PA #2 왼 손목 콕킹</b> <span class="d-code">속도 · 왼손이 코킹을 느끼는 곳</span></p>';
    h += '<p class="d-ref"><b>PP #3 오른 검지 첫 관절 ↔ PA #3 왼 손목 회전</b> <span class="d-code">전달 · 페이스·헤드를 느끼는 곳</span></p>';
    h += '<p class="d-ref"><b>PP #4 왼팔-몸통 접촉면 ↔ PA #4 왼팔-왼어깨 앵글</b> <span class="d-code">반지름 · 몸통 회전이 닿는 곳</span></p>';
    h += '<p class="d-text d-code">지금 조합: 스윙어(12-2) = PP #2·#3·#4 ↔ PA #2·#3·#4 / 히터(12-1) = PP #1·#3 ↔ PA #1·#2·#3</p>';
    h += '<p class="d-text d-code">“파워 어큐뮬레이터와 마찬가지로 15가지 조합을 만들며 일반적으로 ‘같은 번호’의 프레슈어 포인트에 의해 각 파워 어큐뮬레이터가 작동한다.” — CH 1 #03, p.43</p></div>';
    return h;
  }

  function asmSync() {
    var s = asmState;
    ASM_OPTS.forEach(function (o) {
      var b = $(o[0]);
      if (b) b.setAttribute('aria-pressed', s[o[1]] === o[2] ? 'true' : 'false');
    });
    var pk = asmPresetOf(s);
    ASM_PRESET_BTNS.forEach(function (p) {
      var b = $(p[1]);
      if (b) b.setAttribute('aria-pressed', pk === p[0] ? 'true' : 'false');
    });
  }

  function refreshAsm() {
    var s = asmState;
    asmSync();
    var v = asmVerdict(s);
    var box = $('asmCompat');
    box.classList.toggle('ok', v.ok);
    box.classList.toggle('bad', !v.ok);
    $('asmVerdict').textContent = v.text;
    $('asmWhy').textContent = v.why;
    var fix = $('asmFix');
    if (v.ok) {
      fix.hidden = true;
      fix.textContent = '자동으로 맞추기';
      fix.removeAttribute('data-to');
    } else {
      fix.hidden = false;
      fix.textContent = '자동으로 맞추기 — ' + (s.engine === 'swinger' ? '자동 풀림으로' : '유지·밀기로');
      fix.setAttribute('data-to', s.engine === 'swinger' ? 'auto' : 'hold');
    }
    var note = $('asmNote');
    note.textContent = asmNoteText(s);
    note.classList.toggle('warn', asmPlaneWarn(s));
    $('asmSay').textContent = asmSayText(s);
    $('asmPicked').textContent = '선택: ' + ASM_SHORT.engine[s.engine] + ' · ' + ASM_SHORT.grip[s.grip] + ' · ' + ASM_SHORT.plane[s.plane] + ' · ' + ASM_SHORT.release[s.release];
    var btn = $('asmDetailBtn'), dbox = $('asmDetail');
    if (btn.getAttribute('aria-expanded') === 'true') {
      dbox.innerHTML = asmDetailHTML(s);
      dbox.setAttribute('data-filled', '1');
    } else {
      dbox.hidden = true;
      dbox.innerHTML = '';
      dbox.setAttribute('data-filled', '0');
    }
    var cp = $('asmCopy');
    cp.textContent = '복사';
    cp.classList.remove('copied');
    cp.removeAttribute('data-orig');
  }

  function asmSelect(step, value) {
    if (asmState[step] === value) return;
    asmRef = null;
    asmState[step] = value;
    asmSaveState();
    refreshAsm();
  }

  function asmApplyPreset(key) {
    var p = ASM_PRESETS[key];
    if (!p) return;
    asmRef = null;
    asmState = { engine: p.engine, grip: p.grip, plane: p.plane, release: p.release };
    asmSaveState();
    refreshAsm();
    toast('레시피를 세팅했어요');
  }

  function openAsm(guide, refSet, refWhy) {
    var bd = $('asmBackdrop');
    if (!bd) return;
    var g = (typeof guide === 'string') ? guide : '';
    asmRef = (g && refSet && /미확인|해석/.test(g)) ? { set: refSet, why: refWhy || '' } : null;
    asmState = asmLoadState();
    refreshAsm();
    $('asmDetailBtn').setAttribute('aria-expanded', 'false');
    $('asmDetail').hidden = true;
    $('asmDetail').innerHTML = '';
    $('asmDetail').setAttribute('data-filled', '0');
    var gn = $('asmGuideNote');
    if (gn) {
      if (g) { gn.textContent = g; gn.hidden = false; }
      else { gn.textContent = ''; gn.hidden = true; }
    }
    bd.hidden = false;
    try { $('asmScroll').scrollTop = 0; } catch (e) {}
    try { document.body.style.overflow = 'hidden'; } catch (e) {}
    try { $('asmClose').focus(); } catch (e) {}
  }

  function closeAsm() {
    var bd = $('asmBackdrop');
    if (!bd || bd.hidden) return;
    bd.hidden = true;
    try { document.body.style.overflow = ''; } catch (e) {}
    try { $('asmOpenBtn').focus(); } catch (e) {}
  }

  /* ───────── 🏆 마스터 레슨 & 말하기 사전 뷰어 ─────────
     page.md(2026-12-27 웹 검증)의 코치 5명 · 선수 3명 · 임진한/박하림 말하기 비유를 그대로 담았다.
     읽기 전용 뷰어 — 저장값(gh.*)은 건드리지 않는다. 선수 카드의 '조립기에서 열어 보기'만 gh.asm.* 를 세팅한다. */
  var MS_TABS = { talk: 'msTabTalk', coaches: 'msTabCoaches', players: 'msTabPlayers' };
  var MS_PANELS = { talk: 'msPanelTalk', coaches: 'msPanelCoaches', players: 'msPanelPlayers' };
  var msTab = 'talk';

  function msSetTab(name) {
    var v = MS_PANELS[name] ? name : 'talk';
    msTab = v;
    Object.keys(MS_TABS).forEach(function (k) {
      var b = $(MS_TABS[k]);
      if (b) b.setAttribute('aria-selected', k === v ? 'true' : 'false');
    });
    Object.keys(MS_PANELS).forEach(function (k) {
      var p = $(MS_PANELS[k]);
      if (p) p.hidden = (k !== v);
    });
    try { $('msScroll').scrollTop = 0; } catch (e) {}
  }

  function openMs() {
    var bd = $('msBackdrop');
    if (!bd) return;
    bd.hidden = false;
    msSetTab('talk');
    try { document.body.style.overflow = 'hidden'; } catch (e) {}
    try { $('msClose').focus(); } catch (e) {}
  }

  function closeMs(keepFocus) {
    var bd = $('msBackdrop');
    if (!bd || bd.hidden) return;
    bd.hidden = true;
    try { document.body.style.overflow = ''; } catch (e) {}
    if (!keepFocus) { try { $('msOpenBtn').focus(); } catch (e) {} }
  }

  function msCopyBind() {
    var btns = [];
    try { btns = document.querySelectorAll('.ms-copy'); } catch (e) { btns = []; }
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        b.addEventListener('click', function () {
          copyText(b.getAttribute('data-copy') || '', b, b);
        });
      })(btns[i]);
    }
  }

  // 선수 카드 → 어울리는 조합을 세팅하고 스윙 조립기를 연다 (gh.asm.* 저장)
  var MS_ASM_SETS = {
    tiger: { engine: 'hitter', grip: 'neutral', plane: 'elbow', release: 'hold',
      why: '타이거 우즈는 스팅어·펀치샷(히터 쪽)을 적용·해석한 세팅이에요. 풀샷은 스윙어 성향으로 해석되므로 확정된 궁합 판정이 아니에요.' },
    rory: { engine: 'swinger', grip: 'strong', plane: 'shoulder', release: 'auto',
      why: '로리 맥길로이는 공개 스윙 분석을 바탕으로 한 적용·해석 세팅이에요. 엔진·그립·플레인·릴리즈 분류가 확정된 것은 아니에요.' },
    bryson: { engine: 'swinger', grip: 'neutral', plane: 'shoulder', release: 'auto',
      why: '브라이슨 디셈보는 엔진(스윙어/히터) 분류가 미확인이고, 10-7-A ZERO(한 평면 고정) + Turned Shoulder Plane(10-6-B) 해석을 참고한 세팅이에요. 회원에게 그대로 권하지 마세요.' }
  };
  function msOpenAsmFor(btn) {
    if (!btn) return;
    var key = btn.getAttribute('data-asm');
    var set = MS_ASM_SETS[key];
    if (!set) return;
    var guide = btn.getAttribute('data-guide') || '';
    closeMs(true);
    asmState = { engine: set.engine, grip: set.grip, plane: set.plane, release: set.release };
    asmSaveState();
    openAsm(guide, set, set.why);
    toast('스윙 조립기에 세팅했어요');
  }

  /* ───────── 시작 ───────── */
  function init() {
    $('todayDate').textContent = (NOW.getMonth() + 1) + '월 ' + NOW.getDate() + '일 ' + WEEKDAY[NOW.getDay()] + '요일';

    Object.keys(TABS).forEach(function (k) {
      var nav = $(TABS[k].nav);
      if (nav) nav.addEventListener('click', function () { setTab(k); });
    });

    // 오늘 탭
    renderHero();
    $('heroNext').addEventListener('click', nextHero);
    $('heroCopy').addEventListener('click', function () { copyText(CARDS[heroIdx].say, $('heroCopy'), $('heroSay')); });
    $('heroDetailBtn').addEventListener('click', function () {
      toggleDetail($('heroDetailBtn'), $('heroDetail'), function () { return cardDetailHTML(CARDS[heroIdx]); });
    });
    renderQuiz();
    $('quizNext').addEventListener('click', nextQuiz);

    // 레슨 탭
    renderSymChips();
    $('sheetClose').addEventListener('click', closeSheet);
    $('sheetBackdrop').addEventListener('click', function (ev) {
      if (ev && ev.target === $('sheetBackdrop')) closeSheet();
    });
    $('sCopy').addEventListener('click', function () {
      if (currentSym) copyText(currentSym.say, $('sCopy'), $('sSay'));
    });
    $('sDetailBtn').addEventListener('click', function () {
      if (!currentSym) return;
      toggleDetail($('sDetailBtn'), $('sDetail'), function () { return symDetailHTML(currentSym); });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev && (ev.key === 'Escape' || ev.key === 'Esc')) { closeSheet(); closeHashGuide(); closeAsm(); closeMs(); }
    });

    // #용어 그림 뷰어 (PP·PA #1~#4)
    $('hashGuideBtn').addEventListener('click', openHashGuide);
    $('hgClose').addEventListener('click', closeHashGuide);
    $('hgBackdrop').addEventListener('click', function (ev) {
      if (ev && ev.target === $('hgBackdrop')) closeHashGuide();
    });
    Object.keys(HG_TABS).forEach(function (k) {
      var b = $(HG_TABS[k]);
      if (b) b.addEventListener('click', function () { hgSetView(k); });
    });
    Object.keys(HG_ZOOMS).forEach(function (k) {
      var z = parseFloat(k);
      var b = $(HG_ZOOMS[k]);
      if (b) b.addEventListener('click', function () { hgSetZoom(z); });
    });
    $('hgImg').addEventListener('error', function () {
      var err = $('hgErr');
      if (err) err.hidden = false;
    });

    // 🧩 스윙 조립기 (5단계 레시피)
    $('hgBackdrop').hidden = true;
    $('sheetBackdrop').hidden = true;
    $('asmBackdrop').hidden = true;
    $('asmOpenBtn').addEventListener('click', openAsm);
    $('asmClose').addEventListener('click', closeAsm);
    $('asmBackdrop').addEventListener('click', function (ev) {
      if (ev && ev.target === $('asmBackdrop')) closeAsm();
    });
    ASM_OPTS.forEach(function (o) {
      var b = $(o[0]);
      if (b) b.addEventListener('click', function () { asmSelect(o[1], o[2]); });
    });
    ASM_PRESET_BTNS.forEach(function (p) {
      var b = $(p[1]);
      if (b) b.addEventListener('click', function () { asmApplyPreset(p[0]); });
    });
    $('asmFix').addEventListener('click', function () {
      var to = asmState.engine === 'swinger' ? 'auto' : 'hold';
      asmRef = null;
      asmState.release = to;
      asmSaveState();
      refreshAsm();
      toast('릴리즈를 ' + (to === 'auto' ? '자동 풀림으로' : '유지·밀기로') + ' 맞췄어요');
    });
    $('asmCopy').addEventListener('click', function () {
      copyText(asmSayText(asmState), $('asmCopy'), $('asmSay'));
    });
    $('asmDetailBtn').addEventListener('click', function () {
      var btn = $('asmDetailBtn'), box = $('asmDetail');
      var open = btn.getAttribute('aria-expanded') === 'true';
      if (open) {
        btn.setAttribute('aria-expanded', 'false');
        box.hidden = true;
        return;
      }
      box.innerHTML = asmDetailHTML(asmState);
      box.setAttribute('data-filled', '1');
      box.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
    });

    // 복습 탭
    renderCatChips();
    renderReviewList();
    updateProgress();

    // 🏆 마스터 레슨 & 말하기 사전
    $('msBackdrop').hidden = true;
    $('asmGuideNote').hidden = true;
    $('msOpenBtn').addEventListener('click', openMs);
    $('msClose').addEventListener('click', function () { closeMs(); });
    $('msBackdrop').addEventListener('click', function (ev) {
      if (ev && ev.target === $('msBackdrop')) closeMs();
    });
    Object.keys(MS_TABS).forEach(function (k) {
      var b = $(MS_TABS[k]);
      if (b) b.addEventListener('click', function () { msSetTab(k); });
    });
    msCopyBind();
    ['msAsmTiger', 'msAsmRory', 'msAsmBryson'].forEach(function (id) {
      var b = $(id);
      if (b) b.addEventListener('click', function () { msOpenAsmFor(b); });
    });

    var last = SS.get('gh.tab');
    setTab(TABS[last] ? last : 'today', true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
