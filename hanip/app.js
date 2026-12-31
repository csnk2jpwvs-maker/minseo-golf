/* 김민서 골프노트 초보자 랜딩 — app.js (한/영 병기 · KR/EN)
 * 1) HANIP_CORE: DOM 없이도 테스트할 수 있는 순수 로직(날짜 로테이션·퀴즈 출제·연습 기록 저장)
 * 2) DOM 앱: 렌더링·검색/탭·상세 시트·퀴즈·라운드 전 체크·언어 전환(KR/EN)
 */
(function (global) {
  'use strict';

  var DATA = global.HANIP_DATA;
  var EN = global.HANIP_DATA_EN || null;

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

  // 연습법 복사용 텍스트 — lang 을 주면 영문 머리말로 내보낸다(기본 ko)
  function practiceText(sym, lang) {
    var en = (lang === 'en');
    var h = en
      ? { why: '[Why it happens]', fix: '[One change for today]', practice: '[5-ball practice]', ok: "[You're doing it right when]", foot: '\nKim Minseo Golf Note · KPGA Pro @golf_hanip_kr' }
      : { why: '[왜 그럴까요]', fix: '[오늘 바꿀 한 가지]', practice: '[공 5개 연습법]', ok: '[이렇게 되면 잘 되고 있는 거예요]', foot: '\n김민서 골프노트 @golf_hanip_kr' };
    var out = (en ? 'Kim Minseo Golf Note · ' : '김민서 골프노트 · ') + sym.title + ' (' + sym.sub + ')\n\n';
    out += h.why + '\n' + sym.why + '\n\n';
    out += h.fix + '\n' + sym.fix + '\n\n';
    out += h.practice + '\n';
    sym.practice.forEach(function (p, i) { out += (i + 1) + '. ' + p + '\n'; });
    out += '\n' + h.ok + '\n';
    sym.ok.forEach(function (o) { out += '- ' + o + '\n'; });
    out += h.foot;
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
  var LKEY = 'hanip.lang.v1';
  var LETTERS = ['A', 'B', 'C', 'D'];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function readJSON(k) { try { var t = global.localStorage.getItem(k); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
  function writeJSON(k, v) { try { global.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function readPref(k) { try { return global.localStorage.getItem(k); } catch (e) { return null; } }
  function writePref(k, v) { try { global.localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- 언어 (KR/EN) ---------- */
  function initialLang() {
    var saved = readPref(LKEY);
    if (saved === 'en' || saved === 'ko') return saved;
    var attr = document.documentElement.getAttribute('data-lang');
    if (attr === 'en' || attr === 'ko') return attr;
    var nav = (global.navigator && (navigator.language || (navigator.languages && navigator.languages[0]))) || 'ko';
    return /^ko\b/i.test(nav) ? 'ko' : 'en';
  }
  var LANG = initialLang();

  var TITLE = {
    ko: '김민서 골프노트 — 어려운 말 없이, 한 입씩',
    en: 'Kim Minseo Golf Note — Golf, one bite at a time'
  };
  var DESC = {
    ko: 'KPGA 프로의 30초 골프노트. 골프 초보자를 위한 30초 한입 골프 — 미스샷 30가지의 쉬운 원인과 공 5개 연습법, 1분 퀴즈, 오늘의 카드, 라운드 전 체크 5개를 한곳에서 써 보세요. 내년 2월부터 직접 찍은 실물 레슨 영상도 올라와요.',
    en: 'KPGA Pro’s 30-second golf notes. Beginner-friendly golf in one bite — simple causes and 5-ball practice for 30 common miss shots, a 1-minute quiz, today’s card and a 5-point pre-round check. Real lesson videos filmed from February 2027.'
  };

  var UI = {
    ko: {
      recBalls: function (n) { return n + '개'; },
      recDone: function (n) { return n + '가지'; },
      recSessions: function (n) { return n + '회'; },
      dailyDate: function (d) { return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 · 오늘의 카드'; },
      dailyLink: function (t) { return t + ' 연습하러 가기'; },
      resultFiltered: function (n, total) { return '조건에 맞는 증상 ' + n + '개 (전체 ' + total + '개)'; },
      resultAll: function (total) { return '증상 ' + total + '가지 · 오늘 공이 어디로 갔는지 골라 보세요'; },
      badgeDone: '완료',
      cardLabel: function (t, s, on) { return t + ', ' + s + (on ? ', 연습 기록 ' + on + '개' : ''); },
      stepBall: function (i) { return '공 ' + i; },
      ballAria: function (i) { return '공 ' + i + '번 연습 기록'; },
      dWhy: '왜 그럴까요', dFix: '오늘 바꿀 한 가지', dPractice: '공 5개 연습법', dOk: '이렇게 되면 잘 되고 있는 거예요', dLog: '연습 기록',
      copyBtn: '연습법 복사하기', copied: '복사됐어요 ✓', close: '닫기',
      msg0: '공 1번부터 차례로 눌러 보세요. 5개를 다 체크하면 오늘 연습 끝!',
      msgMid: function (n, left) { return n + '개 완료 · ' + left + '개 남았어요'; },
      msg5: '다섯 개 완료! 오늘 연습 끝!',
      toastCopied: '연습법이 복사됐어요',
      toastCopyFail: '복사가 안 됐어요. 길게 눌러 직접 복사해 주세요',
      roundReady: function (n) { return n === 5 ? '5 / 5 준비 완료! 오늘의 약속 한 가지만 기억하고 즐겁게 다녀오세요.' : n + ' / 5 준비됐어요'; },
      quizBig: '1분',
      quizIdleH: '라운드에서 자주 겪는 미스샷, 몇 개나 고칠 수 있을까요?',
      quizIdleP: '10문제 중에서 5문제가 매번 새로 나와요. 정답을 고르면 바로 쉬운 해설이 붙어요.',
      quizStart: '퀴즈 시작하기',
      quizQ: function (i, total) { return '문제 ' + i + ' / ' + total; },
      quizBrand: '김민서 골프노트 1분 퀴즈',
      quizCorrect: '정답이에요!',
      quizWrong: function (L) { return '아쉬워요. 정답은 ' + L + '예요.'; },
      quizNext: '다음 문제', quizSeeResult: '결과 보기',
      quizResultAria: function (score, total) { return total + '문항 중 ' + score + '문항 정답'; },
      quizYourAnswer: '내 답:', quizAnswer: '정답:',
      quizPracticeLink: function (title) { return title + ' 연습하러 가기'; },
      quizPracticeWrong: function (n) { return '틀린 거 연습하러 가기 (' + n + ')'; },
      quizRetry: '다시 풀기', quizGoSymptoms: '증상 30가지 보기',
      symFallback: '증상',
      resultMsgs: {
        perfect: ['완벽해요!', '틀린 문제가 없어요. 오늘은 바로 필드에 나가도 좋아요.'],
        almost: ['거의 다 맞혔어요!', '한 문제만 더 다듬으면 오늘 목표는 충분해요.'],
        good: ['좋아요, 반 이상 맞혔어요.', '틀린 증상 하나만 오늘 연습해 봐요.'],
        start: ['괜찮아요, 지금이 시작이에요.', '틀린 증상부터 하나씩 연습하면 금방 늘어요.']
      }
    },
    en: {
      recBalls: function (n) { return n + (n === 1 ? ' ball' : ' balls'); },
      recDone: function (n) { return n + ' done'; },
      recSessions: function (n) { return n + (n === 1 ? ' round' : ' rounds'); },
      dailyDate: function (d) {
        var m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return m[d.getMonth()] + ' ' + d.getDate() + ' · Today’s card';
      },
      dailyLink: function (t) { return 'Practice: ' + t; },
      resultFiltered: function (n, total) { return n + ' matching (of ' + total + ')'; },
      resultAll: function (total) { return total + ' symptoms · pick where today’s ball went'; },
      badgeDone: 'Done',
      cardLabel: function (t, s, on) { return t + ', ' + s + (on ? ', practice log ' + on : ''); },
      stepBall: function (i) { return 'Ball ' + i; },
      ballAria: function (i) { return 'Log practice ball ' + i; },
      dWhy: 'Why it happens', dFix: 'One change for today', dPractice: '5-ball practice', dOk: 'Signs it’s working', dLog: 'Practice log',
      copyBtn: 'Copy practice steps', copied: 'Copied ✓', close: 'Close',
      msg0: 'Tap ball 1, then 2, and so on. Check all five to finish today’s practice!',
      msgMid: function (n, left) { return n + ' done · ' + left + ' to go'; },
      msg5: 'All five done! Today’s practice complete!',
      toastCopied: 'Practice steps copied',
      toastCopyFail: 'Copy failed. Press and hold to copy manually.',
      roundReady: function (n) { return n === 5 ? '5 / 5 ready! Remember your one promise today and enjoy your round.' : n + ' / 5 ready'; },
      quizBig: '1 min',
      quizIdleH: 'How many of golf’s most common misses can you fix?',
      quizIdleP: '5 of 10 questions come up fresh every time. Pick an answer and get a simple explanation right away.',
      quizStart: 'Start the quiz',
      quizQ: function (i, total) { return 'Question ' + i + ' / ' + total; },
      quizBrand: 'Kim Minseo Golf Note · 1-min quiz',
      quizCorrect: 'Correct!',
      quizWrong: function (L) { return 'Not quite. The answer is ' + L + '.'; },
      quizNext: 'Next question', quizSeeResult: 'See results',
      quizResultAria: function (score, total) { return score + ' of ' + total + ' correct'; },
      quizYourAnswer: 'Your answer:', quizAnswer: 'Answer:',
      quizPracticeLink: function (title) { return 'Practice: ' + title; },
      quizPracticeWrong: function (n) { return 'Practice the ones I missed (' + n + ')'; },
      quizRetry: 'Try again', quizGoSymptoms: 'See all 30 symptoms',
      symFallback: 'Symptom',
      resultMsgs: {
        perfect: ['Perfect!', 'Not a single miss. Go enjoy the course today.'],
        almost: ['Almost perfect!', 'Tidy up one more and today’s goal is done.'],
        good: ['Nice — more than half right.', 'Practice just one of the misses today.'],
        start: ['It’s fine — this is the start.', 'Practice the ones you missed one by one and you’ll improve fast.']
      }
    }
  };
  function S() { return UI[LANG] || UI.ko; }

  var byId = {};
  DATA.symptoms.forEach(function (s) { byId[s.id] = s; });
  var catName = {};
  DATA.categories.forEach(function (c) { catName[c.id] = c.name; });

  /* ---------- 한/영 보기 도우미 ---------- */
  function enSym(id) { return (LANG === 'en' && EN && EN.symptoms && EN.symptoms[id]) ? EN.symptoms[id] : null; }
  function symView(s) {
    var e = enSym(s.id);
    if (!e) return s;
    return { id: s.id, cat: s.cat, title: e.title, sub: e.sub, keys: e.keys, why: e.why, fix: e.fix, practice: e.practice, ok: e.ok };
  }
  function catLabel(id) {
    if (LANG === 'en' && EN && EN.categories && EN.categories[id]) return EN.categories[id];
    return catName[id];
  }
  function chView(c) {
    var e = (LANG === 'en' && EN && EN.channels && EN.channels[c.id]) || null;
    return { id: c.id, url: c.url, name: (e && e.name) || c.name, handle: c.handle, desc: (e && e.desc) || c.desc };
  }
  function dailyView(i) {
    var c = DATA.daily[i];
    if (LANG === 'en' && EN && EN.daily && EN.daily[i]) return { tag: EN.daily[i].tag, tip: EN.daily[i].tip, link: c.link };
    return c;
  }
  function roundView(i) {
    var r = DATA.roundCheck[i];
    var e = (LANG === 'en' && EN && EN.roundCheck && EN.roundCheck[i]) || null;
    return e ? { title: e.title, desc: e.desc } : r;
  }
  function quizBank() {
    if (LANG !== 'en' || !EN || !EN.quiz) return DATA.quiz;
    return DATA.quiz.map(function (q, i) {
      var e = EN.quiz[i] || {};
      return { q: e.q || q.q, options: e.options || q.options, answer: q.answer, explain: e.explain || q.explain, symptom: q.symptom };
    });
  }
  function feedbackView() {
    var f = DATA.feedback;
    if (LANG === 'en' && EN && EN.feedback) return { label: EN.feedback.label, help: EN.feedback.help, url: f.url };
    return f;
  }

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
    toast: $('#toast'), langSwitch: $('#langSwitch')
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
    el.chGrid.innerHTML = DATA.channels.map(function (c0) {
      var c = chView(c0);
      var ico = ICONS[c.id] || ICONS.instagram;
      return '<a class="ch" href="' + esc(c.url) + '" target="_blank" rel="noopener">' +
        '<span class="ico">' + ico + '</span>' +
        '<span><b>' + esc(c.name) + '</b><span>' + esc(c.handle) + ' · ' + esc(c.desc) + '</span></span></a>';
    }).join('');
    var fb = feedbackView();
    el.feedbackHelp.textContent = fb.help;
    el.feedbackBtn.textContent = fb.label;
    el.feedbackBtn.href = fb.url;
  }

  /* ---------- 오늘의 카드 ---------- */
  function renderDaily() {
    var now = new Date();
    var idx = dayIndex(now, DATA.daily.length);
    var card = dailyView(idx);
    el.dailyDate.textContent = S().dailyDate(now);
    el.dailyTag.textContent = card.tag;
    el.dailyTip.textContent = card.tip;
    if (card.link && byId[card.link]) {
      el.dailyLink.hidden = false;
      el.dailyLink.dataset.id = card.link;
      el.dailyLink.textContent = S().dailyLink(symView(byId[card.link]).title);
    } else {
      el.dailyLink.hidden = true;
      el.dailyLink.dataset.id = '';
    }
  }

  /* ---------- 기록 ---------- */
  function renderRecord() {
    var st = todayStats(store, today);
    el.recBalls.textContent = S().recBalls(st.todayBalls);
    el.recDone.textContent = S().recDone(st.todayDone);
    el.recSessions.textContent = S().recSessions(st.totalSessions);
  }

  /* ---------- 탭 + 카드 ---------- */
  function renderTabs() {
    el.tabs.innerHTML = DATA.categories.map(function (c) {
      var n = (c.id === 'all') ? DATA.symptoms.length : DATA.symptoms.filter(function (s) { return s.cat === c.id; }).length;
      return '<button type="button" class="tab" role="tab" aria-selected="' + (c.id === filterState.cat) + '" data-cat="' + c.id + '">' +
        esc(catLabel(c.id)) + ' <span class="tab-n">' + n + '</span></button>';
    }).join('');
  }

  function filteredSymptoms() {
    var q = filterState.q.trim().toLowerCase();
    var words = q ? q.split(/\s+/) : [];
    return DATA.symptoms.filter(function (s0) {
      if (filterState.cat !== 'all' && s0.cat !== filterState.cat) return false;
      if (!words.length) return true;
      var s = symView(s0);
      // 검색은 지금 언어 + 한국어 원문 둘 다 찾는다
      var hay = (s.title + ' ' + s.sub + ' ' + (s.keys || []).join(' ') + ' ' + catLabel(s.cat) + ' ' +
        s0.title + ' ' + s0.sub + ' ' + (s0.keys || []).join(' ') + ' ' + catName[s0.cat]).toLowerCase();
      for (var i = 0; i < words.length; i++) { if (hay.indexOf(words[i]) === -1) return false; }
      return true;
    });
  }

  function cardHTML(s0) {
    var s = symView(s0);
    var c = store.symptoms[s.id];
    var on = 0, pips = '', i;
    for (i = 0; i < 5; i++) {
      var checked = !!(c && c.checks[i]);
      if (checked) on++;
      pips += '<span class="pip' + (checked ? ' on' : '') + '"></span>';
    }
    var done = !!(c && c.checks.every(Boolean) && c.countedOn === today);
    var badge = done ? '<span class="badge done">' + esc(S().badgeDone) + '</span>' : (on ? '<span class="badge">' + on + '/5</span>' : '');
    var label = S().cardLabel(s.title, s.sub, on);
    return '<button type="button" class="sym" data-id="' + s.id + '" aria-label="' + esc(label) + '">' +
      '<span class="cat">' + esc(catLabel(s.cat)) + '</span>' +
      '<span class="t">' + esc(s.title) + '</span>' +
      '<span class="s">' + esc(s.sub) + '</span>' +
      '<span class="foot"><span class="pips" aria-hidden="true">' + pips + '</span>' + badge + '</span></button>';
  }

  function renderCards() {
    var list = filteredSymptoms();
    el.cards.innerHTML = list.map(cardHTML).join('');
    var filtering = filterState.cat !== 'all' || filterState.q.trim() !== '';
    el.resultLine.textContent = filtering
      ? S().resultFiltered(list.length, DATA.symptoms.length)
      : S().resultAll(DATA.symptoms.length);
    el.empty.style.display = list.length ? 'none' : 'block';
  }

  /* ---------- 상세 시트 ---------- */
  function detailHTML(s) {
    var steps = s.practice.map(function (p, i) {
      return '<li><span class="n">' + esc(S().stepBall(i + 1)) + '</span><span>' + esc(p) + '</span></li>';
    }).join('');
    var oks = s.ok.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('');
    var balls = '';
    for (var i = 0; i < 5; i++) {
      balls += '<button type="button" class="ball" data-i="' + i + '" aria-pressed="false" aria-label="' + esc(S().ballAria(i + 1)) + '">' +
        '<span>' + (i + 1) + '</span><span class="tick" aria-hidden="true">✓</span></button>';
    }
    return '' +
      '<section class="d-block">' +
        '<h3 class="d-label"><span class="d-num">1</span>' + esc(S().dWhy) + '</h3>' +
        '<p class="d-text">' + esc(s.why) + '</p>' +
      '</section>' +
      '<section class="d-block">' +
        '<h3 class="d-label"><span class="d-num">2</span>' + esc(S().dFix) + '</h3>' +
        '<p class="d-fix">' + esc(s.fix) + '</p>' +
      '</section>' +
      '<section class="d-block">' +
        '<h3 class="d-label"><span class="d-num">3</span>' + esc(S().dPractice) + '</h3>' +
        '<ol class="d-steps">' + steps + '</ol>' +
      '</section>' +
      '<section class="d-block">' +
        '<h3 class="d-label"><span class="d-num">4</span>' + esc(S().dOk) + '</h3>' +
        '<ul class="d-ok">' + oks + '</ul>' +
      '</section>' +
      '<section class="d-practice">' +
        '<h3 class="d-label"><span class="d-num">5</span>' + esc(S().dLog) + '</h3>' +
        '<div class="balls" role="group" aria-label="' + esc(S().dLog) + '">' + balls + '</div>' +
        '<p class="practice-msg" id="practiceMsg" aria-live="polite"></p>' +
        '<div class="d-actions">' +
          '<button type="button" class="btn green small" id="copyBtn">' + esc(S().copyBtn) + '</button>' +
          '<button type="button" class="btn line small" id="sheetClose2">' + esc(S().close) + '</button>' +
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
    if (n === 0) msg.textContent = S().msg0;
    else if (n < 5) msg.textContent = S().msgMid(n, 5 - n);
    else msg.textContent = S().msg5;
  }

  function openSymptom(id) {
    var raw = byId[id];
    if (!raw) return;
    var s = symView(raw);
    refreshToday();
    currentId = id;
    lastFocus = document.activeElement;
    el.sheetCat.textContent = catLabel(s.cat);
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
    var raw = byId[id];
    if (!raw) return;
    var text = practiceText(symView(raw), LANG);
    var done = function (ok) {
      if (ok) {
        showToast(S().toastCopied);
        var b = $('#copyBtn', el.sheetBody);
        if (b) { b.textContent = S().copied; setTimeout(function () { if (b) b.textContent = S().copyBtn; }, 1800); }
      } else {
        showToast(S().toastCopyFail);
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
    el.roundList.innerHTML = DATA.roundCheck.map(function (it0, i) {
      var it = roundView(i);
      return '<label class="rc' + (round.checks[i] ? ' on' : '') + '">' +
        '<input type="checkbox" data-i="' + i + '"' + (round.checks[i] ? ' checked' : '') + '>' +
        '<span class="box" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>' +
        '<span class="rc-txt"><b>' + esc(it.title) + '</b><span>' + esc(it.desc) + '</span></span></label>';
    }).join('');
    updateRoundStatus();
  }

  function updateRoundStatus() {
    var n = round.checks.filter(Boolean).length;
    el.roundStatus.textContent = S().roundReady(n);
  }

  /* ---------- 퀴즈 ---------- */
  var quiz = { active: false, qs: [], idx: 0, answers: [] };

  function renderQuizIdle() {
    quiz.active = false;
    el.quizBody.innerHTML =
      '<div class="quiz-idle">' +
        '<p class="quiz-big">' + esc(S().quizBig) + '</p>' +
        '<h3>' + esc(S().quizIdleH) + '</h3>' +
        '<p>' + esc(S().quizIdleP) + '</p>' +
        '<button type="button" class="btn primary" id="quizStart">' + esc(S().quizStart) + '</button>' +
      '</div>';
  }

  function startQuiz() {
    quiz.qs = buildQuiz(quizBank(), 5);
    quiz.idx = 0;
    quiz.answers = [];
    quiz.active = true;
    renderQuizQuestion();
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
      var title = good ? S().quizCorrect : S().quizWrong(LETTERS[q.answerPos]);
      feedback = '<div class="quiz-feedback' + (good ? '' : ' bad') + '"><span class="fb-title">' + esc(title) + '</span>' + esc(q.explain) + '</div>';
      nextBtn = '<button type="button" class="btn primary" id="quizNext">' + esc(quiz.idx + 1 < total ? S().quizNext : S().quizSeeResult) + '</button>';
    }
    el.quizBody.innerHTML =
      '<div class="quiz-progress" aria-hidden="true"><i style="width:' + Math.round((quiz.idx / total) * 100) + '%"></i></div>' +
      '<div class="quiz-meta"><span>' + esc(S().quizQ(quiz.idx + 1, total)) + '</span><span>' + esc(S().quizBrand) + '</span></div>' +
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
    var M = S().resultMsgs;
    var msg;
    if (score === total) msg = M.perfect;
    else if (score === total - 1) msg = M.almost;
    else if (score >= total - 2) msg = M.good;
    else msg = M.start;

    var wrong = [];
    var items = quiz.qs.map(function (q, i) {
      var a = quiz.answers[i];
      var chosenText = a && q.opts[a.chosen] ? q.opts[a.chosen].text : '';
      var rightText = q.opts[q.answerPos] ? q.opts[q.answerPos].text : '';
      var ok = a && a.correct;
      if (!ok) wrong.push(q.symptom);
      var symTitle = byId[q.symptom] ? symView(byId[q.symptom]).title : S().symFallback;
      return '<div class="result-item ' + (ok ? 'right' : 'wrong') + '">' +
        '<p class="ri-q">' + (ok ? '✓' : '✗') + ' ' + (i + 1) + '. ' + esc(q.q) + '</p>' +
        (ok ? '' : '<p class="ri-line"><b>' + esc(S().quizYourAnswer) + '</b> ' + esc(LETTERS[a ? a.chosen : 0]) + '. ' + esc(chosenText) + '</p>') +
        '<p class="ri-line"><b>' + esc(S().quizAnswer) + '</b> ' + esc(LETTERS[q.answerPos]) + '. ' + esc(rightText) + '</p>' +
        '<p class="ri-e">' + esc(q.explain) + '</p>' +
        (ok ? '' : '<button type="button" class="btn line small" data-open="' + q.symptom + '">' + esc(S().quizPracticeLink(symTitle)) + '</button>') +
        '</div>';
    }).join('');

    var cta;
    if (wrong.length) {
      cta = '<button type="button" class="btn primary" id="practiceWrong">' + esc(S().quizPracticeWrong(wrong.length)) + '</button>' +
            '<button type="button" class="btn line" id="quizRetry">' + esc(S().quizRetry) + '</button>';
    } else {
      cta = '<button type="button" class="btn primary" id="goSymptoms">' + esc(S().quizGoSymptoms) + '</button>' +
            '<button type="button" class="btn line" id="quizRetry">' + esc(S().quizRetry) + '</button>';
    }

    el.quizBody.innerHTML =
      '<div class="result-head">' +
        '<div class="score-ring" style="--p:' + pct + '" role="img" aria-label="' + esc(S().quizResultAria(score, total)) + '"><span>' + score + '/' + total + '</span></div>' +
        '<div class="result-msg"><h3>' + esc(msg[0]) + '</h3><p>' + esc(msg[1]) + '</p></div>' +
      '</div>' +
      '<div class="result-list">' + items + '</div>' +
      '<div class="result-cta">' + cta + '</div>';
    el.quizBody.dataset.wrongFirst = wrong.length ? wrong[0] : '';
    try { el.quizBody.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
  }

  /* ---------- 언어 적용 ---------- */
  function applyLangDoc() {
    document.documentElement.setAttribute('data-lang', LANG);
    document.documentElement.lang = (LANG === 'en') ? 'en' : 'ko';
    document.title = TITLE[LANG] || TITLE.ko;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', DESC[LANG] || DESC.ko);
    if (el.langSwitch) {
      var btns = el.langSwitch.querySelectorAll('button[data-lang]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-lang') === LANG ? 'true' : 'false');
      }
    }
  }

  function renderAll(keepSheet) {
    renderChannels();
    renderDaily();
    renderTabs();
    renderCards();
    renderRecord();
    renderRound();
    renderQuizIdle();
    if (keepSheet && currentId) openSymptom(currentId);
    else if (keepSheet) closeSheet();
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'ko') return;
    if (lang === LANG) { applyLangDoc(); return; }
    LANG = lang;
    writePref(LKEY, LANG);
    applyLangDoc();
    renderAll(true);
  }

  /* ---------- 이벤트 연결 ---------- */
  function bind() {
    applyLangDoc();
    renderAll(false);

    if (el.langSwitch) {
      el.langSwitch.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('button[data-lang]') : null;
        if (b) setLang(b.getAttribute('data-lang'));
      });
    }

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
