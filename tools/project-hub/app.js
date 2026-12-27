/* 프로젝트 허브 보드 — 앱 로직 (정적 공개판, 서버 없음)
 * 저장(localStorage — 메모 하나에 키 하나): pb.note.<projectId>.<id> = JSON {id, title, memo, at}
 * 화면 상태(선택한 프로젝트)는 저장하지 않는다.
 * 테스트 훅: window.__HUB_NOW__ (ISO 시각 고정) · window.__hubState · window.__hubRender
 */
(function () {
  'use strict';

  var DATA = window.PROJECT_HUB || { meta: {}, projects: [] };
  var META = DATA.meta || {};
  var PROJECTS = DATA.projects || [];
  var P_BY_ID = {};
  for (var pi = 0; pi < PROJECTS.length; pi++) P_BY_ID[PROJECTS[pi].id] = PROJECTS[pi];

  var KEY_NOTE = 'pb.note.';
  var KST = 9 * 3600000;
  var state = { project: PROJECTS.length ? PROJECTS[0].id : '' };

  /* ── 저장소 ── */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function lsKeys() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k) out.push(k);
      }
    } catch (e) { /* ignore */ }
    return out;
  }

  /* ── 시각 ── */
  function nowMs() {
    if (window.__HUB_NOW__) {
      var t = Date.parse(window.__HUB_NOW__);
      if (!isNaN(t)) return t;
    }
    return new Date().getTime();
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function fmtAt(ms) {
    if (typeof ms !== 'number' || !isFinite(ms)) return '';
    var d = new Date(ms + KST);
    return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()) + ' ' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
  }

  /* ── 글자 도구 ── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ── 메모 ── */
  function notesOf(pid) {
    var prefix = KEY_NOTE + pid + '.';
    var keys = lsKeys();
    var out = [];
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].indexOf(prefix) !== 0) continue;
      var raw = lsGet(keys[i]);
      if (!raw) continue;
      try {
        var n = JSON.parse(raw);
        if (!n || typeof n !== 'object' || !n.title) continue;
        out.push({ key: keys[i], id: n.id || keys[i].slice(prefix.length), title: String(n.title), memo: n.memo ? String(n.memo) : '', at: n.at });
      } catch (e) { /* 깨진 값은 건너뜀 */ }
    }
    out.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    return out;
  }
  function nextNoteKey(pid) {
    var base = KEY_NOTE + pid + '.' + nowMs();
    var key = base, k = 1;
    while (lsGet(key) !== null) { key = base + '_' + (k++); }
    return key;
  }
  function addNote(pid, title, memo) {
    var t = String(title == null ? '' : title).trim();
    var m = String(memo == null ? '' : memo).trim();
    if (!t || !P_BY_ID[pid]) return null;
    var key = nextNoteKey(pid);
    var obj = { id: key.slice((KEY_NOTE + pid + '.').length), title: t, memo: m, at: nowMs() };
    lsSet(key, JSON.stringify(obj));
    return key;
  }

  /* ── 토스트 · 복사 ── */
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
        toast('복사했어요 · ' + text);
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
    toast(done ? ('복사했어요 · ' + text) : ('복사가 막혀 있으면 길게 눌러 선택하세요 · ' + text));
  }

  /* ── 그리기 ── */
  function renderAsOf() {
    var el = document.getElementById('asOf');
    if (el) {
      el.textContent = (META.asOf || '') + ' · 프로젝트 ' + PROJECTS.length + '개 · 원래 항목 ' + (META.excluded || 0) +
        '건(공개 0 · 비공개 제외 ' + (META.excluded || 0) + '건)';
    }
  }
  function renderNotice() {
    var el = document.getElementById('notice');
    if (el) el.textContent = META.notice || '';
  }
  function renderTabs() {
    var el = document.getElementById('tabs');
    if (!el) return;
    var h = '';
    for (var i = 0; i < PROJECTS.length; i++) {
      var p = PROJECTS[i];
      var on = p.id === state.project;
      h += '<button type="button" role="tab" class="ptab' + (on ? ' on' : '') + '" id="ptab-' + esc(p.id) + '" data-act="tab" data-id="' + esc(p.id) +
        '" aria-selected="' + on + '" aria-controls="pcard">' +
        '<span class="pi" aria-hidden="true">' + esc(p.icon || '') + '</span>' +
        '<span class="pn">' + esc(p.name) + '</span>' +
        '<span class="pc" aria-label="항목 수">' + (p.items || 0) + '</span></button>';
    }
    el.innerHTML = h;
  }
  function renderCard() {
    var el = document.getElementById('pcard');
    if (!el) return;
    var p = P_BY_ID[state.project];
    if (!p) { el.innerHTML = ''; return; }
    var pub = p.publicItems || [];
    var h = '<article class="p" id="proj-' + esc(p.id) + '">' +
      '<div class="p-head">' +
        '<span class="p-ico" aria-hidden="true">' + esc(p.icon || '') + '</span>' +
        '<div class="p-head-b"><h2 class="p-name">' + esc(p.name) + '</h2><p class="p-desc">' + esc(p.desc || '') + '</p></div>' +
      '</div>' +
      '<ul class="p-stats">' +
        '<li><b>' + pub.length + '</b><span>공개 항목</span></li>' +
        '<li><b>' + (p.items || 0) + '</b><span>원래 항목</span></li>' +
        '<li><b>' + (p.excluded != null ? p.excluded : (p.items || 0)) + '</b><span>비공개 제외</span></li>' +
      '</ul>';
    if (pub.length) {
      h += '<ul class="p-public">';
      for (var i = 0; i < pub.length; i++) h += '<li>' + esc(pub[i].title || '') + '</li>';
      h += '</ul>';
    }
    h += '<p class="p-empty">이 프로젝트의 항목 <b>' + (p.items || 0) + '건</b>은 모두 개인 기록이 섞여 있어 공개판에서 내용을 뺐어요.</p>' +
      '<p class="p-gone">비공개 항목 ' + (p.excluded != null ? p.excluded : (p.items || 0)) + '건 제외</p>' +
      '</article>';
    el.innerHTML = h;
  }
  function renderNotes() {
    var el = document.getElementById('noteList');
    if (!el) return;
    var notes = notesOf(state.project);
    var h = '';
    for (var i = 0; i < notes.length; i++) {
      var n = notes[i];
      h += '<li class="note" id="note-' + esc(n.id) + '">' +
        '<div class="n-b"><b class="n-t">' + esc(n.title) + '</b>' +
          (n.memo ? '<p class="n-m">' + esc(n.memo) + '</p>' : '') +
          '<span class="n-at">' + esc(fmtAt(n.at)) + '</span></div>' +
        '<div class="n-a">' +
          '<button type="button" class="ibtn" data-act="ncopy" data-key="' + esc(n.key) + '" aria-label="' + esc(n.title) + ' 복사">복사</button>' +
          '<button type="button" class="ibtn del" data-act="ndel" data-key="' + esc(n.key) + '" aria-label="' + esc(n.title) + ' 삭제">삭제</button>' +
        '</div></li>';
    }
    el.innerHTML = h;
    var em = document.getElementById('noteEmpty');
    if (em) em.hidden = notes.length > 0;
  }
  function renderAll() {
    renderAsOf();
    renderNotice();
    renderTabs();
    renderCard();
    renderNotes();
  }

  /* ── 조작 ── */
  function findNote(key) {
    var notes = notesOf(state.project);
    for (var i = 0; i < notes.length; i++) if (notes[i].key === key) return notes[i];
    return null;
  }

  function onClick(e) {
    var t = e && e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'tab') {
      var id = t.getAttribute('data-id');
      if (!P_BY_ID[id] || id === state.project) return;
      state.project = id;
      renderTabs(); renderCard(); renderNotes();
    } else if (act === 'ndel') {
      var key = t.getAttribute('data-key');
      if (key && key.indexOf(KEY_NOTE + state.project + '.') === 0) {
        lsDel(key);
        renderNotes();
        toast('메모를 지웠어요');
      }
    } else if (act === 'ncopy') {
      var k2 = t.getAttribute('data-key');
      var n = k2 ? findNote(k2) : null;
      if (n) copyText(n.title + (n.memo ? '\n' + n.memo : ''));
    }
  }

  function onSubmit(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    var ti = document.getElementById('noteTitle');
    var me = document.getElementById('noteMemo');
    var err = document.getElementById('noteErr');
    var title = ti ? String(ti.value || '') : '';
    var memo = me ? String(me.value || '') : '';
    if (!title.trim()) {
      if (err) { err.textContent = '제목을 입력해 주세요.'; err.hidden = false; }
      if (ti && ti.focus) ti.focus();
      return;
    }
    if (err) { err.textContent = ''; err.hidden = true; }
    var key = addNote(state.project, title, memo);
    if (!key) return;
    if (ti) ti.value = '';
    if (me) me.value = '';
    renderNotes();
    toast('메모를 추가했어요');
  }

  function init() {
    var form = document.getElementById('noteForm');
    if (form && form.addEventListener) form.addEventListener('submit', onSubmit);
    document.addEventListener('click', onClick);
    renderAll();
    window.__hubState = state;
    window.__hubRender = renderAll;
    window.__hubNotes = notesOf;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
