/* 종목 타점 계산기 — 프런트엔드 (스토어용, 서버 없음)
   입력값은 항목별로 localStorage의 stc.v.<key> 에 저장하고, 모든 계산은 이 파일 안에서만 한다.
   계산식은 종목 타점 대시보드의 analyze() · build_market_frame() 로직을 옮긴 것.
   입력하지 않은 항목은 추정하지 않고 null → 화면에서 "미확인"으로 두며 그 판정만 보류한다. */
(function () {
  'use strict';

  var LS = 'stc.v.';
  var SS = { edit: 'stc.sess.edit', persona: 'stc.sess.persona', collapsed: 'stc.sess.collapsed' };

  var CFG = {
    vix: { stable: 18, watch: 22, danger: 28, panic: 40 },
    dxy: { warn: 106, watch: 103 },
    us10y: { watch: 4.5, warn: 5.0 },
    buyStrict: { pctB: 2, k: 15, cci: -130, rsi: 28 },
    buyRelaxed: { pctB: 12, k: 22, cci: -100, rsi: 36 },
    sell: { pctB: 96, k: 88, cci: 140, rsi: 75, minCount: 3 },
    allowLossPct: 1.0,
    maxPositionPct: 15.0,
    escape: { vix: 22, dxy: 106, us10y: 5.0 }
  };

  // ---------------------------------------------------------------- fields
  var GROUPS = [
    { id: 1, name: '① 종목', sub: '종목명 · 현재가 · 전일 종가' },
    { id: 2, name: '② 가격 지표 (일봉)', sub: '이동평균 · 볼린저 · ATR · 고저점 · 거래량' },
    { id: 3, name: '③ 모멘텀 지표', sub: 'RSI · 스토캐스틱 %K · CCI · 볼린저 %B' },
    { id: 4, name: '④ 추세 필터', sub: '주봉 20주선 · VIX · 달러 · 금리 · 기준 지수' }
  ];

  var FIELDS = [
    // ① 종목
    { key: 'name', g: 1, kind: 'text', label: '종목명', unit: '이름', span: 2, ph: '예: 예시 종목',
      help: '네이버 금융·야후 파이낸스에서 찾은 종목 이름 그대로. 결과와 복사본에 표시됩니다.' },
    { key: 'price', g: 1, kind: 'num', label: '현재가', unit: '', ph: '예: 38100',
      help: '종목 화면 맨 위 현재가 · 야후 Summary의 Price' },
    { key: 'prevClose', g: 1, kind: 'num', label: '전일 종가', unit: '', ph: '예: 37950',
      help: '종목 화면의 전일 종가 · 야후 Summary의 Previous Close' },

    // ② 가격 지표
    { key: 'ma20', g: 2, kind: 'num', label: '20일선 (SMA20)', unit: '', ph: '예: 39900',
      help: '일봉 차트의 20일 이동평균 값' },
    { key: 'ma60', g: 2, kind: 'num', label: '60일선 (SMA60)', unit: '', ph: '예: 37400',
      help: '일봉 차트의 60일 이동평균 값' },
    { key: 'ma100', g: 2, kind: 'num', label: '100일선 (SMA100)', unit: '', ph: '예: 35800',
      help: '일봉 차트의 100일 이동평균 값. 현재가가 위면 완화 · 아래면 엄격 기준' },
    { key: 'ma200', g: 2, kind: 'num', label: '200일선 (SMA200)', unit: '', ph: '예: 33200',
      help: '일봉 차트의 200일 이동평균 값' },
    { key: 'bbUpper', g: 2, kind: 'num', label: '볼린저 상단 (20,2)', unit: '', ph: '예: 42000',
      help: '볼린저 밴드(기간 20, 승수 2)의 위쪽 선 값' },
    { key: 'bbLower', g: 2, kind: 'num', label: '볼린저 하단 (20,2)', unit: '', ph: '예: 37800',
      help: '볼린저 밴드의 아래쪽 선 값. 1차 진입가로 씁니다' },
    { key: 'atr', g: 2, kind: 'num', label: 'ATR(14)', unit: '가격', ph: '예: 1350',
      help: '야후 차트 Indicators → ATR(14). 넣으면 ATR%와 손절 폭을 자동 계산' },
    { key: 'atrPct', g: 2, kind: 'num', label: 'ATR% (ATR 비율)', unit: '%', ph: '예: 3.54',
      help: 'ATR ÷ 현재가 × 100. ATR(14)를 넣으면 비워 두어도 됩니다' },
    { key: 'high20', g: 2, kind: 'num', label: '20일 고가', unit: '', ph: '예: 41300',
      help: '최근 20거래일 중 가장 높은 가격(장중 고가 기준). 1차 목표 후보' },
    { key: 'high60', g: 2, kind: 'num', label: '60일 고가 (직전 박스 상단)', unit: '', ph: '예: 42800',
      help: '최근 60거래일 중 가장 높은 가격. 2차 목표 후보' },
    { key: 'low60', g: 2, kind: 'num', label: '최근 60일 저점', unit: '', ph: '예: 36900',
      help: '최근 60거래일 중 가장 낮은 가격(장중 저가 기준). 2차 매수 후보' },
    { key: 'volAvg20', g: 2, kind: 'num', label: '20일 거래량 평균', unit: '주', ph: '예: 920000',
      help: '최근 20거래일 거래량의 평균' },
    { key: 'volToday', g: 2, kind: 'num', label: '최근 거래량 (오늘) · 선택', unit: '주', ph: '예: 1150000',
      help: '가장 최근 거래일의 거래량. 넣으면 20일 평균 대비 배수를 계산합니다' },

    // ③ 모멘텀 지표
    { key: 'rsi14', g: 3, kind: 'num', label: 'RSI(14)', unit: '', ph: '예: 38.2',
      help: '보조지표 RSI(14)의 가장 최근 값' },
    { key: 'k14', g: 3, kind: 'num', label: '스토캐스틱 %K(14)', unit: '', ph: '예: 18.5',
      help: '보조지표 Stochastic(Slow, 14)의 %K 값' },
    { key: 'cci20', g: 3, kind: 'num', label: 'CCI(20)', unit: '', ph: '예: -104.2',
      help: '보조지표 CCI(20)의 가장 최근 값(음수 가능)' },
    { key: 'pctB', g: 3, kind: 'pctb', label: '볼린저 %B', unit: '%', span: 2, ph: '예: 7.1',
      help: '자동이면 현재가와 볼린저 상·하단으로 계산합니다. 값이 없을 때만 직접 입력으로 바꾸세요.' },

    // ④ 추세 필터
    { key: 'wma20', g: 4, kind: 'num', label: '주봉 20주선', unit: '', ph: '예: 37200',
      help: '주봉 차트의 20주 이동평균 값. 현재가가 위면 추세매수 가능' },
    { key: 'wmaSlope', g: 4, kind: 'num', label: '주봉 20주선 기울기 (4주)', unit: '%', ph: '예: 0.82',
      help: '(이번 주 20주선 ÷ 4주 전 20주선 − 1) × 100' },
    { key: 'daysAbove20', g: 4, kind: 'num', label: '지수 20일선 위 연속 마감일수', unit: '일', ph: '예: 0',
      help: '기준 지수(코스피 등)가 20일선 위에서 연속 마감한 일수. 3일↑이면 회복 ①' },
    { key: 'vix', g: 4, kind: 'num', label: 'VIX', unit: '', ph: '예: 21.4',
      help: 'Cboe 변동성지수. 18 미만 안정 · 22 이상 경계 · 28 이상 위험' },
    { key: 'dxy', g: 4, kind: 'num', label: '달러인덱스 (DXY)', unit: '', ph: '예: 106.8',
      help: 'ICE 달러인덱스. 106 이상이면 달러 강세 경고' },
    { key: 'us10y', g: 4, kind: 'num', label: '미 10년물 금리', unit: '%', ph: '예: 4.62',
      help: '미국 10년물 국채금리. 야후 ^TNX 값 그대로(%)' },
    { key: 'indexPrice', g: 4, kind: 'num', label: '지수 현재값 (코스피 등)', unit: '', ph: '예: 5120.4',
      help: '기준 지수의 현재값 — 코스피 · 코스닥 · S&P 500 등' },
    { key: 'indexMa200', g: 4, kind: 'num', label: '지수 200일선', unit: '', ph: '예: 4980.5',
      help: '기준 지수의 200일 이동평균. 지수가 아래면 탈출 ④' },
    { key: 'indexMa20', g: 4, kind: 'num', label: '지수 20일선', unit: '', ph: '예: 5205.4',
      help: '기준 지수의 20일 이동평균' },
    { key: 'volRebound', g: 4, kind: 'num', label: '반등 거래량 배수 (지수)', unit: '배', ph: '예: 1.28',
      help: '기준 지수의 최근 반등 봉 거래량 ÷ 직전 20봉 평균. 1.2배↑이면 회복 ③' },
    { key: 'vix5', g: 4, kind: 'seg', label: 'VIX 18 미만 5일 유지', unit: '최근 5거래일', span: 2,
      opts: [{ v: '', n: '모름' }, { v: 'yes', n: '예' }, { v: 'no', n: '아니오' }],
      help: '최근 5거래일 내내 VIX가 18 미만이었나요? 모르면 ‘모름’ — 회복 ②는 미확인으로 남습니다.' }
  ];

  // 예시 수치 — 가공의 종목. 실제 종목·사람·보유 정보 아님.
  var EX = {
    name: '예시 종목',
    price: '38100', prevClose: '37950',
    ma20: '39900', ma60: '37400', ma100: '35800', ma200: '33200',
    bbUpper: '42000', bbLower: '37800',
    atr: '1350', atrPct: '',
    high20: '41300', high60: '42800', low60: '36900',
    volAvg20: '920000', volToday: '1150000',
    rsi14: '38.2', k14: '18.5', cci20: '-104.2', pctB: '',
    wma20: '37200', wmaSlope: '0.82',
    daysAbove20: '0', vix: '21.4', dxy: '106.8', us10y: '4.62',
    indexPrice: '5120.4', indexMa200: '4980.5', indexMa20: '5205.4',
    volRebound: '1.28', vix5: 'no',
    pctBAuto: '1'
  };

  var S = { values: {}, hasSaved: false, edit: false, persona: 'trend', collapsed: {}, confirmReset: false, lastRes: null };

  // ------------------------------------------------------------------ utils
  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  function clamp(v, lo, hi) {
    if (lo == null) lo = 0;
    if (hi == null) hi = 100;
    return Math.max(lo, Math.min(hi, v));
  }
  function stripZeros(s) {
    if (s.indexOf('.') < 0) return s;
    return s.replace(/0+$/, '').replace(/\.$/, '');
  }
  function groupInt(ip) {
    var neg = ip.charAt(0) === '-';
    if (neg) ip = ip.slice(1);
    var out = '';
    while (ip.length > 3) { out = ',' + ip.slice(-3) + out; ip = ip.slice(0, -3); }
    return (neg ? '-' : '') + ip + out;
  }
  // 가격류: 자릿수에 맞춰 소수점을 다듬고 천 단위 쉼표 (원본 fp: 100 이상 2자리, 1 이상 2자리, 그 아래 4자리)
  function fp(v) {
    if (!isNum(v)) return '미확인';
    var a = Math.abs(v);
    var d = a >= 1 ? 2 : 4;
    var s = stripZeros(v.toFixed(d));
    var parts = s.split('.');
    return groupInt(parts[0]) + (parts[1] ? '.' + parts[1] : '');
  }
  function pct(v, d) {
    if (!isNum(v)) return '미확인';
    var dd = (d == null) ? 2 : d;
    return (v > 0 ? '+' : '') + v.toFixed(dd) + '%';
  }
  function fdec(v, d) {
    if (!isNum(v)) return '미확인';
    return stripZeros(v.toFixed(d == null ? 1 : d));
  }
  function signCls(v) { return isNum(v) ? (v > 0 ? 'up' : (v < 0 ? 'down' : '')) : ''; }
  function pnum(s) {
    if (s === null || s === undefined) return null;
    var t = String(s).trim();
    if (!t) return null;
    t = t.replace(/[\u2212\u2013\u2014\uFF0D]/g, '-').replace(/[,，\s]/g, '').replace(/[%％원배일주$₩]/g, '');
    t = t.replace(/[xX]$/, '');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)) return null;
    var f = parseFloat(t);
    if (!isFinite(f)) return null;
    return f;
  }
  function pwl(x, pts) {
    if (!isNum(x)) return null;
    if (x <= pts[0][0]) return pts[0][1];
    if (x >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
    for (var k = 0; k < pts.length - 1; k++) {
      var x0 = pts[k][0], y0 = pts[k][1], x1 = pts[k + 1][0], y1 = pts[k + 1][1];
      if (x0 <= x && x <= x1) {
        if (x1 === x0) return y1;
        return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
      }
    }
    return pts[pts.length - 1][1];
  }
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    if (el.classList) el.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { if (el.classList) el.classList.remove('on'); }, 2600);
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function ssSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  // ----------------------------------------------------------------- compute
  // sv: { key: 문자열 }  →  계산 결과 객체 (수치는 null = 미확인)
  function compute(sv) {
    function g(k) { return pnum(sv[k]); }
    var i, n;

    var name = String(sv.name == null ? '' : sv.name).trim() || '종목';
    var price = g('price'), prevClose = g('prevClose');
    var chg = (price !== null && prevClose !== null && prevClose !== 0) ? price - prevClose : null;
    var chgPct = (chg !== null) ? chg / prevClose * 100 : null;

    var ma20 = g('ma20'), ma60 = g('ma60'), ma100 = g('ma100'), ma200 = g('ma200');
    var bbUp = g('bbUpper'), bbLo = g('bbLower');
    var atr14 = g('atr'), atrPctIn = g('atrPct');
    var atrPct = null;
    if (atr14 !== null && atr14 > 0 && price !== null && price > 0) atrPct = atr14 / price * 100;
    else if (atrPctIn !== null && atrPctIn > 0) atrPct = atrPctIn;
    if (atr14 === null && atrPct !== null && price !== null && price > 0) atr14 = price * atrPct / 100;
    if (atr14 !== null && atr14 <= 0) atr14 = null;

    var high20 = g('high20'), high60 = g('high60'), low60 = g('low60');
    var volAvg20 = g('volAvg20'), volToday = g('volToday');
    var rsi14 = g('rsi14'), k14 = g('k14'), cci20 = g('cci20');

    var pctBAuto = sv.pctBAuto !== '0';
    var pctB = null, pctBSrc = null;
    if (pctBAuto) {
      if (price !== null && bbUp !== null && bbLo !== null && bbUp > bbLo) {
        pctB = (price - bbLo) / (bbUp - bbLo) * 100;
        pctBSrc = 'auto';
      }
    } else {
      pctB = g('pctB');
      if (pctB !== null) pctBSrc = 'manual';
    }

    var wma20 = g('wma20'), wSlope = g('wmaSlope'), daysAbove20 = g('daysAbove20');
    var vix = g('vix'), dxy = g('dxy'), us10y = g('us10y');
    var idxPrice = g('indexPrice'), idxMa200 = g('indexMa200'), idxMa20 = g('indexMa20');
    var volRebound = g('volRebound');
    var vix5 = sv.vix5 === 'yes' ? true : (sv.vix5 === 'no' ? false : null);

    var above100 = (price !== null && ma100 !== null) ? (price > ma100) : null;
    var aboveMa200idx = (idxPrice !== null && idxMa200 !== null) ? (idxPrice > idxMa200) : null;
    var wAbove = (price !== null && wma20 !== null) ? (price >= wma20) : null;
    var wGap = (price !== null && wma20 !== null && wma20 !== 0) ? (price / wma20 - 1) * 100 : null;
    var volRatio = (volToday !== null && volAvg20 !== null && volAvg20 > 0) ? volToday / volAvg20 : null;

    // ---- 탈출 4단계
    var escItems = [
      { key: 'vix', label: 'VIX 22 이상', hit: vix !== null ? vix >= CFG.escape.vix : null, value: vix, thr: CFG.escape.vix },
      { key: 'dxy', label: '달러인덱스 106 이상', hit: dxy !== null ? dxy >= CFG.escape.dxy : null, value: dxy, thr: CFG.escape.dxy },
      { key: 'us10y', label: '미 10년물 5% 이상', hit: us10y !== null ? us10y >= CFG.escape.us10y : null, value: us10y, thr: CFG.escape.us10y },
      { key: 'index200', label: '지수 200일선 하회', hit: aboveMa200idx !== null ? (aboveMa200idx === false) : null, value: idxPrice, thr: idxMa200 }
    ];
    var escCount = 0, escUnknown = 0;
    for (i = 0; i < escItems.length; i++) { if (escItems[i].hit === true) escCount++; else if (escItems[i].hit === null) escUnknown++; }
    var escActions = [
      '관찰 — 정상 리스크 관리 구간',
      '관찰 — 현금 40~50% 유지, 신규는 분할로',
      '현금 50% 이상 · 신규 비중 30% 이하',
      '신규 매수 금지 · 반등은 익절 기회',
      '신규·추가 매수 전면 금지 · 현금화 검토'
    ];

    // ---- 회복 3단계
    var recItems = [
      { key: 'ma20_3d', label: '지수 20일선 위 3일 연속 마감', hit: daysAbove20 !== null ? daysAbove20 >= 3 : null, sub: daysAbove20 !== null ? (daysAbove20 + '일') : '' },
      { key: 'vix5', label: 'VIX 18 미만 5일 유지', hit: vix5, sub: '' },
      { key: 'vol_rebound', label: '거래량 동반 반등 (20봉 평균 1.2배↑)', hit: volRebound !== null ? volRebound >= 1.2 : null, sub: volRebound !== null ? (fdec(volRebound, 2) + '배') : '' }
    ];
    var recCount = 0, recUnknown = 0;
    for (i = 0; i < recItems.length; i++) { if (recItems[i].hit === true) recCount++; else if (recItems[i].hit === null) recUnknown++; }
    var recAction = recUnknown === 3 ? '미확인 — 값을 넣으면 판정합니다'
      : (recCount <= 1 ? '반등 확인 전까지 대기' : '지지 확인된 종목만 분할 허용');

    var hasMacro = vix !== null || dxy !== null || us10y !== null || idxPrice !== null || idxMa200 !== null ||
      daysAbove20 !== null || volRebound !== null;

    // ---- 현금 비중 가이드
    var cashRange = null, cashNote = '';
    if (hasMacro) {
      var cashMap = ['40~50%', '40~50%', '50% 이상', '60~70%', '현금화 검토'];
      cashRange = cashMap[Math.min(escCount, 4)];
      if (escCount <= 1 && recCount >= 2) {
        cashRange = '30~40%';
        cashNote = '회복 2단계 이상 · 탈출 1단계 이하 → 30~40%까지 낮출 수 있습니다';
      } else if (escCount <= 1) {
        cashNote = '반등 확인 전까지 40~50% 유지';
      }
    }

    // ---- 지수 환경 점수 (env)
    var envScore = null, envBadge = null, envSummary = '미확인';
    if (hasMacro) {
      var env = 100;
      env -= 24 * escCount;
      if (vix !== null && vix >= 18 && vix < 22) env -= 8;
      if (us10y !== null && us10y >= 4.5 && us10y < 5.0) env -= 8;
      if (dxy !== null && dxy >= 103 && dxy < 106) env -= 6;
      env += [0, 2, 4, 6][Math.min(recCount, 3)];
      envScore = Math.trunc(clamp(env, 0, 100));
      if (escCount >= 3) envBadge = '현금 사수 대기 (FOMO 금지)';
      else if (escCount === 2) envBadge = '방어 우선 (비중 축소)';
      else if (escCount === 1) envBadge = '부분 방어 (분할 대응)';
      else envBadge = '정상 관찰 (분할 대응)';
      envSummary = envBadge.split(' (')[0] + ' · 지수환경 ' + envScore;
    }

    // ---- 타점 (levels)
    var levels = null;
    if (bbLo !== null) {
      var firstBuy = bbLo;
      var secondBuy = firstBuy * 0.90;
      if (low60 !== null && low60 < firstBuy && low60 > secondBuy) secondBuy = low60;
      var stop = (atr14 !== null) ? secondBuy - 0.5 * atr14 : secondBuy * 0.95;
      stop = Math.max(0, stop);
      var target1, target1Src;
      if (high20 !== null && high20 > firstBuy * 1.005) { target1 = high20; target1Src = '20일 고가'; }
      else { target1 = firstBuy + 2 * (firstBuy - stop); target1Src = '손절폭 2배 (1:2 기준)'; }
      var target2 = null;
      if (high20 !== null && high60 !== null) target2 = Math.max(high20, high60);
      else if (high20 !== null) target2 = high20;
      else if (high60 !== null) target2 = high60;
      var risk = firstBuy - stop;
      var rr = (risk > 0) ? (target1 - firstBuy) / risk : null;
      var rrNow = (price !== null && price > stop && stop > 0) ? (target1 - price) / (price - stop) : null;
      var posPct = (atrPct !== null && atrPct > 0) ? Math.min(CFG.maxPositionPct, CFG.allowLossPct / (2 * atrPct) * 100) : null;
      levels = {
        firstBuy: firstBuy, secondBuy: secondBuy, stop: stop, target1: target1, target1Src: target1Src,
        target2: target2, risk: risk, rr: rr, rrNow: rrNow, posPct: posPct, bbMid: ma20
      };
    }

    // ---- 매수·매도 기준
    var mode = above100 === true ? 'relaxed' : (above100 === false ? 'strict' : null);
    function condItem(key, cname, val, thr, op) {
      return {
        key: key, name: cname, value: val, thr: thr, op: op,
        hit: (val === null || thr === null) ? null : (op === '≤' ? val <= thr : val >= thr)
      };
    }
    function buySet(thr) {
      return [
        condItem('pctB', '볼린저 %B', pctB, thr ? thr.pctB : null, '≤'),
        condItem('k', '스토캐스틱 %K(14)', k14, thr ? thr.k : null, '≤'),
        condItem('cci', 'CCI(20)', cci20, thr ? thr.cci : null, '≤'),
        condItem('rsi', 'RSI(14)', rsi14, thr ? thr.rsi : null, '≤')
      ];
    }
    function sellSet() {
      var s = CFG.sell;
      return [
        condItem('pctB', '볼린저 %B', pctB, s.pctB, '≥'),
        condItem('k', '스토캐스틱 %K(14)', k14, s.k, '≥'),
        condItem('cci', 'CCI(20)', cci20, s.cci, '≥'),
        condItem('rsi', 'RSI(14)', rsi14, s.rsi, '≥')
      ];
    }
    var thr = mode === 'relaxed' ? CFG.buyRelaxed : (mode === 'strict' ? CFG.buyStrict : null);
    var buyItems = thr ? buySet(thr) : null;
    var strictItems = buySet(CFG.buyStrict);
    var sellItems = sellSet();
    function countTrue(arr) { var c = 0; for (var j = 0; j < arr.length; j++) if (arr[j].hit === true) c++; return c; }
    function countNull(arr) { var c = 0; for (var j = 0; j < arr.length; j++) if (arr[j].hit === null) c++; return c; }
    var buyCount = buyItems ? countTrue(buyItems) : null;
    var buyUnknown = buyItems ? countNull(buyItems) : null;
    var strictCount = countTrue(strictItems);
    var strictAll = strictCount === 4;
    var allBuy = buyItems ? (buyCount === 4) : false;
    var sellCount = countTrue(sellItems);
    var sellUnknown = countNull(sellItems);
    var sellSignal = sellCount >= CFG.sell.minCount;
    var ma100Gap = (price !== null && ma100 !== null && ma100 !== 0) ? (price / ma100 - 1) * 100 : null;

    // ---- 물타기 금지 경고
    var avertParts = [];
    if (above100 === false) avertParts.push('100일선(' + fp(ma100) + ') 아래라 하락 추세 구간입니다');
    if (escCount >= 2) avertParts.push('탈출 ' + escCount + '단계 구간입니다');
    var avert = null;
    if (avertParts.length) {
      avert = '물타기 금지: ' + avertParts.join(' · ') + '. 평단 아래 추가 매수는 하지 않습니다. ' +
        '눌림 매수는 쓰지 않고, 극단 4/4(찐공포)만 봅니다. 현재 ' + strictCount + '/4.';
    }

    // ---- 4관점 스코어
    // 1) 추세추종 (원본 8항목 중 '20일 수익률 > 0'은 입력 항목이 아니어서 미확인 → 아는 가중치만으로 환산)
    var trendParts = [
      { k: '종가 > 20일선', w: 15, hit: (price !== null && ma20 !== null) ? (price > ma20) : null },
      { k: '종가 > 60일선', w: 15, hit: (price !== null && ma60 !== null) ? (price > ma60) : null },
      { k: '종가 > 100일선', w: 15, hit: (price !== null && ma100 !== null) ? (price > ma100) : null },
      { k: '종가 > 200일선', w: 10, hit: (price !== null && ma200 !== null) ? (price > ma200) : null },
      { k: '20일선 > 60일선', w: 10, hit: (ma20 !== null && ma60 !== null) ? (ma20 > ma60) : null },
      { k: '주봉 종가 ≥ 20주선', w: 15, hit: wAbove },
      { k: '20주선 기울기 > 0', w: 10, hit: wSlope !== null ? (wSlope > 0) : null },
      { k: '20일 수익률 > 0', w: 10, hit: null }
    ];
    var tKnownW = 0, tHitW = 0;
    for (i = 0; i < trendParts.length; i++) {
      if (trendParts[i].hit !== null) { tKnownW += trendParts[i].w; if (trendParts[i].hit) tHitW += trendParts[i].w; }
    }
    var trendScore = tKnownW > 0 ? (tHitW / tKnownW * 100) : null;

    // 2) 평균회귀·역발상
    var meanrevScore = null, mrDetail = '미확인';
    if (above100 !== null) {
      var mrPts = above100
        ? { pctB: [[12, 100], [30, 50], [60, 0]], rsi: [[36, 100], [48, 50], [62, 0]], cci: [[-100, 100], [-40, 50], [20, 0]], k: [[22, 100], [40, 50], [65, 0]] }
        : { pctB: [[2, 100], [20, 50], [50, 0]], rsi: [[28, 100], [42, 50], [58, 0]], cci: [[-130, 100], [-60, 50], [0, 0]], k: [[15, 100], [32, 50], [58, 0]] };
      var mrVals = [pwl(pctB, mrPts.pctB), pwl(rsi14, mrPts.rsi), pwl(cci20, mrPts.cci), pwl(k14, mrPts.k)];
      var mrSum = 0, mrN = 0;
      for (i = 0; i < mrVals.length; i++) { if (mrVals[i] !== null) { mrSum += mrVals[i]; mrN++; } }
      if (mrN > 0) meanrevScore = mrSum / mrN;
      mrDetail = (above100 ? '완화' : '엄격') + ' 기준 · %B ' + (pctB !== null ? fdec(pctB, 0) : '미확인') +
        ' · %K ' + (k14 !== null ? fdec(k14, 0) : '미확인') +
        ' · CCI ' + (cci20 !== null ? fdec(cci20, 0) : '미확인') +
        ' · RSI ' + (rsi14 !== null ? fdec(rsi14, 0) : '미확인') +
        (mrN < 4 ? ' (미확인 ' + (4 - mrN) + '개 제외)' : '');
    } else {
      mrDetail = '100일선·현재가를 넣으면 완화/엄격 기준을 정해 계산합니다';
    }

    // 3) 수급·가격행동 (거래량·20일 고가 대비·60일선 이격만 입력으로 계산, 종가 위치·5일 수익률은 미확인)
    var volS = volRatio !== null ? pwl(volRatio, [[0.5, 20], [0.7, 40], [1.0, 60], [1.2, 80], [1.5, 100]]) : null;
    var hi20Ratio = (price !== null && high20 !== null && high20 > 0) ? price / high20 : null;
    var hi20S = hi20Ratio !== null ? pwl(hi20Ratio, [[0.70, 20], [0.80, 40], [0.90, 60], [0.97, 80], [1.0, 100]]) : null;
    var ma60dev = (price !== null && ma60 !== null && ma60 !== 0) ? (price / ma60 - 1) * 100 : null;
    var ma60S = ma60dev !== null ? pwl(ma60dev, [[-10, 0], [-5, 30], [0, 60], [5, 100]]) : null;
    var paParts = [
      { w: 0.25, v: volS }, { w: 0.20, v: null }, { w: 0.20, v: hi20S }, { w: 0.20, v: ma60S }, { w: 0.15, v: null }
    ];
    var paSum = 0, paW = 0;
    for (i = 0; i < paParts.length; i++) { if (paParts[i].v !== null) { paSum += paParts[i].w * paParts[i].v; paW += paParts[i].w; } }
    var priceactionScore = paW > 0 ? paSum / paW : null;
    var paDetail = '수급 데이터 미연동 → 거래량·가격행동으로 대체 · 거래량 ' + (volRatio !== null ? fdec(volRatio, 2) + 'x' : '미확인') +
      ' · 20일 고가 대비 ' + (hi20Ratio !== null ? Math.round(hi20Ratio * 100) + '%' : '미확인') +
      ' · 60일선 대비 ' + (ma60dev !== null ? pct(ma60dev, 1) : '미확인') +
      (paW < 1 ? ' (종가 위치·5일 수익률 미확인 제외)' : '');

    // 4) 매크로·리스크
    var macroPen = 0, macroItems = [], macroScore = null;
    if (vix !== null) { var p1 = vix >= 40 ? 55 : (vix >= 28 ? 40 : (vix >= 22 ? 25 : (vix >= 18 ? 10 : 0))); macroPen += p1; macroItems.push({ k: 'VIX', v: vix, pen: p1 }); }
    if (dxy !== null) { var p2 = dxy >= 110 ? 30 : (dxy >= 106 ? 20 : (dxy >= 103 ? 8 : 0)); macroPen += p2; macroItems.push({ k: '달러인덱스', v: dxy, pen: p2 }); }
    if (us10y !== null) { var p3 = us10y >= 5.0 ? 25 : (us10y >= 4.5 ? 10 : 0); macroPen += p3; macroItems.push({ k: '미 10년물', v: us10y, pen: p3 }); }
    if (aboveMa200idx === false) { macroPen += 20; macroItems.push({ k: '기준 지수 200일선 하회', v: idxPrice, pen: 20 }); }
    if (vix !== null || dxy !== null || us10y !== null) {
      macroScore = clamp(100 - macroPen + (recCount >= 2 ? 10 : 0) + (recCount >= 3 ? 5 : 0));
    }
    var penTxt = [];
    for (i = 0; i < macroItems.length; i++) { if (macroItems[i].pen > 0) penTxt.push(macroItems[i].k + ' −' + macroItems[i].pen); }
    var macroDetail = penTxt.length ? penTxt.join(' · ') : (macroScore !== null ? '페널티 없음' : 'VIX·달러인덱스·미 10년물을 넣으면 계산합니다');

    function verdict(s) {
      if (!isNum(s)) return '미확인';
      return s >= 65 ? '매수' : (s >= 45 ? '대기' : '회피');
    }
    function r0(x) { return isNum(x) ? Math.round(x) : null; }

    var persp = [
      { key: 'trend', name: '추세추종', score: r0(trendScore), verdict: verdict(r0(trendScore)), weight: 30,
        detail: trendParts.map(function (p) { return p.k + (p.hit === null ? ' 미확인' : (p.hit ? ' ✓' : ' ✗')); }).join(' · ') },
      { key: 'meanrev', name: '평균회귀·역발상', score: r0(meanrevScore), verdict: verdict(r0(meanrevScore)), weight: 20, detail: mrDetail },
      { key: 'priceaction', name: '수급·가격행동', score: r0(priceactionScore), verdict: verdict(r0(priceactionScore)), weight: 20, detail: paDetail },
      { key: 'macro', name: '매크로·리스크', score: r0(macroScore), verdict: verdict(r0(macroScore)), weight: 30, detail: macroDetail }
    ];

    // ---- 종합 점수 + 조정
    var weights = { trend: 0.30, meanrev: 0.20, priceaction: 0.20, macro: 0.30 };
    var weighted = 0, wsum = 0;
    var rawByKey = { trend: trendScore, meanrev: meanrevScore, priceaction: priceactionScore, macro: macroScore };
    for (i = 0; i < persp.length; i++) {
      var kk = persp[i].key;
      if (isNum(rawByKey[kk])) { weighted += rawByKey[kk] * weights[kk]; wsum += weights[kk]; }
    }
    var overallRaw = wsum > 0 ? weighted / wsum : null;
    var adj = [];
    if (overallRaw !== null) {
      if (above100 === false) { overallRaw -= 8; adj.push({ k: '100일선 아래 (하락 추세 구간)', v: -8 }); }
      var escPen = [0, 3, 8, 15, 25][Math.min(escCount, 4)];
      if (escPen) { overallRaw -= escPen; adj.push({ k: '탈출 ' + escCount + '단계', v: -escPen }); }
      var recBonus = [0, 2, 5, 8][Math.min(recCount, 3)];
      if (recBonus) { overallRaw += recBonus; adj.push({ k: '회복 ' + recCount + '단계', v: recBonus }); }
      if (strictAll) { overallRaw += 10; adj.push({ k: '찐공포 4/4 동시 충족 (엄격)', v: 10 }); }
      else if (allBuy) { overallRaw += 6; adj.push({ k: '찐공포 4/4 동시 충족 (완화)', v: 6 }); }
      if (sellSignal) { overallRaw -= 10; adj.push({ k: '매도 조건 ' + sellCount + '/4 충족', v: -10 }); }
      if (wAbove === false) { overallRaw -= 5; adj.push({ k: '주봉 20주선 하회', v: -5 }); }
    }
    var overall = overallRaw === null ? null : Math.round(clamp(overallRaw, 0, 100));
    var vOverall = verdict(overall);

    var badge, badgeKey, oneliner;
    if (overall === null && escCount < 3) {
      badge = '미확인'; badgeKey = 'na'; oneliner = '지표를 넣으면 계산합니다';
    } else if (escCount >= 3) {
      badge = '회피'; badgeKey = 'avoid'; oneliner = '신규 매수 회피 — 반등은 익절 기회';
    } else if (overall >= 80) {
      badge = '분할 매수'; badgeKey = 'buy'; oneliner = '매수 우위 (분할)';
    } else if (overall >= 60) {
      badge = '분할 관찰'; badgeKey = 'watch'; oneliner = '분할 관찰 구간';
    } else if (overall >= 40) {
      badge = '관망·현금 사수'; badgeKey = 'hold'; oneliner = '매수·매도 팽팽';
    } else {
      badge = '관망·현금 사수'; badgeKey = 'hold'; oneliner = '관망·현금 사수';
    }

    var agreeW = 0, agreeKnownW = 0, agreeN = 0;
    for (i = 0; i < persp.length; i++) {
      if (persp[i].score !== null) {
        agreeKnownW += persp[i].weight;
        if (vOverall !== '미확인' && persp[i].verdict === vOverall) { agreeW += persp[i].weight; agreeN++; }
      }
    }
    var agree = agreeKnownW > 0 && vOverall !== '미확인' ? Math.round(agreeW / agreeKnownW * 100) : null;

    // ---- 성향 3종 간이 카드
    var arr = 0, arrKnown = 0;
    if (ma20 !== null && ma60 !== null) { arrKnown++; if (ma20 > ma60) arr++; }
    if (ma60 !== null && ma100 !== null) { arrKnown++; if (ma60 > ma100) arr++; }
    if (ma100 !== null && ma200 !== null) { arrKnown++; if (ma100 > ma200) arr++; }
    var escroom = 100 - Math.min(100, escCount * 25);
    var macroOr50 = macroScore !== null ? macroScore : 50;
    function posWord(v) { return v === null ? '미확인' : (v ? '위' : '아래'); }
    function cs(x) { return Math.round(clamp(x, 0, 100)); }
    var fb = levels ? levels.firstBuy : null, sb = levels ? levels.secondBuy : null, st = levels ? levels.stop : null;
    var t1 = levels ? levels.target1 : null, t2 = levels ? levels.target2 : null;

    var personas = [
      { key: 'trend', name: '추세추종형',
        fit: trendScore !== null ? cs(0.70 * trendScore + 0.20 * (priceactionScore !== null ? priceactionScore : 50) + 0.10 * macroOr50 - (wAbove === false ? 15 : 0)) : null,
        situation: '정배열 ' + arr + '/3' + (arrKnown < 3 ? ' (미확인 ' + (3 - arrKnown) + ')' : '') + ' · 주봉 20주선 ' + posWord(wAbove) + ' · 100일선 ' + posWord(above100),
        entry: '1차 ' + fp(fb) + ' (비중 50%) · 2차 ' + fp(sb) + ' (비중 30%) — 20일선 눌림 반등 확인 후',
        stop: fp(st),
        target: '1차 ' + fp(t1) + '에서 50% · 2차 ' + fp(t2) + '에서 50%',
        rule: '주봉 20주선 아래면 추세매수 금지 · 추격 매수·물타기 금지' },
      { key: 'contrarian', name: '역발상 분할형',
        fit: meanrevScore !== null ? cs(0.70 * meanrevScore + 0.15 * macroOr50 + 0.15 * escroom) : null,
        situation: '찐공포 ' + (buyCount !== null ? buyCount : '—') + '/4 (' + (above100 === true ? '완화' : (above100 === false ? '엄격' : '기준 미확인')) + ' 기준) · 100일선 ' + posWord(above100),
        entry: '찐공포 4/4 동시 충족 시 1차 30% · 2차(' + fp(sb) + ') 30% · 하락 추세 총 비중 30% 상한',
        stop: fp(st) + ' 종가 이탈 시 계획 무효',
        target: '볼린저 중간선 ' + fp(ma20) + ' → 1차 목표 ' + fp(t1) + ' 분할 청산',
        rule: '4개 조건 같은 날 동시 충족만 · 2~3개는 관찰 · 물타기 금지' },
      { key: 'defensive', name: '보수적 방어형',
        fit: hasMacro && macroScore !== null ? cs(0.60 * macroScore + 0.40 * escroom) : (hasMacro ? cs(0.60 * macroOr50 + 0.40 * escroom) : null),
        situation: '탈출 ' + escCount + '/4 · 회복 ' + recCount + '/3 · 현금 가이드 ' + (cashRange || '미확인'),
        entry: (recCount >= 2 && escCount <= 1) ? '회복 2단계 이상 · 탈출 1단계 이하 → 30~40% 이하 소액 분할'
          : '지금은 신규 비중 최소 · 회복 2단계 이상 확인 후 소액 분할',
        stop: fp(st) + ' (최종 손절 이탈 시 전량 정리)',
        target: '1차 목표 ' + fp(t1) + '에서 50% 익절 · 나머지는 본전 스톱',
        rule: '현금 비중 우선 · 회복 2단계 이상 확인 전 신규 매수 보류' }
    ];

    var unknownN = escUnknown + recUnknown;
    var notorious = 0;
    if (buyUnknown) notorious += buyUnknown;
    if (sellUnknown) notorious += sellUnknown;
    if (persp[0].score === null) unknownN += 1;

    return {
      name: name, price: price, prevClose: prevClose, chg: chg, chgPct: chgPct,
      atr14: atr14, atrPct: atrPct, pctB: pctB, pctBSrc: pctBSrc, volRatio: volRatio,
      above100: above100, ma100: ma100, ma100Gap: ma100Gap,
      weekly: { ma20: wma20, slope: wSlope, gapPct: wGap, above: wAbove },
      esc: { items: escItems, count: escCount, max: 4, unknown: escUnknown, action: escActions[Math.min(escCount, 4)] },
      rec: { items: recItems, count: recCount, max: 3, unknown: recUnknown, action: recAction },
      cash: { range: cashRange, note: cashNote },
      env: { score: envScore, badge: envBadge, summary: envSummary },
      levels: levels,
      criteria: {
        mode: mode, above100: above100, ma100: ma100, ma100Gap: ma100Gap,
        thr: thr, buyItems: buyItems, buyCount: buyCount, buyUnknown: buyUnknown,
        strictCount: strictCount, saleUnknown: sellUnknown,
        sellItems: sellItems, sellCount: sellCount, sellSignal: sellSignal
      },
      hero: {
        score: overall, verdict: vOverall, badge: badge, badgeKey: badgeKey, oneliner: oneliner,
        escape: escCount, escapeMax: 4, escapeUnknown: escUnknown,
        recovery: recCount, recoveryMax: 3, recoveryUnknown: recUnknown,
        warn: avert, adjusted: adj, agree: agree, agreeCount: agreeN, unknownN: unknownN
      },
      perspectives: persp,
      personas: personas,
      priceactionUnknown: paW < 1,
      unknownTotal: unknownN
    };
  }

  // ------------------------------------------------------------ load / store
  function loadValuesFromStore() {
    var hasSaved = false;
    for (var i = 0; i < FIELDS.length; i++) {
      var f = FIELDS[i];
      var raw = lsGet(LS + f.key);
      if (raw !== null) { S.values[f.key] = String(raw); hasSaved = true; }
      else S.values[f.key] = (EX[f.key] != null ? EX[f.key] : '');
    }
    var pa = lsGet(LS + 'pctBAuto');
    if (pa !== null) { S.values.pctBAuto = pa === '0' ? '0' : '1'; hasSaved = true; }
    else S.values.pctBAuto = EX.pctBAuto;
    S.hasSaved = hasSaved;
  }

  function saveField(key, v) {
    S.values[key] = v;
    lsSet(LS + key, v);
    S.hasSaved = true;
  }

  // ------------------------------------------------------------------ form
  function fieldHtml(f) {
    var id = 'in-' + f.key;
    var span = f.span === 2 ? ' span2' : '';
    if (f.kind === 'seg') {
      return '<div class="field' + span + '">' +
        '<span class="fl"><span class="fl-t">' + esc(f.label) + '</span>' + (f.unit ? '<span class="fu">' + esc(f.unit) + '</span>' : '') + '</span>' +
        '<div class="segs" role="group" aria-label="' + esc(f.label) + '" id="' + id + '">' +
        f.opts.map(function (o) {
          return '<button type="button" class="tab segbtn" data-act="seg" data-key="' + f.key + '" data-v="' + esc(o.v) + '">' + esc(o.n) + '</button>';
        }).join('') +
        '</div>' +
        '<span class="fh">' + esc(f.help) + '</span></div>';
    }
    if (f.kind === 'pctb') {
      return '<div class="field' + span + '" id="f-pctB">' +
        '<span class="fl"><span class="fl-t">' + esc(f.label) + '</span><span class="fu">' + esc(f.unit) + '</span></span>' +
        '<div class="segs" role="group" aria-label="볼린저 %B 입력 방식">' +
        '<button type="button" class="tab segbtn" data-act="pctbmode" data-v="1">자동 계산</button>' +
        '<button type="button" class="tab segbtn" data-act="pctbmode" data-v="0">직접 입력</button>' +
        '</div>' +
        '<div class="pbline" id="pbAuto">계산값 <b class="num" id="pbVal">—</b> <span class="dim">= (현재가 − 하단) ÷ (상단 − 하단) × 100</span></div>' +
        '<input class="finp num" id="in-pctB" data-key="pctB" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="' + esc(f.ph) + '" aria-label="볼린저 %B 직접 입력">' +
        '<span class="fh">' + esc(f.help) + '</span></div>';
    }
    return '<label class="field' + span + '" for="' + id + '">' +
      '<span class="fl"><span class="fl-t">' + esc(f.label) + '</span>' + (f.unit ? '<span class="fu">' + esc(f.unit) + '</span>' : '') + '</span>' +
      '<input class="finp' + (f.kind === 'num' ? ' num' : '') + '" id="' + id + '" data-key="' + f.key + '" type="text" ' +
      (f.kind === 'num' ? 'inputmode="decimal" ' : '') + 'autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(f.ph || '') + '">' +
      '<span class="fh">' + esc(f.help) + '</span></label>';
  }

  function buildForm() {
    var wrap = $('#formWrap');
    if (!wrap) return;
    var html = '';
    for (var gi = 0; gi < GROUPS.length; gi++) {
      var grp = GROUPS[gi];
      html += '<div class="fgroup"><div class="fg-h"><span class="fg-n">' + esc(grp.name) + '</span><span class="fg-s">' + esc(grp.sub) + '</span></div><div class="fgrid">';
      for (var i = 0; i < FIELDS.length; i++) {
        if (FIELDS[i].g === grp.id) html += fieldHtml(FIELDS[i]);
      }
      html += '</div></div>';
    }
    html += '<div class="form-foot">' +
      '<button type="button" class="fbtn" data-act="load">↻ 저장값 불러오기</button>' +
      '<button type="button" class="fbtn danger" data-act="reset">↺ 초기화 (예시 수치로)</button>' +
      '</div>' +
      '<div class="confirm" id="confirmReset" hidden>저장한 입력값을 모두 지우고 예시 수치로 되돌립니다. 되돌린 값은 복구할 수 없습니다.' +
      '<div class="cf-btns"><button type="button" class="fbtn" data-act="resetcancel">취소</button>' +
      '<button type="button" class="fbtn danger" data-act="resetgo">초기화하기</button></div></div>';
    wrap.innerHTML = html;
  }

  function syncFormObjects(res) {
    for (var i = 0; i < FIELDS.length; i++) {
      var f = FIELDS[i];
      if (f.kind === 'num' || f.kind === 'text') {
        var el = document.getElementById('in-' + f.key);
        if (el) {
          el.value = S.values[f.key] == null ? '' : S.values[f.key];
          markBad(el, f.kind, el.value);
        }
      } else if (f.kind === 'seg') {
        var box = document.getElementById('in-' + f.key);
        if (box && box.querySelectorAll) {
          var cur = S.values[f.key] == null ? '' : String(S.values[f.key]);
          var bs = box.querySelectorAll('button');
          for (var b = 0; b < bs.length; b++) {
            if (bs[b].getAttribute('data-v') === cur) bs[b].classList.add('on');
            else bs[b].classList.remove('on');
          }
        }
      }
    }
    // %B 입력 방식
    var auto = S.values.pctBAuto !== '0';
    var pbInput = document.getElementById('in-pctB');
    var pbLine = document.getElementById('pbAuto');
    if (pbInput) pbInput.hidden = auto;
    if (pbLine) pbLine.hidden = !auto;
    if (pbInput && pbInput.classList) pbInput.classList.remove('bad');
    var pbm = document.querySelectorAll ? document.querySelectorAll('[data-act="pctbmode"]') : [];
    for (var m = 0; m < pbm.length; m++) {
      if (pbm[m].getAttribute('data-v') === (auto ? '1' : '0')) pbm[m].classList.add('on');
      else pbm[m].classList.remove('on');
    }
    // ATR% 칸의 안내(자동 계산값)
    var atrEl = document.getElementById('in-atrPct');
    if (atrEl) {
      if (res && res.atrPct !== null && pnum(S.values.atr) !== null) atrEl.placeholder = '자동 ' + res.atrPct.toFixed(2) + '%';
      else atrEl.placeholder = '예: 3.54';
    }
    var pbVal = document.getElementById('pbVal');
    if (pbVal) pbVal.textContent = (res && res.pctB !== null) ? res.pctB.toFixed(1) + '%' : '—';
    // 초기화 확인 줄
    var cf = document.getElementById('confirmReset');
    if (cf) cf.hidden = !S.confirmReset;
  }

  function markBad(el, kind, v) {
    if (!el) return;
    var bad = (kind === 'num' && String(v || '').trim() !== '' && pnum(v) === null);
    if (el.classList) { if (bad) el.classList.add('bad'); else el.classList.remove('bad'); }
    if (bad) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }

  // --------------------------------------------------------------- renderers
  function renderInputCard(res) {
    var pill = $('#inPill'), sub = $('#inSub'), sum = $('#inSum'), be = $('#btnEdit'), fw = $('#formWrap');
    var bb = $('#btnEditBar'), st = $('#bbState');
    var nm = (S.values.name || '').trim() || '이름 없는 종목';
    if (pill) {
      pill.textContent = S.hasSaved ? '내 수치' : '예시 수치';
      pill.className = 'pill ' + (S.hasSaved ? 'gold' : 'blue');
    }
    if (sub) sub.textContent = S.hasSaved ? '저장된 입력값 · 이 기기에만 저장' : '처음 열 때는 예시 값으로 계산합니다';
    if (sum) {
      var h = '<div class="insum-n">' + esc(nm) + '</div>';
      if (res.price !== null) {
        h += '<div class="insum-p num">' + fp(res.price) +
          (res.chgPct !== null ? ' <span class="' + signCls(res.chgPct) + '">' + pct(res.chgPct) + '</span>' : '') +
          (res.prevClose !== null ? ' <span class="dim">전일 ' + fp(res.prevClose) + '</span>' : '') + '</div>';
      } else {
        h += '<div class="insum-p na">현재가를 입력하면 시세가 표시됩니다</div>';
      }
      h += '<div class="insum-s">' + (S.hasSaved
        ? '고친 값은 항목별로 바로 저장됩니다. 저장값 불러오기·초기화는 입력 화면 아래에 있습니다.'
        : '아래 결과는 예시 수치로 계산한 값입니다. 내 종목 숫자로 바꾸려면 아래 버튼을 누르세요.') + '</div>';
      sum.innerHTML = h;
    }
    if (be) be.textContent = S.edit ? '✓ 입력 접기 — 결과 보기' : (S.hasSaved ? '✎ 내 수치 고치기' : '✎ 내 종목 수치로 바꾸기');
    if (fw) fw.hidden = !S.edit;
    if (bb) bb.textContent = S.edit ? '✓ 결과 보기' : '✎ 수치 입력';
    if (st) st.textContent = S.hasSaved ? '내 수치 저장됨' : '예시 수치';
  }

  function renderHero(res) {
    var el = $('#heroBody');
    if (!el) return;
    var h = res.hero, lv = res.levels, price = res.price;
    function toNow(v) { return (isNum(v) && isNum(price) && price > 0) ? (v / price - 1) * 100 : null; }
    var posTxt = (lv && lv.posPct !== null) ? ('≤' + lv.posPct.toFixed(1) + '%') : '미확인';
    var exitCls = h.escape >= 2 ? 'red' : (h.escape === 1 ? 'gold' : (h.escape === 0 ? 'mint' : 'blue'));
    var html = '';
    html += '<div class="hero-top"><div><div class="eyebrow">3초 판단 · 입력값 기준</div>' +
      '<div class="hero-name">' + esc(res.name) + (res.price !== null ? '<span class="muted num">' + fp(res.price) +
        (res.chgPct !== null ? ' ' + pct(res.chgPct) : '') + '</span>' : '') + '</div></div>' +
      '<div class="hero-score num">' + (h.score !== null ? h.score : '—') + '<span>/100</span></div></div>';
    html += '<div class="hero-line"><span class="badge lg b-' + esc(h.badgeKey) + '">' + esc(h.badge) + '</span>' +
      '<span class="hero-one">' + esc(h.oneliner) + ' · 0~100 종합 점수</span></div>';
    html += '<div class="hero-badges">' +
      '<span class="pill ' + exitCls + '">탈출 ' + h.escape + '/' + h.escapeMax + ' 경고</span>' +
      '<span class="pill ' + (h.recovery >= 2 ? 'mint' : 'blue') + '">회복 ' + h.recovery + '/' + h.recoveryMax + (h.recovery >= 2 ? '' : ' 미회복') + '</span>' +
      '<span class="pill">관점 합의 ' + (h.agree !== null ? h.agree + '%' : '미확인') + '</span>' +
      (h.escapeUnknown + h.recoveryUnknown > 0 ? '<span class="pill">미확인 ' + (h.escapeUnknown + h.recoveryUnknown) + '개</span>' : '') +
      '</div>';
    html += '<div class="g4 hero-grid">' +
      '<div class="cell"><div class="k">1차 진입가</div><div class="v num gold">' + fp(lv ? lv.firstBuy : null) + '</div><div class="s num ' + signCls(toNow(lv ? lv.firstBuy : null)) + '">' + pct(toNow(lv ? lv.firstBuy : null), 1) + '</div></div>' +
      '<div class="cell"><div class="k">손절가</div><div class="v num red">' + fp(lv ? lv.stop : null) + '</div><div class="s num ' + signCls(toNow(lv ? lv.stop : null)) + '">' + pct(toNow(lv ? lv.stop : null), 1) + '</div></div>' +
      '<div class="cell"><div class="k">1차 목표가</div><div class="v num mint">' + fp(lv ? lv.target1 : null) + '</div><div class="s num">손익비 1:' + (lv && lv.rr !== null ? lv.rr.toFixed(2) : '미확인') + '</div></div>' +
      '<div class="cell"><div class="k">권장 비중</div><div class="v num gold">' + posTxt + '</div><div class="s num">ATR ' + (res.atrPct !== null ? res.atrPct.toFixed(1) + '%' : '미확인') + ' · 손실 ' + CFG.allowLossPct + '%</div></div>' +
      '</div>';
    if (!lv) html += '<div class="note">볼린저 하단(20,2)을 넣으면 1차 진입가부터 손절·목표·권장 비중까지 계산합니다.</div>';
    if (h.warn) html += '<div class="warnbox"><b>⚠ ' + esc(h.warn) + '</b></div>';
    if (h.adjusted && h.adjusted.length) {
      html += '<div class="adjline">점수 조정: ' + esc(h.adjusted.map(function (a) { return a.k + ' ' + (a.v > 0 ? '+' : '') + a.v; }).join(' · ')) + '</div>';
    }
    html += '<div class="src">입력값 기준 · ' + (S.hasSaved ? '저장된 수치' : '예시 수치') + ' · 서버로 보내지 않고 이 기기에서만 계산합니다</div>';
    el.innerHTML = html;
  }

  function renderLevels(res) {
    var el = $('#levelsBody');
    if (!el) return;
    var lv = res.levels, price = res.price;
    if (!lv) {
      el.innerHTML = '<div class="empty">볼린저 하단(20,2)을 넣으면 타점을 계산합니다.<br><span class="src">1차 진입가 = 볼린저 하단 → 2차 매수 · 손절 · 1차·2차 목표 · 손익비 · ATR 권장 비중</span></div>';
      return;
    }
    function toNow(v) { return (v !== null && price !== null && price > 0) ? (v / price - 1) * 100 : null; }
    var avgBuy = (lv.firstBuy + lv.secondBuy) / 2;
    function toAvg(v) { return (avgBuy > 0) ? (v / avgBuy - 1) * 100 : null; }
    var html = '';
    html += '<div class="sub-title">가격 5칸과 손익비 <span class="src">매수평균 ' + fp(avgBuy) + ' (1·2차 평균)</span></div>';
    html += '<div class="prow"><span class="pk">1차 매수</span><span class="pv num gold">' + fp(lv.firstBuy) + '</span><span class="pd num ' + signCls(toNow(lv.firstBuy)) + '">' + pct(toNow(lv.firstBuy), 1) + '</span><span class="pn">볼린저 밴드 하단(20,2) · 현재가 대비</span></div>';
    html += '<div class="prow"><span class="pk">2차 매수</span><span class="pv num gold">' + fp(lv.secondBuy) + '</span><span class="pd num ' + signCls(toNow(lv.secondBuy)) + '">' + pct(toNow(lv.secondBuy), 1) + '</span><span class="pn">1차 매수 −10% 패닉 분할 · 직전 60일 저점(' + fp(pnum(S.values.low60)) + ')이 그 사이면 그 지지</span></div>';
    html += '<div class="prow"><span class="pk">1차 목표</span><span class="pv num mint">' + fp(lv.target1) + '</span><span class="pd num">매수평균 대비 ' + pct(toAvg(lv.target1), 1) + '</span><span class="pn">' + esc(lv.target1Src) + ' · 현재가 대비 ' + pct(toNow(lv.target1), 1) + '</span></div>';
    html += '<div class="prow"><span class="pk">2차 목표</span><span class="pv num mint">' + fp(lv.target2) + '</span><span class="pd num">매수평균 대비 ' + pct(toAvg(lv.target2), 1) + '</span><span class="pn">20일 고가 · 60일 고가(직전 박스 상단) 중 높은 쪽</span></div>';
    html += '<div class="prow"><span class="pk">손절(방어)</span><span class="pv num red">' + fp(lv.stop) + '</span><span class="pd num ' + signCls(toNow(lv.stop)) + '">' + pct(toNow(lv.stop), 1) + '</span><span class="pn">2차 매수 −0.5 ATR · 종가 이탈 시 계획 무효</span></div>';
    html += '<div class="rrbox">' +
      '<div class="cell big"><div class="k">손익비 (1차 매수 → 1차 목표)</div><div class="v num gold">1 : ' + (lv.rr !== null ? lv.rr.toFixed(2) : '미확인') + '</div><div class="s">(1차 목표 − 1차 매수) ÷ (1차 매수 − 손절)</div></div>' +
      '<div class="cell big"><div class="k">현재가로 바로 들어갈 때의 손익비</div><div class="v num ' + (lv.rrNow !== null && lv.rrNow >= 1 ? 'up' : 'red') + '">1 : ' + (lv.rrNow !== null ? lv.rrNow.toFixed(2) : '미확인') + '</div><div class="s">' +
      (lv.rrNow === null ? '현재가·손절을 넣으면 계산' : (lv.rrNow < 1 ? '현재가 진입은 손익비 불리' : '현재가 기준 손익비')) + '</div></div></div>';

    // 현재가 위치 한 줄
    if (price !== null) {
      var verdictLine;
      if (price > lv.firstBuy) {
        verdictLine = '지금은 매수 자리가 아닙니다. 1차 ' + fp(lv.firstBuy) + '까지 ' + ((price / lv.firstBuy - 1) * 100).toFixed(1) + '% 더 내려와야 하고, 2차는 ' + fp(lv.secondBuy) + '입니다.';
      } else if (price > lv.secondBuy) {
        verdictLine = '현재가가 1차 매수 구간(' + fp(lv.firstBuy) + ') 이하입니다. 종가가 밴드 안으로 회복하고 거래량이 20봉 평균 1.2배 이상일 때 1차 분할(비중 50%)을 검토합니다. 2차는 ' + fp(lv.secondBuy) + '입니다.';
      } else {
        verdictLine = '현재가가 2차 매수 구간(' + fp(lv.secondBuy) + ') 이하입니다. 찐공포 4/4와 종가 회복·거래량 확인 전에는 분할을 멈춥니다. 손절 ' + fp(lv.stop) + ' 종가 이탈 시 계획 무효.';
      }
      html += '<div class="note">' + esc(verdictLine) + '</div>';
    }
    html += '<div class="note">진입 조건: 1차 진입은 종가가 그 자리 위에서 마감(장중 이탈 후 회복)하고 거래량이 20봉 평균 1.2배 이상일 때 비중 50%. 2차는 1차 진입 후에만 비중 30%, 하락 추세면 총 비중 30% 상한.</div>';

    // ATR 권장 비중
    html += '<div class="divider"></div>';
    html += '<div class="sub-title">ATR(14) 기반 권장 비중</div>';
    html += '<div class="wkbox"><div class="g3">' +
      '<div><span>ATR(14)</span><b class="num">' + (res.atr14 !== null ? fp(res.atr14) : '미확인') + '</b></div>' +
      '<div><span>ATR 비율</span><b class="num">' + (res.atrPct !== null ? res.atrPct.toFixed(2) + '%' : '미확인') + '</b></div>' +
      '<div><span>권장 비중(상한 ' + CFG.maxPositionPct + '%)</span><b class="num gold">' + (lv.posPct !== null ? '≤' + lv.posPct.toFixed(1) + '%' : '미확인') + '</b></div>' +
      '</div><div class="note">1회 허용 손실률 ' + CFG.allowLossPct + '% ÷ 손절 폭(2×ATR ' + (res.atrPct !== null ? res.atrPct.toFixed(1) + '%' : '미확인') + ') = ' +
      (lv.posPct !== null ? lv.posPct.toFixed(1) + '%' : '미확인') + ' → 상한 ' + CFG.maxPositionPct + '% 적용.</div></div>';

    el.innerHTML = html;
  }

  function renderMacro(res) {
    var el = $('#macroBody');
    if (!el) return;
    var e = res.esc, r = res.rec, env = res.env, cash = res.cash;
    var html = '';
    html += '<div class="macro-badges">' +
      '<span class="badge ' + (env.badge ? 'b-watch' : 'b-na') + '">' + esc(env.badge || '현황 미확인') + '</span>' +
      '<span class="badge sm b-hold">' + esc(env.summary) + '</span></div>';

    html += '<div class="macro-steps">';
    // 탈출
    html += '<div class="steps"><div class="steps-h"><span>탈출 4단계</span><b class="num ' + (e.count >= 3 ? 'red' : (e.count >= 2 ? 'gold' : 'muted')) + '">' + e.count + '/' + e.max + '</b></div>' +
      '<div class="segbar s4">' + e.items.map(function (x) { return '<div class="seg' + (x.hit === true ? ' on-red' : '') + '"></div>'; }).join('') + '</div>' +
      '<div class="steplist">' + e.items.map(function (x, i) {
        var vv = '미확인';
        if (x.key === 'vix') vv = x.value !== null ? fdec(x.value, 2) : '미확인';
        else if (x.key === 'dxy') vv = x.value !== null ? fdec(x.value, 2) : '미확인';
        else if (x.key === 'us10y') vv = x.value !== null ? fdec(x.value, 2) + '%' : '미확인';
        else if (x.key === 'index200') vv = x.value !== null ? fdec(x.value, 2) + (x.thr !== null ? ' / 200일선 ' + fdec(x.thr, 2) : '') : '미확인';
        var mark = x.hit === true ? '✓' : (x.hit === null ? '?' : '–');
        return '<div class="stepi' + (x.hit === true ? ' hit' : '') + (x.hit === null ? ' unk' : '') + '"><span class="si">' + mark + '</span><span>' + (i + 1) + '. ' + esc(x.label) + '</span><span class="sv num">' + esc(vv) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="stepact">' + esc(e.action) + '</div></div>';
    // 회복
    html += '<div class="steps"><div class="steps-h"><span>회복 3단계</span><b class="num ' + (r.count >= 2 ? 'mint' : 'muted') + '">' + r.count + '/' + r.max + (r.unknown ? ' <span class="dim" style="font-size:10px">미확인 ' + r.unknown + '</span>' : '') + '</b></div>' +
      '<div class="segbar s3">' + r.items.map(function (x) { return '<div class="seg' + (x.hit === true ? ' on-mint' : '') + '"></div>'; }).join('') + '</div>' +
      '<div class="steplist">' + r.items.map(function (x, i) {
        var mark = x.hit === true ? '✓' : (x.hit === null ? '?' : '–');
        var state = x.hit === true ? '충족' : (x.hit === null ? '미확인' : '미충족') + '';
        if (x.hit === true && x.sub) state += ' · ' + x.sub;
        return '<div class="stepi r' + (x.hit === true ? ' hit' : '') + (x.hit === null ? ' unk' : '') + '"><span class="si">' + mark + '</span><span>' + (i + 1) + '. ' + esc(x.label) + '</span><span class="sv">' + esc(state) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="stepact ' + (r.count >= 2 ? 'mint' : 'blue') + '">' + esc(r.action) + '</div></div>';
    html += '</div>';

    html += '<div class="cashbox"><span class="ck">현금 비중 가이드</span><span class="cv num">' + esc(cash.range || '미확인') + '</span>' +
      (cash.note ? '<span class="cn">' + esc(cash.note) + '</span>' : '') +
      '<span class="cn">탈출 0~1단계 40~50% · 2단계 50% 이상 · 3단계 60~70% · 4단계 현금화 검토 · 회복 2단계 이상+탈출 1단계 이하 → 30~40%</span></div>';
    html += '<div class="src">탈출은 VIX·달러인덱스·미 10년물·기준 지수(200일선) 입력값으로, 회복은 20일선 위 연속일·VIX 5일·반등 거래량 배수로 판정합니다. 비어 있는 항목은 미확인으로 두고 그 판정만 보류합니다.</div>';
    el.innerHTML = html;
  }

  function condRow(x, isSell) {
    var v = x.value !== null ? fdec(x.value, 1) : '미확인';
    var mark = x.hit === true ? '✓' : (x.hit === null ? '?' : '✗');
    return '<div class="cond' + (isSell ? ' sell' : '') + (x.hit === true ? ' hit' : '') + (x.hit === null ? ' unk' : '') + '">' +
      '<span class="cond-n">' + esc(x.name) + '</span>' +
      '<span class="cond-v num">' + esc(v) + '</span>' +
      '<span class="cond-t num">' + esc(x.op || '') + ' ' + (x.thr === null ? '—' : esc(String(x.thr))) + '</span>' +
      '<span class="cond-i">' + mark + '</span></div>';
  }

  function renderCriteria(res) {
    var el = $('#criteriaBody');
    if (!el) return;
    var cr = res.criteria, wk = res.weekly;
    var html = '';

    // 매수 4조건
    html += '<div class="sub-title">매수·매도 기준 (찐공포 참고용) <span class="src">기준 타임프레임: 일봉</span></div>';
    var buyBadge = cr.buyCount === 4 ? 'b-buy' : 'b-na';
    html += '<div class="cond-h"><span class="cat">매수 4조건 동시 충족 <span class="badge sm ' + buyBadge + '">' +
      (cr.buyItems ? '현재 ' + cr.buyCount + '/4' + (cr.buyUnknown ? ' (미확인 ' + cr.buyUnknown + ')' : '') : '기준 미확인') + '</span></span>' +
      '<span class="src">' + (cr.above100 === true ? '100일선 위 → 완화 기준' : (cr.above100 === false ? '100일선 아래 → 엄격 기준' : '100일선·현재가를 넣으면 기준 결정')) + '</span></div>';
    if (cr.buyItems) {
      cr.buyItems.forEach(function (x) { html += condRow(x, false); });
    } else {
      html += '<div class="note">100일선과 현재가를 넣어야 완화(100일선 위)/엄격(100일선 아래) 기준 중 어느 쪽으로 볼지 정해집니다. 엄격 기준 현재 ' + cr.strictCount + '/4.</div>';
    }
    html += '<div class="note">100일선 ' + fp(cr.ma100) + ' (' + pct(cr.ma100Gap, 1) + ') · 현재 적용: ' +
      (cr.above100 === true ? '완화(눌림, 100일선 위)' : (cr.above100 === false ? '엄격(패닉, 100일선 아래)' : '미확인')) + ' 기준' +
      '<br>완화(100일선 위) %B≤' + CFG.buyRelaxed.pctB + ' · %K≤' + CFG.buyRelaxed.k + ' · CCI≤' + CFG.buyRelaxed.cci + ' · RSI≤' + CFG.buyRelaxed.rsi +
      ' / 엄격(100일선 아래) %B≤' + CFG.buyStrict.pctB + ' · %K≤' + CFG.buyStrict.k + ' · CCI≤' + CFG.buyStrict.cci + ' · RSI≤' + CFG.buyStrict.rsi + '</div>';

    // 매도 4조건
    html += '<div class="cond-h" style="margin-top:10px"><span class="cat">매도 4조건 중 ' + CFG.sell.minCount + '개 이상 <span class="badge sm ' + (cr.sellSignal ? 'b-avoid' : 'b-na') + '">현재 ' + cr.sellCount + '/4' + (cr.sellUnknown ? ' (미확인 ' + cr.sellUnknown + ')' : '') + (cr.sellSignal ? ' · 매도 신호' : '') + '</span></span><span class="src">매도 뒤 10봉 쿨다운</span></div>';
    cr.sellItems.forEach(function (x) { html += condRow(x, true); });
    html += '<div class="note">%B≥' + CFG.sell.pctB + ' · %K≥' + CFG.sell.k + ' · CCI≥+' + CFG.sell.cci + ' · RSI≥' + CFG.sell.rsi + ' — 4개 중 3개 이상이면 매도 후보(매수 시점을 맞힌다는 뜻이 아닙니다).</div>';

    // 주봉 20주선 필터
    html += '<div class="divider"></div>';
    html += '<div class="sub-title">주봉 20주선 필터</div>';
    var wkBadge, wkCls;
    if (wk.above === true) { wkBadge = '주봉 20주선 위'; wkCls = 'b-buy'; }
    else if (wk.above === false) { wkBadge = '주봉 20주선 하회 · 추세매수 금지'; wkCls = 'b-avoid'; }
    else { wkBadge = '주봉 20주선 미확인'; wkCls = 'b-na'; }
    html += '<div class="wkbox"><span class="badge ' + wkCls + '">' + wkBadge + '</span>' +
      '<div class="g3">' +
      '<div><span>20주선</span><b class="num">' + fp(wk.ma20) + '</b></div>' +
      '<div><span>이격률</span><b class="num ' + signCls(wk.gapPct) + '">' + pct(wk.gapPct, 1) + '</b></div>' +
      '<div><span>기울기(4주)</span><b class="num ' + signCls(wk.slope) + '">' + pct(wk.slope, 2) + '</b></div>' +
      '</div>' +
      '<div class="note">주봉 20주선 아래에서는 추세매매·골든크로스 매수 신호를 끄고 극단 4/4 동시 분할만 남깁니다. 20일선·60일선 반등은 매수 근거가 아닙니다.</div></div>';

    el.innerHTML = html;
  }

  function donutSvg(persp, agree, verdict) {
    var r = 38, C = 2 * Math.PI * r;
    var acc = 0, segs = '';
    (persp || []).forEach(function (p) {
      var frac = (p.weight || 0) / 100;
      var len = C * frac;
      var col = (p.score === null) ? '#1C2A43' : ((p.verdict === verdict) ? '#F5C451' : '#2A3A57');
      segs += '<circle cx="50" cy="50" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="10" stroke-dasharray="' +
        Math.max(0.1, len - 3).toFixed(1) + ' ' + (C - len + 3).toFixed(1) + '" stroke-dashoffset="' + (-C * acc).toFixed(1) + '" transform="rotate(-90 50 50)"></circle>';
      acc += frac;
    });
    return '<svg viewBox="0 0 100 100" class="donut" aria-hidden="true"><circle cx="50" cy="50" r="' + r + '" fill="none" stroke="#1C2A43" stroke-width="10"></circle>' + segs +
      '<text x="50" y="48" text-anchor="middle" class="donut-num">' + (agree !== null ? agree + '%' : '—') + '</text>' +
      '<text x="50" y="61" text-anchor="middle" class="donut-sub">합의 일치</text></svg>';
  }
  function barColor(score) {
    if (!isNum(score)) return '#5B7FAE';
    if (score >= 65) return '#3DDC97';
    if (score >= 45) return '#F5C451';
    return '#FF8080';
  }

  function renderScorecard(res) {
    var el = $('#scoreBody');
    if (!el) return;
    var h = res.hero, persp = res.perspectives;
    var vTxt = h.verdict === '매수' ? '매수' : (h.verdict === '대기' ? '대기(관망)' : (h.verdict === '회피' ? '회피' : '미확인'));
    var html = '';
    html += '<div class="donut-row">' + donutSvg(persp, h.agree, h.verdict) +
      '<div class="donut-txt"><b>' + esc(vTxt) + (h.verdict !== '미확인' ? ' · 4개 관점 중 ' + esc(h.verdict) + ' ' + h.agreeCount + '개 (가중 ' + (h.agree !== null ? h.agree + '%' : '미확인') + ')' : '') + '</b>' +
      esc(res.env.summary) + '<br><span class="dim">도넛: 4관점 가중(30·20·20·30) 중 종합 판정과 같은 관점 = 골드, 미확인 = 어두운 칸</span></div></div>';

    html += '<div class="persp">';
    persp.forEach(function (p) {
      var s = isNum(p.score) ? p.score : 0;
      html += '<div class="pr"><div class="pr-h"><span class="pr-n">' + esc(p.name) + '</span>' +
        '<span class="badge sm b-' + (p.verdict === '매수' ? 'buy' : (p.verdict === '대기' ? 'watch' : (p.verdict === '회피' ? 'avoid' : 'na'))) + '">' + esc(p.verdict) + '</span>' +
        '<span class="pr-s num">' + (p.score !== null ? p.score : '—') + '</span></div>' +
        '<div class="bar"><span style="width:' + Math.max(0, Math.min(100, s)) + '%;background:' + barColor(p.score) + '"></span></div>' +
        '<div class="pr-d">' + esc(p.detail || '') + ' · 가중 ' + p.weight + '%</div></div>';
    });
    html += '</div>';
    html += '<div class="note">입력으로 계산할 수 없는 항목(20일 수익률·종가 위치·5일 수익률 등)은 그 관점에서 빼고, 아는 항목의 가중치만으로 환산합니다. 관점을 계산할 값이 없으면 ‘미확인’입니다.</div>';

    // 성향별 탭
    html += '<div class="divider"></div>';
    html += '<div class="tabs" role="tablist" aria-label="성향별 전략">' + res.personas.map(function (p) {
      return '<button type="button" class="tab' + (S.persona === p.key ? ' on' : '') + '" data-act="persona" data-v="' + p.key + '">' + esc(p.name) + '</button>';
    }).join('') + '</div>';
    var cur = null;
    res.personas.forEach(function (p) { if (p.key === S.persona) cur = p; });
    if (!cur) cur = res.personas[0];
    if (cur) {
      html += '<div class="pcard"><div class="pcard-h"><span class="badge b-watch">' + esc(cur.name) + '</span><span class="pcard-fit num">' +
        (cur.fit !== null ? cur.fit : '—') + '<span> /100 적합도</span></span></div>' +
        '<div class="pcard-row"><span class="pk">상황</span><span class="pv">' + esc(cur.situation) + '</span></div>' +
        '<div class="pcard-row"><span class="pk">진입</span><span class="pv">' + esc(cur.entry) + '</span></div>' +
        '<div class="pcard-row"><span class="pk">손절</span><span class="pv num">' + esc(cur.stop) + '</span></div>' +
        '<div class="pcard-row"><span class="pk">목표</span><span class="pv">' + esc(cur.target) + '</span></div>' +
        '<div class="pcard-row"><span class="pk">원칙</span><span class="pv">' + esc(cur.rule) + '</span></div>' +
        '</div>';
    }
    el.innerHTML = html;
  }

  function renderResults(res) {
    renderInputCard(res);
    renderHero(res);
    renderLevels(res);
    renderMacro(res);
    renderCriteria(res);
    renderScorecard(res);
    syncFormObjects(res);
  }

  // --------------------------------------------------------------- copy text
  function buildCopyText(res) {
    if (!res) return '';
    var h = res.hero, lv = res.levels, cr = res.criteria, wk = res.weekly, e = res.esc, r = res.rec;
    var L = [];
    L.push('[종목 타점 계산기] ' + res.name);
    if (res.price !== null) L.push('현재가 ' + fp(res.price) + (res.chgPct !== null ? ' (' + pct(res.chgPct) + ')' : '') + (res.prevClose !== null ? ' · 전일 ' + fp(res.prevClose) : ''));
    L.push('종합 점수 ' + (h.score !== null ? h.score : '미확인') + '/100 · ' + h.badge + ' — ' + h.oneliner);
    L.push('탈출 ' + h.escape + '/4' + (h.escapeUnknown ? ' (미확인 ' + h.escapeUnknown + ')' : '') + ' · 회복 ' + h.recovery + '/3' + (h.recoveryUnknown ? ' (미확인 ' + h.recoveryUnknown + ')' : '') + ' · 관점 합의 ' + (h.agree !== null ? h.agree + '%' : '미확인'));
    if (lv) {
      L.push('1차 매수 ' + fp(lv.firstBuy) + ' · 2차 매수 ' + fp(lv.secondBuy) + ' · 손절 ' + fp(lv.stop));
      L.push('1차 목표 ' + fp(lv.target1) + ' (' + lv.target1Src + ', 손익비 1:' + (lv.rr !== null ? lv.rr.toFixed(2) : '미확인') + ') · 2차 목표 ' + fp(lv.target2));
      L.push('현재가 기준 손익비 1:' + (lv.rrNow !== null ? lv.rrNow.toFixed(2) : '미확인') + ' · ATR 권장 비중 ' + (lv.posPct !== null ? '≤' + lv.posPct.toFixed(1) + '%' : '미확인') + ' (ATR ' + (res.atrPct !== null ? res.atrPct.toFixed(2) + '%' : '미확인') + ')');
    } else {
      L.push('타점: 볼린저 하단을 입력하면 계산됩니다');
    }
    L.push('매수 4조건 ' + (cr.buyItems ? cr.buyCount + '/4 (' + (cr.mode === 'relaxed' ? '완화' : '엄격') + ' 기준)' : '미확인') +
      ' · 매도 4조건 ' + cr.sellCount + '/4' + (cr.sellSignal ? ' (매도 신호)' : ''));
    L.push('주봉 20주선 ' + (wk.above === true ? '위' : (wk.above === false ? '아래 (추세매수 금지)' : '미확인')) +
      (wk.ma20 !== null ? ' · ' + fp(wk.ma20) + ' (이격 ' + pct(wk.gapPct, 1) + ', 기울기 ' + pct(wk.slope, 2) + ')' : ''));
    L.push('탈출: ' + e.items.map(function (x) { return x.label + ' ' + (x.hit === true ? '✓' : (x.hit === null ? '?' : '✗')); }).join(' / '));
    L.push('회복: ' + r.items.map(function (x) { return x.label + ' ' + (x.hit === true ? '✓' : (x.hit === null ? '?' : '✗')); }).join(' / '));
    if (res.env.badge) L.push('지수환경 ' + res.env.score + ' · ' + res.env.badge + ' · 현금 가이드 ' + (res.cash.range || '미확인'));
    L.push('4관점: ' + res.perspectives.map(function (p) { return p.name + ' ' + (p.score !== null ? p.score : '미확인') + '(' + p.verdict + ')'; }).join(' · '));
    if (h.warn) L.push('⚠ ' + h.warn);
    if (h.adjusted && h.adjusted.length) L.push('점수 조정: ' + h.adjusted.map(function (a) { return a.k + ' ' + (a.v > 0 ? '+' : '') + a.v; }).join(' · '));
    L.push('');
    L.push('이 계산은 지표 정리·리스크 관리 참고용이며 매매 권유가 아닙니다. 투자 판단과 책임은 본인에게 있습니다.');
    return L.join('\n');
  }

  // 결과 복사: 앱 화면(웹뷰)에서는 브라우저의 클립보드 API 가 동작하지 않으므로,
  // 결과를 고를 수 있는 글상자(textarea)로 보여 주고 길게 눌러 복사하게 한다.
  // (document.execCommand('copy') 가 되는 환경이면 곧바로 복사도 해 본다.)
  function doCopy() {
    var t = buildCopyText(S.lastRes);
    if (!t) return;
    var panel = $('#copyPanel');
    var box = $('#copyBox');
    if (box) box.value = t;
    if (panel) panel.hidden = false;
    if (box) { try { box.focus(); if (box.select) box.select(); } catch (e) { /* ignore */ } }
    var done = false;
    try { if (document.execCommand) done = document.execCommand('copy'); } catch (e) { done = false; }
    if (done) toast('결과를 복사했어요');
    else toast('아래 상자에서 길게 눌러 전체를 복사하세요');
    if (panel && panel.scrollIntoView) { try { panel.scrollIntoView({ block: 'center' }); } catch (e) { /* ignore */ } }
  }

  // ------------------------------------------------------------------ events
  function recalc() {
    var res = compute(S.values);
    S.lastRes = res;
    renderResults(res);
  }

  function setEdit(on) {
    S.edit = !!on;
    ssSet(SS.edit, S.edit ? '1' : '0');
    recalc();
  }

  function applyCollapsed() {
    Object.keys(S.collapsed).forEach(function (id) {
      if (S.collapsed[id]) {
        var c = document.getElementById('card-' + id);
        if (c && c.classList) c.classList.add('collapsed');
        var hb = document.querySelector ? document.querySelector('[data-card="' + id + '"]') : null;
        if (hb) hb.setAttribute('aria-expanded', 'false');
      }
    });
  }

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
      ssSet(SS.collapsed, JSON.stringify(S.collapsed));
    } else if (act === 'edit') {
      setEdit(!S.edit);
      if (S.edit) {
        var ci = document.getElementById('card-input');
        if (ci && ci.scrollIntoView) { try { ci.scrollIntoView({ block: 'start' }); } catch (e) { /* ignore */ } }
      }
    } else if (act === 'gotoedit') {
      if (!S.edit) setEdit(true);
      var ci2 = document.getElementById('card-input');
      if (ci2 && ci2.scrollIntoView) { try { ci2.scrollIntoView({ block: 'start' }); } catch (e) { /* ignore */ } }
    } else if (act === 'seg') {
      var key = t.getAttribute('data-key');
      var v = t.getAttribute('data-v');
      if (key) { saveField(key, v == null ? '' : v); recalc(); }
    } else if (act === 'pctbmode') {
      var pv = t.getAttribute('data-v') === '0' ? '0' : '1';
      saveField('pctBAuto', pv);
      recalc();
    } else if (act === 'persona') {
      S.persona = t.getAttribute('data-v');
      ssSet(SS.persona, S.persona);
      if (S.lastRes) renderScorecard(S.lastRes);
    } else if (act === 'load') {
      loadValuesFromStore();
      S.confirmReset = false;
      recalc();
      toast('저장된 수치를 불러왔어요');
    } else if (act === 'reset') {
      S.confirmReset = true;
      syncFormObjects(S.lastRes);
    } else if (act === 'resetcancel') {
      S.confirmReset = false;
      syncFormObjects(S.lastRes);
    } else if (act === 'resetgo') {
      for (var i = 0; i < FIELDS.length; i++) lsDel(LS + FIELDS[i].key);
      lsDel(LS + 'pctBAuto');
      S.confirmReset = false;
      loadValuesFromStore();
      recalc();
      toast('저장값을 지우고 예시 수치로 되돌렸어요');
    } else if (act === 'copy') {
      doCopy();
    } else if (act === 'copyclose') {
      var p = $('#copyPanel');
      if (p) p.hidden = true;
    }
  }

  function onInput(ev) {
    var t = ev && ev.target;
    if (!t || !t.getAttribute) return;
    var key = t.getAttribute('data-key');
    if (!key) return;
    var v = String(t.value == null ? '' : t.value);
    saveField(key, v);
    var fld = null;
    for (var i = 0; i < FIELDS.length; i++) if (FIELDS[i].key === key) fld = FIELDS[i];
    if (fld && fld.kind === 'num') markBad(t, 'num', v);
    recalc();
  }

  // ---------------------------------------------------------------------- init
  function init() {
    S.edit = ssGet(SS.edit) === '1';
    var pe = ssGet(SS.persona);
    if (pe === 'trend' || pe === 'contrarian' || pe === 'defensive') S.persona = pe;
    try {
      var c = JSON.parse(ssGet(SS.collapsed) || 'null');
      if (c && typeof c === 'object') S.collapsed = c;
    } catch (e) { /* ignore */ }
    loadValuesFromStore();
    buildForm();
    applyCollapsed();
    document.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-act]') : null;
      if (t) onAction(t);
    });
    document.addEventListener('input', onInput);
    recalc();
  }

  // 테스트용(하네스에서 계산 함수를 직접 부를 수 있게)
  if (typeof window !== 'undefined') {
    window.__stockCalc = { compute: compute, pnum: pnum, ex: EX, fields: FIELDS };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
