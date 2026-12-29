/* 김민서 골프노트 초보자 랜딩 — app.js
 * 1) HANIP_CORE: DOM 없이도 테스트할 수 있는 순수 로직(날짜 로테이션·퀴즈 출제·연습 기록 저장)
 * 2) DOM 앱: 렌더링·검색/탭·상세 시트·퀴즈·라운드 전 체크
 */
(function (global) {
  'use strict';

  var DATA = global.HANIP_DATA;

  /* ================= 순수 로직 (HANIP_CORE) ================= */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function dateKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  // 날짜 기반 로테이션: 날짜가 하루 넘어가면 1씩 증가
  function dayIndex(d, len) {
    d = d || new Date();
    if (!len || len < 1) return 0;
    var utc = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    var n = Math.floor(utc / 86400000) % len;
    return n < 0 ? n + len : n;
  }

  function shuffle(arr, rng) {
    rng = rng || Math.random;
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  // 퀴즈 출제: 은행에서 n문항 뽑고, 보기 순서를 섞되 한 번에 같은 알파벳 정답이 2개를 넘지 않게
  function buildQuiz(bank, n, rng) {
    rng = rng || Math.random;
    var order = bank.map(function (_, i) { return i; });
    shuffle(order, rng);
    var picked = order.slice(0, Math.min(n, bank.length)).map(function (i) { return bank[i]; });
    var result = null;
    for (var attempt = 0; attempt < 120; attempt++) {
      result = picked.map(function (q) {
        var opts = q.options.map(function (t, i) { return { text: t, ok: i === q.answer }; });
        shuffle(opts, rng);
        var pos = -1;
        for (var k = 0; k < opts.length; k++) { if (opts[k].ok) { pos = k; break; } }
        return { q: q.q, opts: opts, answerPos: pos, explain: q.explain, symptom: q.symptom };
      });
      var counts = [0, 0, 0, 0];
      result.forEach(function (o) { if (o.answerPos >= 0 && o.answerPos < 4) counts[o.answerPos]++; });
      var max = Math.max.apply(null, counts);
      if (max <= 2) break;
    }
    return result;
  }

  function emptyStore() { return { v: 1, totalTaps: 0, symptoms: {} }; }

  function normalizeStore(raw) {
    var s = emptyStore();
    if (!raw || typeof raw !== 'object') return s;
    if (typeof raw.totalTaps === 'number' && raw.totalTaps >= 0) s.totalTaps = Math.floor(raw.totalTaps);
    var src = (raw.symptoms && typeof raw.symptoms === 'object') ? raw.symptoms : {};
    Object.keys(src).forEach(function (id) {
      var o = src[id];
      if (!o || typeof o !== 'object') return;
      var checks = [false, false, false, false, false];
      var taps = [null, null, null, null, null];
      for (var i = 0; i < 5; i++) {
        checks[i] = !!(o.checks && o.checks[i]);
        taps[i] = (o.taps && typeof o.taps[i] === 'string') ? o.taps[i] : null;
        if (!checks[i]) taps[i] = null;
      }
      s.symptoms[id] = {
        checks: checks,
        taps: taps,
        sessions: (typeof o.sessions === 'number' && o.sessions > 0) ? Math.floor(o.sessions) : 0,
        countedOn: typeof o.countedOn === 'string' ? o.countedOn : null
      };
    });
    return s;
  }

  function getSym(store, id) {
    if (!store.symptoms[id]) {
      store.symptoms[id] = { checks: [false, false, false, false, false], taps: [null, null, null, null, null], sessions: 0, countedOn: null };
    }
    return store.symptoms[id];
  }

  // 공 하나 체크/해제. 5개가 모두 차면 그날의 '완료 1회'로 센다.
  function toggleBall(store, id, i, today) {
    var s = getSym(store, id);
    var before = s.checks.every(Boolean) && s.countedOn === today;
    s.checks[i] = !s.checks[i];
    s.taps[i] = s.checks[i] ? today : null;
    if (s.checks[i]) store.totalTaps = (store.totalTaps || 0) + 1;
    var after = s.checks.every(Boolean);
    if (after && !before) {
      s.sessions += 1;
      s.countedOn = today;
    } else if (!after && before) {
      s.sessions = Math.max(0, s.sessions - 1);
      s.countedOn = null;
    } else if (!after && s.countedOn === today) {
      s.countedOn = null;
    }
    return { checks: s.checks.slice(), sessions: s.sessions, doneToday: after && s.countedOn === today, complete: after };
  }

  function todayStats(store, today) {
    var balls = 0, done = 0, sessions = 0;
    Object.keys(store.symptoms).forEach(function (id) {
      var s = store.symptoms[id];
      for (var i = 0; i < 5; i++) { if (s.checks[i] && s.taps[i] === today) balls++; }
      if (s.checks.every(Boolean) && s.countedOn === today) done++;
      sessions += s.sessions || 0;
    });
    return { todayBalls: balls, todayDone: done, totalSessions: sessions, totalTaps: store.totalTaps || 0 };
  }

  function practiceText(sym) {
    var out = '김민서 골프노트 · ' + sym.title + ' (' + sym.sub + ')\n\n';
    out += '[왜 그럴까요]\n' + sym.why + '\n\n';
    out += '[오늘 바꿀 한 가지]\n' + sym.fix + '\n\n';
    out += '[공 5개 연습법]\n';
    sym.practice.forEach(function (p, i) { out += (i + 1) + '. ' + p + '\n'; });
    out += '\n[이렇게 되면 잘 되고 있는 거예요]\n';
    sym.ok.forEach(function (o) { out += '- ' + o + '\n'; });
    out += '\n김민서 골프노트 @golf_hanip_kr';
    return out;
  }

  global.HANIP_CORE = {
    dateKey: dateKey, dayIndex: dayIndex, shuffle: shuffle, buildQuiz: buildQuiz,
    emptyStore: emptyStore, normalizeStore: normalizeStore, getSym: getSym,
    toggleBall: toggleBall, todayStats: todayStats, practiceText: practiceText
  };

  if (typeof document === 'undefined' || !DATA) return;

  /* ================= DOM 앱 ================= */
  var KEY = 'hanip.practice.v1';
  var RKEY = 'hanip.roundcheck.v1';
  var LETTERS = ['A', 'B', 'C', 'D'];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function readJSON(k) { try { var t = global.localStorage.getItem(k); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
  function writeJSON(k, v) { try { global.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  var byId = {};
  DATA.symptoms.forEach(function (s) { byId[s.id] = s; });
  var catName = {};
  DATA.categories.forEach(function (c) { catName[c.id] = c.name; });

  var today = dateKey(new Date());
  var store = normalizeStore(readJSON(KEY));
  var savedRound = readJSON(RKEY);
  var round = (savedRound && savedRound.date === today && Array.isArray(savedRound.checks))
    ? { date: today, checks: [0, 1, 2, 3, 4].map(function (i) { return !!savedRound.checks[i]; }) }
    : { date: today, checks: [false, false, false, false, false] };
  var filterState = { cat: 'all', q: '' };
  var currentId = null;
  var lastFocus = null;
  var toastTimer = null;

  var el = {
    recBalls: $('#recBalls'), recDone: $('#recDone'), recSessions: $('#recSessions'),
    searchInput: $('#searchInput'), searchClear: $('#searchClear'),
    tabs: $('#tabs'), resultLine: $('#resultLine'), cards: $('#cards'), empty: $('#empty'), emptyReset: $('#emptyReset'),
    quizBody: $('#quizBody'), roundList: $('#roundList'), roundStatus: $('#roundStatus'), chGrid: $('#chGrid'),
    feedbackHelp: $('#feedbackHelp'), feedbackBtn: $('#feedbackBtn'),
    dailyDate: $('#dailyDate'), dailyTag: $('#dailyTag'), dailyTip: $('#dailyTip'), dailyLink: $('#dailyLink'),
    sheet: $('#sheet'), sheetBackdrop: $('#sheetBackdrop'), sheetClose: $('#sheetClose'),
    sheetCat: $('#sheetCat'), sheetTitle: $('#sheetTitle'), sheetSub: $('#sheetSub'), sheetBody: $('#sheetBody'),
    toast: $('#toast')
  };

  function refreshToday() { today = dateKey(new Date()); if (round.date !== today) { round = { date: today, checks: [false, false, false, false, false] }; writeJSON(RKEY, round); } }
  function saveStore() { writeJSON(KEY, store); }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('show'); }, 2000);
  }

  /* ---------- 채널 ---------- */
  var ICONS = {
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.6.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
    threads: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.7"/><path d="M15.7 12v1.4a2.6 2.6 0 0 0 5.2 0V12a8.9 8.9 0 1 0-3.5 7.1"/></svg>'
  };

  function renderChannels() {
    el.chGrid.innerHTML = DATA.channels.map(function (c) {
      var ico = ICONS[c.id] || ICONS.instagram;
      var ext = (c.id === 'threads') ? '' : '';
      return '<a class="ch" href="' + esc(c.url) + '" target="_blank" rel="noopener">' +
        '<span class="ico">' + ico + '</span>' +
        '<span><b>' + esc(c.name) + ' ' + ext + '</b><span>' + esc(c.handle) + ' · ' + esc(c.desc) + '</span></span></a>';
    }).join('');
    el.feedbackHelp.textContent = DATA.feedback.help;
    el.feedbackBtn.textContent = DATA.feedback.label;
    el.feedbackBtn.href = DATA.feedback.url;
  }

  /* ---------- 오늘의 카드 ---------- */
  function renderDaily() {
    var now = new Date();
    var idx = dayIndex(now, DATA.daily.length);
    var card = DATA.daily[idx];
    el.dailyDate.textContent = (now.getMonth() + 1) + '월 ' + now.getDate() + '일 · 오늘의 카드';
    el.dailyTag.textContent = card.tag;
    el.dailyTip.textContent = card.tip;
    if (card.link && byId[card.link]) {
      el.dailyLink.hidden = false;
      el.dailyLink.dataset.id = card.link;
      el.dailyLink.textContent = byId[card.link].title + ' 연습하러 가기';
    } else {
      el.dailyLink.hidden = true;
      el.dailyLink.dataset.id = '';
    }
  }

  /* ---------- 기록 ---------- */
  function renderRecord() {
    var st = todayStats(store, today);
    el.recBalls.textContent = st.todayBalls + '개';
    el.recDone.textContent = st.todayDone + '가지';
    el.recSessions.textContent = st.totalSessions + '회';
  }

  /* ---------- 탭 + 카드 ---------- */
  function renderTabs() {
    el.tabs.innerHTML = DATA.categories.map(function (c) {
      var n = (c.id === 'all') ? DATA.symptoms.length : DATA.symptoms.filter(function (s) { return s.cat === c.id; }).length;
      return '<button type="button" class="tab" role="tab" aria-selected="' + (c.id === filterState.cat) + '" data-cat="' + c.id + '">' +
        esc(c.name) + ' <span class="tab-n">' + n + '</span></button>';
    }).join('');
  }

  function filteredSymptoms() {
    var q = filterState.q.trim().toLowerCase();
    var words = q ? q.split(/\s+/) : [];
    return DATA.symptoms.filter(function (s) {
      if (filterState.cat !== 'all' && s.cat !== filterState.cat) return false;
      if (!words.length) return true;
      var hay = (s.title + ' ' + s.sub + ' ' + (s.keys || []).join(' ') + ' ' + catName[s.cat]).toLowerCase();
      for (var i = 0; i < words.length; i++) { if (hay.indexOf(words[i]) === -1) return false; }
      return true;
    });
  }

  function cardHTML(s) {
    var c = store.symptoms[s.id];
    var on = 0, pips = '', i;
    for (i = 0; i < 5; i++) {
      var checked = !!(c && c.checks[i]);
      if (checked) on++;
      pips += '<span class="pip' + (checked ? ' on' : '') + '"></span>';
    }
    var done = !!(c && c.checks.every(Boolean) && c.countedOn === today);
    var badge = done ? '<span class="badge done">완료</span>' : (on ? '<span class="badge">' + on + '/5</span>' : '');
    var label = s.title + ', ' + s.sub + (on ? ', 연습 기록 ' + on + '개' : '');
    return '<button type="button" class="sym" data-id="' + s.id + '" aria-label="' + esc(label) + '">' +
      '<span class="cat">' + esc(catName[s.cat]) + '</span>' +
      '<span class="t">' + esc(s.title) + '</span>' +
      '<span class="s">' + esc(s.sub) + '</span>' +
      '<span class="foot"><span class="pips" aria-hidden="true">' + pips + '</span>' + badge + '</span></button>';
  }

  function renderCards() {
    var list = filteredSymptoms();
    el.cards.innerHTML = list.map(cardHTML).join('');
    var filtering = filterState.cat !== 'all' || filterState.q.trim() !== '';
    el.resultLine.textContent = filtering
      ? '조건에 맞는 증상 ' + list.length + '개 (전체 ' + DATA.symptoms.length + '개)'
      : '증상 ' + DATA.symptoms.length + '가지 · 오늘 공이 어디로 갔는지 골라 보세요';
    el.empty.style.display = list.length ? 'none' : 'block';
  }

  /* ---------- 상세 시트 ---------- */
  function detailHTML(s) {
    var steps = s.practice.map(function (p, i) {
      return '<li><span class="n">공 ' + (i + 1) + '</span><span>' + esc(p) + '</span></li>';
    }).join('');
    var oks = s.ok.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('');
    var balls = '';
    for (var i = 0; i < 5; i++) {
      balls += '<button type="button" class="ball" data-i="' + i + '" aria-pressed="false" aria-label="공 ' + (i + 1) + '번 연습 기록">' +
        '<span>' + (i + 1) + '</span><span class="tick" aria-hidden="true">✓</span></button>';
    }
    return '' +
      '<section class="d-block">' +
        '<h3 class="d-label"><span class="d-num">1</span>왜 그럴까요</h3>' +
        '<p class="d-text">' + esc(s.why) + '</p>' +
      '</section>' +
      '<section class="d-block">' +
        '<h3 class="d-label"><span class="d-num">2</span>오늘 바꿀 한 가지</h3>' +
        '<p class="d-fix">' + esc(s.fix) + '</p>' +
      '</section>' +
      '<section class="d-block">' +
        '<h3 class="d-label"><span class="d-num">3</span>공 5개 연습법</h3>' +
        '<ol class="d-steps">' + steps + '</ol>' +
      '</section>' +
      '<section class="d-block">' +
        '<h3 class="d-label"><span class="d-num">4</span>이렇게 되면 잘 되고 있는 거예요</h3>' +
        '<ul class="d-ok">' + oks + '</ul>' +
      '</section>' +
      '<section class="d-practice">' +
        '<h3 class="d-label"><span class="d-num">5</span>연습 기록</h3>' +
        '<div class="balls" role="group" aria-label="연습 기록">' + balls + '</div>' +
        '<p class="practice-msg" id="practiceMsg" aria-live="polite"></p>' +
        '<div class="d-actions">' +
          '<button type="button" class="btn green small" id="copyBtn">연습법 복사하기</button>' +
          '<button type="button" class="btn line small" id="sheetClose2">닫기</button>' +
        '</div>' +
      '</section>';
  }

  function updatePracticeUI(id) {
    var c = store.symptoms[id];
    var n = 0;
    var balls = el.sheetBody.querySelectorAll('.ball');
    for (var i = 0; i < balls.length; i++) {
      var on = !!(c && c.checks[i]);
      if (on) n++;
      balls[i].classList.toggle('on', on);
      balls[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    var msg = $('#practiceMsg', el.sheetBody);
    if (!msg) return;
    if (n === 0) msg.textContent = '공 1번부터 차례로 눌러 보세요. 5개를 다 체크하면 오늘 연습 끝!';
    else if (n < 5) msg.textContent = n + '개 완료 · ' + (5 - n) + '개 남았어요';
    else msg.textContent = '다섯 개 완료! 오늘 연습 끝!';
  }

  function openSymptom(id) {
    var s = byId[id];
    if (!s) return;
    refreshToday();
    currentId = id;
    lastFocus = document.activeElement;
    el.sheetCat.textContent = catName[s.cat];
    el.sheetTitle.textContent = s.title;
    el.sheetSub.textContent = s.sub;
    el.sheetBody.innerHTML = detailHTML(s);
    el.sheetBody.scrollTop = 0;
    el.sheet.classList.add('open');
    el.sheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sheet-open');
    updatePracticeUI(id);
    try { el.sheetClose.focus({ preventScroll: true }); } catch (e) { el.sheetClose.focus(); }
  }

  function closeSheet() {
    if (!el.sheet.classList.contains('open')) return;
    el.sheet.classList.remove('open');
    el.sheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('sheet-open');
    currentId = null;
    if (lastFocus && typeof lastFocus.focus === 'function') { try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); } }
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyPractice(id) {
    var s = byId[id];
    if (!s) return;
    var text = practiceText(s);
    var done = function (ok) {
      if (ok) {
        showToast('연습법이 복사됐어요');
        var b = $('#copyBtn', el.sheetBody);
        if (b) { b.textContent = '복사됐어요 ✓'; setTimeout(function () { if (b) b.textContent = '연습법 복사하기'; }, 1800); }
      } else {
        showToast('복사가 안 됐어요. 길게 눌러 직접 복사해 주세요');
      }
    };
    if (global.navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy(text)); });
    } else {
      done(legacyCopy(text));
    }
  }

  /* ---------- 라운드 전 체크 ---------- */
  function renderRound() {
    el.roundList.innerHTML = DATA.roundCheck.map(function (it, i) {
      return '<label class="rc' + (round.checks[i] ? ' on' : '') + '">' +
        '<input type="checkbox" data-i="' + i + '"' + (round.checks[i] ? ' checked' : '') + '>' +
        '<span class="box" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>' +
        '<span class="rc-txt"><b>' + esc(it.title) + '</b><span>' + esc(it.desc) + '</span></span></label>';
    }).join('');
    updateRoundStatus();
  }

  function updateRoundStatus() {
    var n = round.checks.filter(Boolean).length;
    el.roundStatus.textContent = n === 5
      ? '5 / 5 준비 완료! 오늘의 약속 한 가지만 기억하고 즐겁게 다녀오세요.'
      : n + ' / 5 준비됐어요';
  }

  /* ---------- 퀴즈 ---------- */
  var quiz = { active: false, qs: [], idx: 0, answers: [] };

  function renderQuizIdle() {
    quiz.active = false;
    el.quizBody.innerHTML =
      '<div class="quiz-idle">' +
        '<p class="quiz-big">1분</p>' +
        '<h3>라운드에서 자주 겪는 미스샷, 몇 개나 고칠 수 있을까요?</h3>' +
        '<p>10문제 중에서 5문제가 매번 새로 나와요. 정답을 고르면 바로 쉬운 해설이 붙어요.</p>' +
        '<button type="button" class="btn primary" id="quizStart">퀴즈 시작하기</button>' +
      '</div>';
  }

  function startQuiz() {
    quiz.qs = buildQuiz(DATA.quiz, 5);
    quiz.idx = 0;
    quiz.answers = [];
    quiz.active = true;
    renderQuizQuestion();
    var top = $('#quiz');
    if (top && top.scrollIntoView) { /* 위치 유지 */ }
  }

  function renderQuizQuestion() {
    var q = quiz.qs[quiz.idx];
    var total = quiz.qs.length;
    var ans = quiz.answers[quiz.idx];
    var answered = ans !== undefined;
    var opts = q.opts.map(function (o, i) {
      var cls = 'opt';
      if (answered) {
        if (o.ok) cls += ' correct';
        else if (i === ans.chosen) cls += ' wrong';
      }
      return '<button type="button" class="' + cls + '" data-i="' + i + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="letter">' + LETTERS[i] + '</span><span>' + esc(o.text) + '</span></button>';
    }).join('');
    var feedback = '';
    var nextBtn = '';
    if (answered) {
      var good = ans.correct;
      var title = good ? '정답이에요!' : '아쉬워요. 정답은 ' + LETTERS[q.answerPos] + '예요.';
      feedback = '<div class="quiz-feedback' + (good ? '' : ' bad') + '"><span class="fb-title">' + title + '</span>' + esc(q.explain) + '</div>';
      nextBtn = '<button type="button" class="btn primary" id="quizNext">' + (quiz.idx + 1 < total ? '다음 문제' : '결과 보기') + '</button>';
    }
    el.quizBody.innerHTML =
      '<div class="quiz-progress" aria-hidden="true"><i style="width:' + Math.round((quiz.idx / total) * 100) + '%"></i></div>' +
      '<div class="quiz-meta"><span>문제 ' + (quiz.idx + 1) + ' / ' + total + '</span><span>김민서 골프노트 1분 퀴즈</span></div>' +
      '<h3 class="quiz-q">' + esc(q.q) + '</h3>' +
      '<div class="options">' + opts + '</div>' +
      feedback +
      (answered ? '<div class="quiz-actions">' + nextBtn + '</div>' : '');
  }

  function answerOption(i) {
    if (quiz.answers[quiz.idx] !== undefined) return;
    var q = quiz.qs[quiz.idx];
    quiz.answers[quiz.idx] = { chosen: i, correct: !!q.opts[i].ok };
    renderQuizQuestion();
    var next = $('#quizNext');
    if (next) try { next.focus({ preventScroll: true }); } catch (e) {}
  }

  function nextQuestion() {
    if (quiz.answers[quiz.idx] === undefined) return;
    if (quiz.idx + 1 < quiz.qs.length) { quiz.idx++; renderQuizQuestion(); var b = $('.opt', el.quizBody); if (b) try { b.focus({ preventScroll: true }); } catch (e) {} }
    else renderQuizResult();
  }

  function renderQuizResult() {
    var total = quiz.qs.length;
    var score = 0;
    quiz.answers.forEach(function (a) { if (a && a.correct) score++; });
    var pct = Math.round((score / total) * 100);
    var msg;
    if (score === total) msg = ['완벽해요!', '틀린 문제가 없어요. 오늘은 바로 필드에 나가도 좋아요.'];
    else if (score === total - 1) msg = ['거의 다 맞혔어요!', '한 문제만 더 다듬으면 오늘 목표는 충분해요.'];
    else if (score >= total - 2) msg = ['좋아요, 반 이상 맞혔어요.', '틀린 증상 하나만 오늘 연습해 봐요.'];
    else msg = ['괜찮아요, 지금이 시작이에요.', '틀린 증상부터 하나씩 연습하면 금방 늘어요.'];

    var wrong = [];
    var items = quiz.qs.map(function (q, i) {
      var a = quiz.answers[i];
      var chosenText = a && q.opts[a.chosen] ? q.opts[a.chosen].text : '';
      var rightText = q.opts[q.answerPos] ? q.opts[q.answerPos].text : '';
      var ok = a && a.correct;
      if (!ok) wrong.push(q.symptom);
      var symTitle = byId[q.symptom] ? byId[q.symptom].title : '증상';
      return '<div class="result-item ' + (ok ? 'right' : 'wrong') + '">' +
        '<p class="ri-q">' + (ok ? '✓' : '✗') + ' ' + (i + 1) + '. ' + esc(q.q) + '</p>' +
        (ok ? '' : '<p class="ri-line"><b>내 답:</b> ' + esc(LETTERS[a ? a.chosen : 0]) + '. ' + esc(chosenText) + '</p>') +
        '<p class="ri-line"><b>정답:</b> ' + esc(LETTERS[q.answerPos]) + '. ' + esc(rightText) + '</p>' +
        '<p class="ri-e">' + esc(q.explain) + '</p>' +
        (ok ? '' : '<button type="button" class="btn line small" data-open="' + q.symptom + '">' + esc(symTitle) + ' 연습하러 가기</button>') +
        '</div>';
    }).join('');

    var cta;
    if (wrong.length) {
      cta = '<button type="button" class="btn primary" id="practiceWrong">틀린 거 연습하러 가기 (' + wrong.length + ')</button>' +
            '<button type="button" class="btn line" id="quizRetry">다시 풀기</button>';
    } else {
      cta = '<button type="button" class="btn primary" id="goSymptoms">증상 30가지 보기</button>' +
            '<button type="button" class="btn line" id="quizRetry">다시 풀기</button>';
    }

    el.quizBody.innerHTML =
      '<div class="result-head">' +
        '<div class="score-ring" style="--p:' + pct + '" role="img" aria-label="' + total + '문항 중 ' + score + '문항 정답"><span>' + score + '/' + total + '</span></div>' +
        '<div class="result-msg"><h3>' + msg[0] + '</h3><p>' + msg[1] + '</p></div>' +
      '</div>' +
      '<div class="result-list">' + items + '</div>' +
      '<div class="result-cta">' + cta + '</div>';
    el.quizBody.dataset.wrongFirst = wrong.length ? wrong[0] : '';
    try { el.quizBody.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
  }

  /* ---------- 이벤트 연결 ---------- */
  function bind() {
    renderChannels();
    renderDaily();
    renderTabs();
    renderCards();
    renderRecord();
    renderRound();
    renderQuizIdle();

    el.cards.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.sym') : null;
      if (btn) openSymptom(btn.dataset.id);
    });

    el.tabs.addEventListener('click', function (e) {
      var tab = e.target.closest ? e.target.closest('.tab') : null;
      if (!tab) return;
      filterState.cat = tab.dataset.cat;
      var all = el.tabs.querySelectorAll('.tab');
      for (var i = 0; i < all.length; i++) all[i].setAttribute('aria-selected', all[i] === tab ? 'true' : 'false');
      renderCards();
    });

    el.searchInput.addEventListener('input', function () {
      filterState.q = el.searchInput.value || '';
      el.searchClear.hidden = !filterState.q;
      renderCards();
    });
    el.searchClear.addEventListener('click', function () {
      el.searchInput.value = '';
      filterState.q = '';
      el.searchClear.hidden = true;
      renderCards();
      el.searchInput.focus();
    });
    el.emptyReset.addEventListener('click', function () {
      filterState.cat = 'all'; filterState.q = ''; el.searchInput.value = ''; el.searchClear.hidden = true;
      renderTabs(); renderCards();
    });

    el.dailyLink.addEventListener('click', function () { if (el.dailyLink.dataset.id) openSymptom(el.dailyLink.dataset.id); });

    el.sheetClose.addEventListener('click', closeSheet);
    el.sheetBackdrop.addEventListener('click', closeSheet);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && el.sheet.classList.contains('open')) closeSheet();
    });

    el.sheetBody.addEventListener('click', function (e) {
      var t = e.target;
      var ball = t.closest ? t.closest('.ball') : null;
      if (ball && currentId) {
        refreshToday();
        var i = parseInt(ball.dataset.i, 10);
        var res = toggleBall(store, currentId, i, today);
        saveStore();
        updatePracticeUI(currentId);
        if (res.checks[i]) { ball.classList.add('just'); setTimeout(function () { ball.classList.remove('just'); }, 320); }
        renderCards();
        renderRecord();
        return;
      }
      if (t.closest && t.closest('#copyBtn') && currentId) { copyPractice(currentId); return; }
      if (t.closest && t.closest('#sheetClose2')) { closeSheet(); return; }
    });

    el.roundList.addEventListener('change', function (e) {
      var input = e.target;
      if (!input || input.type !== 'checkbox') return;
      refreshToday();
      var i = parseInt(input.dataset.i, 10);
      round.checks[i] = !!input.checked;
      writeJSON(RKEY, round);
      var lab = input.closest('.rc');
      if (lab) lab.classList.toggle('on', !!input.checked);
      updateRoundStatus();
    });

    el.quizBody.addEventListener('click', function (e) {
      var t = e.target;
      var opt = t.closest ? t.closest('.opt') : null;
      if (opt) { answerOption(parseInt(opt.dataset.i, 10)); return; }
      if (t.closest && t.closest('#quizStart')) { startQuiz(); return; }
      if (t.closest && t.closest('#quizNext')) { nextQuestion(); return; }
      if (t.closest && t.closest('#quizRetry')) { startQuiz(); return; }
      if (t.closest && t.closest('#practiceWrong')) { var id = el.quizBody.dataset.wrongFirst; if (id) openSymptom(id); return; }
      var open = t.closest ? t.closest('[data-open]') : null;
      if (open) { openSymptom(open.dataset.open); return; }
      if (t.closest && t.closest('#goSymptoms')) {
        var sec = $('#symptoms');
        if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    });

    // 자정이 지나 다시 돌아왔을 때 날짜 갱신
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && dateKey(new Date()) !== today) {
        refreshToday();
        renderDaily();
        renderCards();
        renderRecord();
        renderRound();
        if (currentId) updatePracticeUI(currentId);
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})(typeof window !== 'undefined' ? window : globalThis);
