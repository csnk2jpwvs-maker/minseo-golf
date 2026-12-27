/* 대전 소형 오피스텔 경매 보드 — 앱 로직 (정적 미니앱, 서버 없음)
 * 저장: localStorage
 *   auction.star.<id>     "1"  관심 표시 (물건별 키)
 *   auction.chk.<id>.<i>  "1"  확인할 것 체크 (물건·항목별 키)
 * 화면 상태(필터·정렬·펼친 카드·계산기 입력)는 저장하지 않고, 새로 열면 기본값으로 돌아간다.
 * 테스트 hooks: window.AUCTION_NOW ([Y,M,D,h,m]) · window.__auctionRender · window.__auctionState
 */
(function () {
  'use strict';

  var DATA = window.AUCTION_DATA || { meta: {}, items: [], glossary: [] };
  var META = DATA.meta || {};
  var ITEMS = DATA.items || [];
  var GLOSS = DATA.glossary || [];
  var BY_ID = {};
  for (var bi = 0; bi < ITEMS.length; bi++) BY_ID[ITEMS[bi].id] = ITEMS[bi];

  var KEY_STAR = 'auction.star.';
  var KEY_CHK = 'auction.chk.';

  var FILTERS = [
    { v: 'all', label: '전체' },
    { v: 'match', label: '조건 충족' },
    { v: 'near', label: '근접' },
    { v: 'exclude', label: '제외(상가)' }
  ];
  var SORTS = [
    { v: 'date', label: '매각기일 임박순' },
    { v: 'price', label: '최저가 낮은순' },
    { v: 'discount', label: '할인 많은순' }
  ];
  var RISK_LABEL = { yes: '인수 권리 있음', none: '인수 권리 없음', caution: '주의', unknown: '미확인' };
  var STATUS_LABEL = { match: '조건 충족', near: '근접', exclude: '제외(상가)' };
  var LV_LABEL = { basic: '기본', check: '확인', danger: '위험' };
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  var DEFAULTS = { repair: 100, furniture: 300, deposit: 0, rent: 80, vacancy: 10, mgmt: 9 };
  var INPUT_MAP = {
    cBid: 'bid', cExtra: 'extra', cTax: 'taxRate', cRepair: 'repair', cFurn: 'furniture',
    cDeposit: 'deposit', cRent: 'rent', cVacancy: 'vacancy', cMgmt: 'mgmt'
  };

  /* ── 저장소 ── */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function isStar(id) { return lsGet(KEY_STAR + id) === '1'; }
  function isChk(id, i) { return lsGet(KEY_CHK + id + '.' + i) === '1'; }

  /* ── 숫자·날짜 도구 ── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function num(n) {
    if (n == null || !isFinite(n)) return '—';
    var neg = n < 0;
    var r = Math.round(Math.abs(n) * 10) / 10;
    var p = String(r).split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + p.join('.');
  }
  /* 전용면적처럼 소수 둘째 자리까지 있는 값 */
  function numA(n) {
    if (n == null || !isFinite(n)) return '—';
    var p = String(Math.round(Math.abs(n) * 100) / 100).split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (n < 0 ? '-' : '') + p.join('.');
  }
  /* 금액(만 원) → "1억 1,800만 원" */
  function won(man) {
    if (man == null || !isFinite(man)) return '—';
    var neg = man < 0;
    var v = Math.round(Math.abs(man) * 10) / 10;
    var eok = Math.floor(v / 10000);
    var rest = Math.round((v - eok * 10000) * 10) / 10;
    var s;
    if (eok > 0) {
      s = num(eok) + '억';
      if (rest > 0) s += ' ' + num(rest) + '만';
    } else {
      s = num(rest) + '만';
    }
    return (neg ? '-' : '') + s + ' 원';
  }
  /* 금액(만 원) → "1억 1,800만" (카드용 짧은 표기) */
  function wan(man) {
    if (man == null || !isFinite(man)) return '미확인';
    var v = Math.round(Math.abs(man) * 10) / 10;
    var eok = Math.floor(v / 10000);
    var rest = Math.round((v - eok * 10000) * 10) / 10;
    if (eok > 0) return num(eok) + '억' + (rest > 0 ? ' ' + num(rest) + '만' : '');
    return num(rest) + '만';
  }
  function rawNum(v) { return String(Math.round((+v || 0) * 100) / 100); }
  function clampNum(x) {
    var v = parseFloat(String(x == null ? '' : x).replace(/,/g, ''));
    if (!isFinite(v) || v < 0) return 0;
    return v;
  }

  function nowDate() {
    var o = window.AUCTION_NOW;
    if (o && typeof o === 'object' && o.length >= 5) {
      return new Date(o[0], o[1] - 1, o[2], o[3] || 0, o[4] || 0, o[5] || 0, 0);
    }
    return new Date();
  }
  function parseDay(ds) {
    var p = String(ds).split('-');
    return new Date(+p[0], +p[1] - 1, +p[2], 0, 0, 0, 0);
  }
  function parseAt(ds, ts) {
    var p = String(ds).split('-');
    var q = ts ? String(ts).split(':') : [10, 0];
    return new Date(+p[0], +p[1] - 1, +p[2], +q[0], +q[1], 0, 0);
  }
  function toDS(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function dayDiff(ds, now) {
    var a = parseDay(ds).getTime();
    var b = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    return Math.round((a - b) / 86400000);
  }
  function fmtDate(ds, withYear) {
    if (!ds) return '';
    var d = parseDay(ds);
    var m = d.getMonth() + 1, dd = d.getDate();
    var s = m + '/' + dd + '(' + WD[d.getDay()] + ')';
    return withYear ? d.getFullYear() + '-' + pad2(m) + '-' + pad2(dd) + '(' + WD[d.getDay()] + ')' : s;
  }
  function sameYear(ds, now) { return String(ds).slice(0, 4) === String(now.getFullYear()); }
  function fmtFull(ds, ts) {
    return ds + '(' + WD[parseDay(ds).getDay()] + ')' + (ts ? ' ' + ts : '');
  }
  function nextScan(now) {
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 17, 30, 0, 0);
    var add = (3 - d.getDay() + 7) % 7; /* 다음 수요일까지 */
    d.setDate(d.getDate() + add);
    if (d.getTime() <= now.getTime()) d.setDate(d.getDate() + 7);
    return d;
  }
  function ddayInfo(it, now) {
    if (it.closed) return { cls: 'd-done', label: '낙찰 완료' };
    if (!it.date) return { cls: 'd-none', label: '기일 미정' };
    var dd = dayDiff(it.date, now);
    if (dd < 0) return { cls: 'd-past', label: 'D+' + (-dd) + ' 지남' };
    if (dd === 0) return { cls: 'd-red', label: 'D-DAY' };
    return { cls: dd <= 7 ? 'd-gold' : 'd-blue', label: 'D-' + dd };
  }

  /* ── 계산기 ── */
  function defaultCalcProp() {
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i].status === 'match' && !ITEMS[i].base) return ITEMS[i];
    }
    return ITEMS[0] || null;
  }
  function calcFrom(it, keepAssumptions) {
    var prev = keepAssumptions ? state.calc : {};
    return {
      propId: it ? it.id : '',
      bid: it && it.minPrice != null ? it.minPrice : (keepAssumptions ? (prev.bid || 0) : 0),
      extra: it ? (it.extra != null ? it.extra : 0) : (keepAssumptions ? (prev.extra || 0) : 0),
      taxRate: it ? (it.taxRate != null ? it.taxRate : 4.6) : (keepAssumptions ? (prev.taxRate || 4.6) : 4.6),
      repair: keepAssumptions && prev.repair != null ? prev.repair : DEFAULTS.repair,
      furniture: keepAssumptions && prev.furniture != null ? prev.furniture : DEFAULTS.furniture,
      deposit: keepAssumptions && prev.deposit != null ? prev.deposit : DEFAULTS.deposit,
      rent: keepAssumptions && prev.rent != null ? prev.rent : DEFAULTS.rent,
      vacancy: keepAssumptions && prev.vacancy != null ? prev.vacancy : DEFAULTS.vacancy,
      mgmt: keepAssumptions && prev.mgmt != null ? prev.mgmt : DEFAULTS.mgmt
    };
  }
  function computeCalc() {
    var c = state.calc;
    var bid = clampNum(c.bid), extra = clampNum(c.extra), tax = clampNum(c.taxRate);
    var repair = clampNum(c.repair), furn = clampNum(c.furniture), dep = clampNum(c.deposit);
    var rent = clampNum(c.rent), vac = Math.min(100, clampNum(c.vacancy)), mgmt = clampNum(c.mgmt);
    var fee = bid * tax / 100;
    var total = bid + extra + fee + repair + furn - dep;
    var monthly = rent * (1 - vac / 100) - mgmt;
    var annual = monthly * 12;
    return {
      bid: bid, extra: extra, tax: tax, repair: repair, furn: furn, dep: dep,
      rent: rent, vac: vac, mgmt: mgmt, fee: fee,
      total: total, monthly: monthly, annual: annual,
      yieldPct: total > 0 ? annual / total * 100 : 0,
      payback: annual > 0 ? total / annual : 0
    };
  }

  var state = {
    filter: 'all', sort: 'date', starredOnly: false,
    openId: '', gOpen: false,
    calc: calcFrom(defaultCalcProp(), false),
    focusKey: ''
  };

  /* ── 목록·정렬 ── */
  function countBy(v) {
    var n = 0;
    for (var i = 0; i < ITEMS.length; i++) {
      if (v === 'all' || ITEMS[i].status === v) n++;
    }
    return n;
  }
  function countMatchNew() {
    var n = 0;
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i].status === 'match' && !ITEMS[i].base) n++;
    }
    return n;
  }
  function dateGroup(it, now) {
    if (it.closed) return 3;
    if (!it.date) return 2;
    return dayDiff(it.date, now) < 0 ? 1 : 0;
  }
  function cmpAt(a, b) {
    var ta = a.date ? parseAt(a.date, a.time).getTime() : 0;
    var tb = b.date ? parseAt(b.date, b.time).getTime() : 0;
    return ta - tb;
  }
  function sortItems(list, now) {
    var wrapped = [];
    for (var i = 0; i < list.length; i++) wrapped.push({ it: list[i], i: i });
    wrapped.sort(function (A, B) {
      var a = A.it, b = B.it;
      var d = 0;
      if (state.sort === 'price') {
        d = a.minPrice - b.minPrice;
        if (d === 0) d = cmpAt(a, b);
      } else if (state.sort === 'discount') {
        d = a.ratio - b.ratio;
        if (d === 0) d = a.minPrice - b.minPrice;
      } else {
        var ga = dateGroup(a, now), gb = dateGroup(b, now);
        if (ga !== gb) d = ga - gb;
        else if (ga === 0) d = cmpAt(a, b);
        else if (ga === 1) d = cmpAt(b, a);
      }
      return d !== 0 ? d : (A.i - B.i);
    });
    var out = [];
    for (var j = 0; j < wrapped.length; j++) out.push(wrapped[j].it);
    return out;
  }
  function visibleItems(now) {
    var out = [];
    for (var i = 0; i < ITEMS.length; i++) {
      var it = ITEMS[i];
      if (state.filter !== 'all' && it.status !== state.filter) continue;
      if (state.starredOnly && !isStar(it.id)) continue;
      out.push(it);
    }
    return sortItems(out, now);
  }
  function nearestAuction(now) {
    var best = null, bt = Infinity;
    for (var i = 0; i < ITEMS.length; i++) {
      var it = ITEMS[i];
      if (it.closed || !it.date) continue;
      if (dayDiff(it.date, now) < 0) continue;
      var t = parseAt(it.date, it.time).getTime();
      if (t < bt) { bt = t; best = it; }
    }
    return best;
  }
  function filterLabel(v) {
    for (var i = 0; i < FILTERS.length; i++) if (FILTERS[i].v === v) return FILTERS[i].label;
    return '';
  }
  function sortLabel(v) {
    for (var i = 0; i < SORTS.length; i++) if (SORTS[i].v === v) return SORTS[i].label;
    return '';
  }

  /* ── 화면 조각 ── */
  function starSvg(on, size) {
    var s = size || 22;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17.1 6.6 20l1.1-6.1L3.2 9.6l6.1-.8z" ' +
      (on ? 'fill="currentColor" stroke="currentColor"' : 'fill="none" stroke="currentColor"') +
      ' stroke-width="1.7" stroke-linejoin="round"/></svg>';
  }
  function checkSvg(size) {
    var s = size || 14;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function mastHTML(now) {
    var ns = nextScan(now);
    var d = dayDiff(toDS(ns), now);
    var nsD = d <= 0 ? '오늘 17:30' : 'D-' + d;
    return '<header class="mast">' +
      '<h1 class="mast-title">대전 소형 오피스텔 경매 보드</h1>' +
      '<p class="mast-sub">기준: ' + esc(META.scanLabel || '') + ' 스캔 스냅샷 · 정적 공개판</p>' +
      '<p class="mast-cond">모니터링 조건: ' + esc(META.conditions || '') + '</p>' +
      '<div class="mast-chips">' +
      '<span class="chip chip-scan"><span class="chip-k">기준 스캔</span> <b>' + esc(META.scanLabel || '') + '</b></span>' +
        '<span class="chip chip-goal">모의입찰·시세 감각용 참고 보드</span>' +
      '</div>' +
    '</header>';
  }

  function summaryHTML(now) {
    var cells = '';
    for (var i = 0; i < FILTERS.length; i++) {
      var f = FILTERS[i];
      var on = state.filter === f.v;
      cells += '<button type="button" class="sum-cell sum-' + f.v + (on ? ' on' : '') + '" data-act="filter" data-v="' + f.v + '" aria-pressed="' + on + '" data-focus="sum-' + f.v + '">' +
        '<b class="sum-n">' + countBy(f.v) + '</b><span class="sum-l">' + esc(f.label) + '</span></button>';
    }
    var na = nearestAuction(now);
    var chip;
    if (na) {
      var d = ddayInfo(na, now);
      chip = '<button type="button" class="next-auc" data-act="goto" data-id="' + esc(na.id) + '" data-focus="next-auc">' +
        '<span class="na-l"><span class="na-k">가장 임박한 매각기일</span>' +
        '<span class="na-t">' + esc(fmtDate(na.date, !sameYear(na.date, now))) + (na.time ? ' ' + esc(na.time) : '') + ' · ' + esc(na.caseNo) + ' [' + na.seq + ']</span></span>' +
        '<span class="ddl ' + d.cls + '">' + esc(d.label) + '</span>' +
      '</button>';
    } else {
      chip = '<div class="next-auc next-none"><span class="na-l"><span class="na-k">가장 임박한 매각기일</span>' +
        '<span class="na-t">예정된 기일 없음 — 새 기일은 법원경매정보에서 확인</span></span></div>';
    }
    return '<section class="panel summary" aria-label="요약">' +
      '<div class="sum-grid">' + cells + '</div>' +
      '<p class="sum-sub">조건 충족 ' + countBy('match') + '건 중 신규 ' + countMatchNew() + ' · 기준 사례 ' + (countBy('match') - countMatchNew()) + '</p>' +
      chip +
    '</section>';
  }

  function controlsHTML() {
    var tabs = '';
    for (var i = 0; i < FILTERS.length; i++) {
      var f = FILTERS[i], on = state.filter === f.v;
      tabs += '<button type="button" class="tab' + (on ? ' on' : '') + '" data-act="filter" data-v="' + f.v + '" aria-pressed="' + on + '" data-focus="tab-' + f.v + '">' +
        esc(f.label) + ' <span class="tab-n">' + countBy(f.v) + '</span></button>';
    }
    var opts = '';
    for (var j = 0; j < SORTS.length; j++) {
      opts += '<option value="' + SORTS[j].v + '"' + (state.sort === SORTS[j].v ? ' selected' : '') + '>' + esc(SORTS[j].label) + '</option>';
    }
    var so = state.starredOnly;
    return '<section class="controls" aria-label="필터와 정렬">' +
      '<div class="tabs" role="group" aria-label="상태 필터">' + tabs + '</div>' +
      '<div class="sortrow">' +
        '<label class="sel-wrap"><span class="sr-only">정렬</span>' +
          '<select id="sortSel" class="sel" data-focus="sortSel" aria-label="정렬">' + opts + '</select>' +
          '<span class="sel-chev" aria-hidden="true">▾</span></label>' +
        '<button type="button" class="staronly' + (so ? ' on' : '') + '" data-act="staronly" aria-pressed="' + so + '" data-focus="staronly">' +
          starSvg(so, 15) + '<span>관심만 보기</span></button>' +
      '</div>' +
    '</section>';
  }

  function fmtArea(it) {
    return numA(it.area) + '㎡ (' + num(it.pyeong) + '평' + (it.pyeongEst ? ' 환산' : '') + ')';
  }

  function checksHTML(it) {
    var html = '';
    var done = 0;
    for (var i = 0; i < it.checks.length; i++) {
      var on = isChk(it.id, i);
      if (on) done++;
      html += '<button type="button" class="chk' + (on ? ' on' : '') + '" data-act="chk" data-id="' + esc(it.id) + '" data-i="' + i + '" aria-pressed="' + on + '" data-focus="chk-' + esc(it.id) + '-' + i + '">' +
        '<span class="chk-box" aria-hidden="true">' + (on ? checkSvg(14) : '') + '</span>' +
        '<span class="chk-t">' + esc(it.checks[i]) + '</span>' +
      '</button>';
    }
    return { html: html, done: done };
  }

  function factsHTML(it) {
    var rows = [];
    rows.push(['물건 번호', it.caseNo + ' [' + it.seq + ']']);
    rows.push(['소재지', it.addr]);
    rows.push(['용도', it.kind || '미확인']);
    rows.push(['준공', it.built ? it.built + '년' : '미확인']);
    rows.push(['전용면적', fmtArea(it)]);
    rows.push(['유찰', it.fails + '회' + (it.failNote ? ' (' + it.failNote + ')' : '')]);
    rows.push(['감정가', it.appraisal != null ? won(it.appraisal) : '미확인']);
    rows.push(['최저가', won(it.minPrice) + ' (감정가의 ' + num(it.ratio) + '%)']);
    rows.push(['입찰보증금', it.bidDeposit || '미확인']);
    rows.push(['매각기일', it.date ? fmtFull(it.date, it.time) : (it.result || '미정')]);
    if (it.place) rows.push(['매각장소', it.place]);
    if (it.decision) rows.push(['매각결정일', fmtFull(it.decision, null)]);
    if (it.result && it.date) rows.push(['결과', it.result]);
    if (it.gap) rows.push(['어긋난 조건', it.gap]);
    if (it.market) rows.push(['시세 참고', it.market]);
    rows.push(['한 줄 판정', it.verdict]);
    var h = '<dl class="facts">';
    for (var i = 0; i < rows.length; i++) {
      h += '<div class="frow"><dt>' + esc(rows[i][0]) + '</dt><dd>' + esc(rows[i][1]) + '</dd></div>';
    }
    return h + '</dl>';
  }

  function cardHTML(it, now) {
    var isOpen = state.openId === it.id;
    var st = isStar(it.id);
    var d = ddayInfo(it, now);
    var badges = '<span class="badge b-' + it.status + '">' + esc(STATUS_LABEL[it.status] || '') + '</span>';
    if (it.base) badges += '<span class="badge b-base">기준 사례</span>';
    if (it.gap) badges += '<span class="badge b-gap">' + esc(it.gap) + '</span>';
    badges += '<span class="badge risk r-' + it.risk + '">' + esc(RISK_LABEL[it.risk] || '미확인') + '</span>';

    var dateTxt;
    if (it.closed) dateTxt = fmtDate(it.date, true) + ' 낙찰';
    else if (!it.date) dateTxt = '새 기일 미정';
    else {
      dateTxt = '매각 ' + fmtDate(it.date, !sameYear(it.date, now)) + (it.time ? ' ' + it.time : '');
      if (dayDiff(it.date, now) < 0) dateTxt += ' · 기일 지남(결과 미확인)';
    }
    var spec = fmtArea(it) + ' · ' + esc(it.kind || '용도 미확인') + (it.built ? ' · ' + it.built + '년 준공' : '');
    var priceRow = '<span class="c-price">' +
      '<span class="c-app">감정가 <b>' + wan(it.appraisal) + '</b></span>' +
      '<span class="c-arr" aria-hidden="true">→</span>' +
      '<span class="c-min">최저가 <b>' + won(it.minPrice) + '</b></span>' +
      '<span class="c-ratio">감정가의 ' + num(it.ratio) + '% · ' + num(100 - it.ratio) + '% 할인</span>' +
    '</span>';

    return '<li class="deal st-' + it.status + (isOpen ? ' is-open' : '') + (st ? ' is-star' : '') + '" id="deal-' + esc(it.id) + '" data-id="' + esc(it.id) + '">' +
      '<article class="card">' +
        '<div class="card-head">' +
          '<div class="ch-left">' +
            '<span class="c-case">' + esc(it.caseNo) + ' <span class="c-seq">[' + it.seq + ']</span></span>' +
            '<span class="ddl ' + d.cls + '">' + esc(d.label) + '</span>' +
          '</div>' +
          '<button type="button" class="star' + (st ? ' on' : '') + '" data-act="star" data-id="' + esc(it.id) + '" aria-pressed="' + st + '" aria-label="' + esc(it.caseNo + ' [' + it.seq + ']') + ' 관심 표시" data-focus="star-' + esc(it.id) + '">' + starSvg(st, 22) + '</button>' +
        '</div>' +
        '<button type="button" class="card-main" data-act="toggle" data-id="' + esc(it.id) + '" aria-expanded="' + isOpen + '" data-focus="toggle-' + esc(it.id) + '">' +
          '<span class="c-badges">' + badges + '</span>' +
          '<span class="c-addr">' + esc(it.addr) + '</span>' +
          '<span class="c-spec">' + spec + '</span>' +
          priceRow +
          '<span class="c-date">' + esc(dateTxt) + '</span>' +
          '<span class="c-memo">' + esc(it.memo) + '</span>' +
          '<span class="c-more">' + (isOpen ? '상세 접기' : '권리 분석·확인할 것') + ' <span class="chev" aria-hidden="true">▾</span></span>' +
        '</button>' +
        (isOpen ? detailHTML(it) : '') +
      '</article>' +
    '</li>';
  }

  function detailHTML(it) {
    var rights = '';
    for (var i = 0; i < it.rights.length; i++) rights += '<li>' + esc(it.rights[i]) + '</li>';

    var cost;
    if (it.extra != null && it.extra > 0 && it.minPrice != null) {
      cost = '<div class="cost-main"><span class="cost-k">최저가 낙찰 시 약</span><b class="cost-v">' + won(it.minPrice + it.extra) + '</b></div>' +
        '<p class="cost-f">' + esc(it.extraNote || '') + '</p>' +
        '<p class="cost-fine">낙찰가 + 인수 보증금 기준 · 배당 결과에 따라 잔액이 달라지는 추정치예요. 취득세·수리비는 별도.</p>';
    } else if (it.extra === 0) {
      cost = '<div class="cost-main"><span class="cost-k">추가 인수 부담</span><b class="cost-v">없음</b></div>' +
        '<p class="cost-f">' + esc(it.extraNote || '') + '</p>';
    } else {
      cost = '<div class="cost-main"><span class="cost-k">추가 인수 부담</span><b class="cost-v">미확인</b></div>' +
        '<p class="cost-f">' + esc(it.extraNote || '') + '</p>';
    }

    var chk = checksHTML(it);
    return '<div class="detail">' +
      '<section class="d-block">' +
        '<h4 class="d-h">권리 분석</h4>' +
        '<p class="d-risk r-' + it.risk + '">' + esc(RISK_LABEL[it.risk] || '미확인') + ' · ' + esc(it.riskNote) + '</p>' +
        '<ul class="d-list">' + rights + '</ul>' +
      '</section>' +
      '<section class="d-block costbox">' +
        '<h4 class="d-h">실질 취득원가 힌트</h4>' + cost +
      '</section>' +
      '<section class="d-block">' +
        '<h4 class="d-h">물건 정보</h4>' + factsHTML(it) +
      '</section>' +
      '<section class="d-block">' +
        '<h4 class="d-h"><span>확인할 것</span><span class="d-count">' + chk.done + '/' + it.checks.length + '</span></h4>' +
        '<div class="checks">' + chk.html + '</div>' +
      '</section>' +
      '<button type="button" class="calc-jump" data-act="calcjump" data-id="' + esc(it.id) + '" data-focus="calcjump-' + esc(it.id) + '">이 물건으로 수익 계산기 채우기</button>' +
    '</div>';
  }

  function listHTML(now) {
    var list = visibleItems(now);
    var head = '<p class="res-line">' + esc(filterLabel(state.filter)) + ' ' + list.length + '건 · ' + esc(sortLabel(state.sort)) + (state.starredOnly ? ' · 관심 표시만' : '') + '</p>';
    if (!list.length) {
      return head + '<div class="empty">' +
        (state.starredOnly ? '관심 표시한 물건이 없어요. 카드 오른쪽 ☆를 눌러 표시할 수 있어요.' : '이 필터에 해당하는 물건이 없어요.') +
        '<br><button type="button" data-act="clear">필터 초기화</button></div>';
    }
    var items = '';
    for (var i = 0; i < list.length; i++) items += cardHTML(list[i], now);
    return head + '<ul class="cards" id="cards">' + items + '</ul>';
  }

  function inputField(id, label, unit, key) {
    return '<label class="field" for="' + id + '"><span class="f-k">' + esc(label) + ' <em>' + esc(unit) + '</em></span>' +
      '<input id="' + id + '" class="in" type="number" inputmode="decimal" min="0" step="any" autocomplete="off" value="' + rawNum(state.calc[key]) + '"></label>';
  }

  function calcOutHTML() {
    var r = computeCalc();
    var cells = [
      ['총 투입자본', r.total > 0 ? won(r.total) : '—', 'o-cap'],
      ['월 수익', won(r.monthly), r.monthly >= 0 ? 'o-good' : 'o-bad'],
      ['연 수익률', r.total > 0 ? num(r.yieldPct) + '%' : '—', r.yieldPct >= 0 ? 'o-gold' : 'o-bad'],
      ['회수기간', r.annual > 0 ? num(r.payback) + '년' : '—', 'o-cap']
    ];
    var h = '<div class="out-grid">';
    for (var i = 0; i < cells.length; i++) {
      h += '<div class="o-cell ' + cells[i][2] + '"><span class="o-k">' + cells[i][0] + '</span><b class="o-v">' + cells[i][1] + '</b></div>';
    }
    h += '</div>';
    if (r.total <= 0) {
      h += '<p class="out-note">낙찰가를 입력하면 계산돼요.</p>';
    } else if (r.annual <= 0) {
      h += '<p class="out-note">월 수익이 0 이하라 회수기간은 계산할 수 없어요.</p>';
    }
    var totalTxt = r.total > 0 ? won(r.total) : '—';
    var yieldTxt = r.total > 0 ? num(r.yieldPct) + '%' : '—';
    var pbTxt = r.annual > 0 ? num(r.payback) + '년' : '—';
    h += '<div class="formula">' +
      '<p><b>총 투입자본</b> = 낙찰가 ' + won(r.bid) + ' + 인수 보증금 ' + won(r.extra) + ' + 취득 부대비용 ' + won(r.fee) + '(낙찰가 × ' + num(r.tax) + '%) + 수리·청소 ' + won(r.repair) + ' + 가구·가전 ' + won(r.furn) + ' − 임차인 보증금 ' + won(r.dep) + ' = <span class="fv">' + totalTxt + '</span></p>' +
      '<p><b>월 수익</b> = 월세 ' + won(r.rent) + ' × (1 − 공실률 ' + num(r.vac) + '%) − 월 관리비 ' + won(r.mgmt) + ' = <span class="fv">' + won(r.monthly) + '</span></p>' +
      '<p><b>연 수익률</b> = 월 수익 ' + won(r.monthly) + ' × 12 ÷ 총 투입자본 ' + totalTxt + ' × 100 = <span class="fv">' + yieldTxt + '</span></p>' +
      '<p><b>회수기간</b> = 총 투입자본 ' + totalTxt + ' ÷ 연 수익 ' + won(r.annual) + ' = <span class="fv">' + pbTxt + '</span></p>' +
    '</div>';
    return h;
  }

  function calcHTML() {
    var c = state.calc;
    var it = c.propId ? BY_ID[c.propId] : null;
    var opts = '<option value=""' + (!it ? ' selected' : '') + '>직접 입력</option>';
    for (var i = 0; i < ITEMS.length; i++) {
      var x = ITEMS[i];
      opts += '<option value="' + esc(x.id) + '"' + (it && it.id === x.id ? ' selected' : '') + '>' + esc(x.caseNo + ' [' + x.seq + '] · 최저가 ' + won(x.minPrice)) + '</option>';
    }
    var fillDis = (!it || it.minPrice == null) ? ' disabled' : '';
    var fillTxt = (it && it.minPrice != null) ? '최저가 채우기<b>' + won(it.minPrice) + '</b>' : '최저가 채우기<b>물건 선택 필요</b>';

    return '<section class="panel calc" id="calc" aria-label="단기임대 수익 계산기">' +
      '<div class="sec-head"><h2 class="sec-h">단기임대 수익 계산기</h2><span class="est">참고용 추정</span></div>' +
      '<label class="field prop-field" for="calcProp"><span class="f-k">물건 선택 <em>고르면 낙찰가·인수 보증금·취득세율 기본값이 채워져요</em></span>' +
        '<span class="sel-wrap"><select id="calcProp" class="sel" data-focus="calcProp">' + opts + '</select><span class="sel-chev" aria-hidden="true">▾</span></span></label>' +
      '<div class="bid-row">' +
        '<label class="field field-bid" for="cBid"><span class="f-k">낙찰가 <em>만 원</em></span>' +
          '<input id="cBid" class="in" type="number" inputmode="decimal" min="0" step="any" autocomplete="off" value="' + rawNum(c.bid) + '"></label>' +
        '<button type="button" class="fillbtn" data-act="calcfill" data-focus="calcfill"' + fillDis + '>' + fillTxt + '</button>' +
      '</div>' +
      '<div class="calc-grid">' +
        inputField('cExtra', '인수 보증금', '만 원', 'extra') +
        inputField('cTax', '취득 부대비율', '%', 'taxRate') +
        inputField('cRepair', '수리·청소비', '만 원', 'repair') +
        inputField('cFurn', '가구·가전', '만 원', 'furniture') +
        inputField('cDeposit', '임차인 보증금', '만 원 (반환)', 'deposit') +
        inputField('cRent', '월세', '만 원', 'rent') +
        inputField('cVacancy', '공실률', '%', 'vacancy') +
        inputField('cMgmt', '월 관리비', '만 원 (내 부담)', 'mgmt') +
      '</div>' +
      '<div class="out" id="calcOut" aria-live="polite">' + calcOutHTML() + '</div>' +
      '<p class="fine">기본 가정: 수리·청소 100만 원(셀프 도배·줄눈·실리콘 재료 16~29만 원 + 청소 여유), 가구·가전 300만 원, 월세 80만 원, 공실률 10%, 월 관리비 9만 원(내 부담분 · 라온팰리스 약 9만 원선 참고), 임차인 보증금 0원. 모두 가정값이에요.</p>' +
      '<p class="fine">취득 부대비율 기본값: 도시형생활주택 등 주택 1.1%(1주택·6억 이하 — 취득세 1% + 지방교육세 0.1%) / 오피스텔(업무시설) 4.6%(취득세 4% + 지방교육세 0.4% + 농어촌특별세 0.2%). 등기·법무사 비용과 실제 세율(주택 수·지자체)은 별도로 확인하세요.</p>' +
      '<p class="fine">대전 둔산 단기임대 4주 시세 77~153만 원(12-22 조사), 리베라아이누리 전월세 500/42~45만 원 참고. 실제 단기임대 시세 3곳 이상과 비교하고, 이 계산기는 참고용 추정(투자 권유 아님)이에요.</p>' +
    '</section>';
  }

  function glossaryHTML() {
    var open = state.gOpen;
    var h = '<section class="panel glossary" aria-label="경매 용어 한입">' +
      '<button type="button" class="g-head" data-act="glossary" aria-expanded="' + open + '" aria-controls="gBody" data-focus="glossary">' +
        '<span class="g-title">경매 용어 한입</span><span class="g-count">' + GLOSS.length + '개 · 초보자용</span>' +
        '<span class="chev' + (open ? ' up' : '') + '" aria-hidden="true">▾</span>' +
      '</button>';
    if (open) {
      h += '<dl class="terms" id="gBody">';
      for (var i = 0; i < GLOSS.length; i++) {
        var g = GLOSS[i];
        h += '<div class="term"><dt><span class="t-n">' + esc(g.t) + '</span><span class="lv lv-' + g.lv + '">' + esc(LV_LABEL[g.lv] || '') + '</span></dt><dd>' + esc(g.d) + '</dd></div>';
      }
      h += '</dl><p class="g-foot">더 자세한 판별 공식·사례는 노션 「초보자용 경매 & 단기임대 공부 노트」에 있어요.</p>';
    }
    return h + '</section>';
  }

  function footHTML() {
    return '<footer class="foot">' +
      '<p class="foot-main">데이터: ' + esc(META.sourceLabel || '') + ' · 투자 판단은 본인 책임.</p>' +
      '<p>출처: ' + esc(META.sourceDetail || '') + '. ' + esc(META.limitNote || '') + '</p>' +
      '<p>' + esc(META.purposeNote || '') + '</p>' +
    '</footer>';
  }

  /* ── 렌더 ── */
  function restoreFocus() {
    var k = state.focusKey;
    state.focusKey = '';
    if (!k) return;
    try {
      var el = document.querySelector('[data-focus="' + k + '"]');
      if (el && typeof el.focus === 'function') el.focus({ preventScroll: true });
    } catch (e) {}
  }
  function scrollToId(id) {
    try {
      var el = document.getElementById(id);
      if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {}
  }
  function render() {
    var now = nowDate();
    var html = '<div class="wrap">' + mastHTML(now) + summaryHTML(now) + controlsHTML() +
      '<div id="listWrap">' + listHTML(now) + '</div>' + calcHTML() + glossaryHTML() + footHTML() + '</div>';
    var root = document.getElementById('screen');
    if (root) root.innerHTML = html;
    restoreFocus();
  }

  /* ── 동작 ── */
  function focusFrom(t) {
    var f = t && t.getAttribute ? t.getAttribute('data-focus') : '';
    state.focusKey = f || '';
  }
  function onClick(e) {
    var t = e && e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!t) return;
    var act = t.getAttribute('data-act');
    var id = t.getAttribute('data-id');
    if (act === 'filter') {
      state.filter = t.getAttribute('data-v') || 'all';
      focusFrom(t); render();
    } else if (act === 'staronly') {
      state.starredOnly = !state.starredOnly;
      focusFrom(t); render();
    } else if (act === 'star') {
      var k = KEY_STAR + id;
      if (isStar(id)) lsDel(k); else lsSet(k, '1');
      focusFrom(t); render();
    } else if (act === 'toggle') {
      state.openId = state.openId === id ? '' : id;
      focusFrom(t); render();
    } else if (act === 'chk') {
      var i = t.getAttribute('data-i');
      var ck = KEY_CHK + id + '.' + i;
      if (isChk(id, i)) lsDel(ck); else lsSet(ck, '1');
      focusFrom(t); render();
    } else if (act === 'goto') {
      state.filter = 'all';
      state.starredOnly = false;
      state.openId = id;
      state.focusKey = '';
      render(); scrollToId('deal-' + id);
    } else if (act === 'calcfill') {
      var it = BY_ID[state.calc.propId];
      if (it && it.minPrice != null) state.calc.bid = it.minPrice;
      state.focusKey = 'calcfill'; render();
    } else if (act === 'calcjump') {
      var it2 = BY_ID[id];
      if (it2) state.calc = calcFrom(it2, true);
      state.focusKey = '';
      render(); scrollToId('calc');
    } else if (act === 'glossary') {
      state.gOpen = !state.gOpen;
      focusFrom(t); render();
    } else if (act === 'clear') {
      state.filter = 'all';
      state.starredOnly = false;
      state.sort = 'date';
      state.focusKey = '';
      render();
    }
  }
  function onChange(e) {
    var t = e && e.target;
    if (!t) return;
    if (t.id === 'sortSel') {
      state.sort = t.value || 'date';
      state.focusKey = 'sortSel';
      render();
    } else if (t.id === 'calcProp') {
      var it = t.value ? BY_ID[t.value] : null;
      state.calc = calcFrom(it, true);
      state.focusKey = 'calcProp';
      render();
    }
  }
  function onInput(e) {
    var t = e && e.target;
    if (!t || !t.id) return;
    var key = INPUT_MAP[t.id];
    if (!key) return;
    state.calc[key] = clampNum(t.value);
    var out = document.getElementById('calcOut');
    if (out) out.innerHTML = calcOutHTML();
  }

  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  document.addEventListener('input', onInput);

  window.__auctionRender = render;
  window.__auctionState = state;
  window.__auctionCalc = computeCalc;

  render();
})();
