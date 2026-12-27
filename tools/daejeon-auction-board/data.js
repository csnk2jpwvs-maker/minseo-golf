/* 대전 소형 오피스텔 경매 보드 — 데이터 (정적 스냅샷, 기준 2026-12-23 17:30)
 * 출처: 법원경매정보 · 스탁비드 · 경매제로 · 리치고 · 미공 공개자료 (2026-12-23 17:30 스캔)
 * 단위: 금액은 만 원. ratio 는 원문 표기 그대로 "감정가 대비 최저가 비율(%)" —
 *       34 = 감정가의 34%(66% 할인) 를 뜻한다. 원문에 없는 값은 null → 화면에서 "미확인".
 */
window.AUCTION_DATA = {
  meta: {
    title: "대전 소형 오피스텔 경매 보드",
    scanDate: "2026-12-23",
    scanLabel: "2026-12-23(수) 17:30",
    scheduleLabel: "공개 경매자료 스캔",
    conditions: "대전광역시 · 오피스텔·도시형생활주택(상가·근린 제외) · 전용 25~36㎡ · 2회 이상 유찰 · 최저가 6,000만 원 이하",
    sourceLabel: "공개 경매 공개자료 스캔(2026-12-23 기준)",
    sourceDetail: "스탁비드 · 경매제로 · 리치고 · 미공 · 대법원 법원경매정보 공개자료",
    limitNote: "권리관계는 공개 요약 기준이며 매각물건명세서·등기부 원문은 열람하지 않았어요. 매각기일·최저가는 변경·연기·취하될 수 있어요.",
    purposeNote: "모의입찰·시세 감각용 참고 보드 — 실제 입찰·투자 판단과 책임은 본인에게 있어요."
  },
  items: [
    /* ── 조건 충족 (4) : 기준 사례 2 + 12-23 신규 2 ── */
    {
      id: "2026타경600740-11", caseNo: "2026타경600740", seq: 11,
      status: "match", base: true,
      addr: "대전 유성구 봉명동 683-3 2층 203호",
      kind: null, built: null, area: 29.57, pyeong: 8.9, pyeongEst: false,
      appraisal: 11200, minPrice: 5488, ratio: 49, fails: 2, failNote: null,
      date: "2026-12-16", time: null, place: null, decision: null,
      bidDeposit: null, closed: true,
      result: "낙찰 5,617만 원(50.2%) · 타 물건 5,647만 원까지",
      risk: "unknown", riskNote: "권리관계 상세 메모 없음(기준 사례)",
      gap: null,
      memo: "12-16 낙찰 완료 · 5,617만 원(50.2%) · 타 물건 5,647만 원까지",
      rights: [
        "기준 사례(2026-12-22 등록) — 2026-12-16 낙찰 완료",
        "낙찰가 5,617만 원(50.2%) · 타 물건 5,647만 원까지",
        "권리관계·용도·준공년도 상세 메모 없음(미확인)"
      ],
      extra: null,
      extraNote: "권리관계 상세 메모가 없어 추가 인수 부담을 계산할 수 없어요.",
      market: null,
      verdict: "기준 사례 — 12-16 낙찰 완료",
      checks: ["낙찰가 5,617만 원(50.2%) 기록 확인", "같은 건물 403호(기일 변경) 새 기일 나오면 비교"],
      taxRate: 4.6
    },
    {
      id: "2026타경600740-7", caseNo: "2026타경600740", seq: 7,
      status: "match", base: true,
      addr: "대전 유성구 봉명동 683-3 4층 403호",
      kind: null, built: null, area: 29.57, pyeong: 8.9, pyeongEst: false,
      appraisal: 11300, minPrice: 5537, ratio: 49, fails: 2, failNote: null,
      date: null, time: null, place: null, decision: null,
      bidDeposit: null, closed: false,
      result: "2026-12-16 기일 변경 · 새 기일 미정",
      risk: "unknown", riskNote: "권리관계 상세 메모 없음(기준 사례)",
      gap: null,
      memo: "12-16 기일 변경 · 새 기일 미정 (유찰 시 3,876만 원·34% 예정)",
      rights: [
        "기준 사례(2026-12-22 등록) — 2026-12-16 기일 변경",
        "새 기일 미정 · 유찰 시 3,876만 원(34%) 예정",
        "권리관계·용도·준공년도 상세 메모 없음(미확인)"
      ],
      extra: null,
      extraNote: "권리관계 상세 메모가 없어 추가 인수 부담을 계산할 수 없어요.",
      market: null,
      verdict: "기준 사례 — 기일 변경, 새 기일 미정",
      checks: ["새 매각기일·최저가 다음 점검에서 확인", "유찰 시 최저가 3,876만 원(34%) 예상 확인", "등기부·매각물건명세서 원문 확인"],
      taxRate: 4.6
    },
    {
      id: "2026타경600808-1", caseNo: "2026타경600808", seq: 1,
      status: "match", base: false,
      addr: "대전 유성구 봉명동 448-5 리베라아이누리 12층 1218호 (계룡로74번길 20)",
      kind: "오피스텔(공동주택·도시형생활주택)", built: 2011, area: 28.66, pyeong: 8.7, pyeongEst: false,
      appraisal: 6900, minPrice: 2367, ratio: 34, fails: 3, failNote: null,
      date: "2026-12-24", time: "10:00", place: "본관 제106호", decision: "2026-12-31",
      bidDeposit: "237만 원 (최저가의 10%)", closed: false,
      result: null,
      risk: "yes", riskNote: "임차보증금 7,000만 원 이상 추가 인수",
      gap: null,
      memo: "HUG 대위변제 임차권등기 — 임차보증금 7,000만 원 이상 추가 인수",
      rights: [
        "주택임차권등기 2024-09-24 제118134호",
        "임차보증금 7,000만 → 7,350만 원 · 전입 2020-09-11 · 배당요구 없음 → 잔액 매수인 인수",
        "경매신청채권자: HUG(대위변제 승계인)",
        "시세 참고: 같은 건물 37.17㎡ 실거래 6,300~7,000만 원(2025년), 44.32㎡ 9,300만 원(2026-10-28) · 전월세 500/42~45만 원",
        "결론: 함정 — '2,367만 원'에 낚이면 안 되는 케이스 (시세 6,000~7,000만 원보다 비쌈)"
      ],
      extra: 7000,
      extraNote: "낙찰가 + 인수 보증금 7,000만 원 이상 — 배당 결과에 따라 잔액 변동",
      market: "같은 건물 37.17㎡ 실거래 6,300~7,000만 원(2025년), 44.32㎡ 9,300만 원(2026-10-28) · 전월세 500/42~45만 원",
      verdict: "함정 — '2,367만 원'에 낚이면 안 되는 케이스",
      checks: [
        "배당요구 없음 기재 — 매각물건명세서 원문 확인",
        "임차보증금 7,000만 → 7,350만 원 증가 사유 확인",
        "HUG 대위변제 승계 범위·잔액 확인",
        "등기부(임차권등기 2024-09-24 제118134호) 원문 확인",
        "관리사무소 최근 3년치 공용 관리비 체납 확인",
        "12-24 기일 결과 다음 점검에서 확인"
      ],
      taxRate: 1.1
    },
    {
      id: "2026타경600931-1", caseNo: "2026타경600931", seq: 1,
      status: "match", base: false,
      addr: "대전 유성구 봉명동 640-6 라온팰리스 1동 11층 1106호 (문화원로 117)",
      kind: "도시형생활주택(법원 표기 아파트)", built: 2019, area: 29.64, pyeong: 9.0, pyeongEst: false,
      appraisal: 11800, minPrice: 4047, ratio: 34, fails: 3, failNote: null,
      date: "2026-12-24", time: "10:00", place: "본관 제106호", decision: "2026-12-31",
      bidDeposit: "405만 원 (최저가의 10%)", closed: false,
      result: null,
      risk: "yes", riskNote: "임차보증금 1억 2,000만 원 추가 인수",
      gap: null,
      memo: "HUG 대위변제 임차권등기 — 임차보증금 1억 2,000만 원 추가 인수",
      rights: [
        "주택임차권등기 2024-10-02 제121802호",
        "임차보증금 1억 2,000만 원 · 전입 2022-09-26 · 배당요구 없음 → 잔액 매수인 인수",
        "경매신청채권자: HUG(대위변제 승계인)",
        "시세 참고: 같은 건물 29.64~29.97㎡ 실거래 1억 500~1억 2,800만 원(최근 1년 7건)",
        "결론: 함정 — '4,047만 원'에 낚이면 안 되는 케이스 (실질 취득원가 ≈ 1억 2,000만 원 수준 추가 → 시세와 차이 없음)"
      ],
      extra: 12000,
      extraNote: "낙찰가 + 인수 보증금 1억 2,000만 원 — 시세(1억~1.3억)와 차이 없음",
      market: "같은 건물 29.64~29.97㎡ 실거래 1억 500~1억 2,800만 원(최근 1년 7건)",
      verdict: "함정 — '4,047만 원'에 낚이면 안 되는 케이스",
      checks: [
        "배당요구 없음 기재 — 매각물건명세서 원문 확인",
        "임차보증금 1억 2,000만 원 잔액 확인",
        "HUG 대위변제 승계 범위 확인",
        "등기부(임차권등기 2024-10-02 제121802호) 원문 확인",
        "관리사무소 최근 3년치 공용 관리비 체납 확인",
        "12-24 기일 결과 다음 점검에서 확인"
      ],
      taxRate: 1.1
    },

    /* ── 근접 (8) : 조건 1개 어긋남 · 시세 감각용 ── */
    {
      id: "2025타경503829-1", caseNo: "2025타경503829", seq: 1,
      status: "near", base: false,
      addr: "대전 유성구 관평동 1354 중앙하이츠 2층 207호",
      kind: "오피스텔(업무시설, 현황 주거용)", built: null, area: 23.25, pyeong: 7.0, pyeongEst: false,
      appraisal: 11300, minPrice: 5537, ratio: 49, fails: 5, failNote: null,
      date: "2027-01-11", time: "10:00", place: null, decision: null,
      bidDeposit: null, closed: false, result: null,
      risk: "none", riskNote: "인수 권리 없음 — HF 확약서로 임차권등기 말소·대항력 포기 특약",
      gap: "면적 -1.75㎡",
      memo: "HF 확약서로 임차권등기 말소·대항력 포기 특약 — 인수 권리 없음",
      rights: [
        "주택임차권등기(보증금 1억 500만 원, HF) — 확약서로 '보증금 전액 변제 여부와 무관하게 말소·인수 안 됨' 특약",
        "인수 권리 없음 — 이번 물건 중 권리가 가장 깨끗",
        "유찰 시 2027-02-15 3,876만 원(34%) 예정"
      ],
      extra: 0,
      extraNote: "인수 권리 없음 — 추가 인수 보증금 0원 (HF 확약서 조건)",
      market: null,
      verdict: "권리 가장 깨끗 — 모의입찰 1순위 후보",
      checks: [
        "HF 확약서 '말소·인수 안 됨' 특약 문구 원문 확인",
        "등기부 원문 확인(임차권등기 말소 조건)",
        "관리사무소 최근 3년치 공용 관리비 체납 확인",
        "실제 단기임대 4주 시세 3곳 이상 비교"
      ],
      taxRate: 4.6
    },
    {
      id: "2025타경502631-1", caseNo: "2025타경502631", seq: 1,
      status: "near", base: false,
      addr: "대전 유성구 봉명동 640-6 라온팰리스 1동 4층 404호",
      kind: "도시형생활주택(법원 표기 오피스텔)", built: 2019, area: 29.97, pyeong: 9.1, pyeongEst: false,
      appraisal: 13200, minPrice: 6468, ratio: 49, fails: 8, failNote: "재매각 포함",
      date: "2026-12-24", time: "10:00", place: null, decision: null,
      bidDeposit: null, closed: false, result: null,
      risk: "caution", riskNote: "인수 권리 없음(청구권 포기) — 단, 토지 별도등기·주차 0.61대 주의",
      gap: "가격 +468만 원 초과",
      memo: "HUG 청구권 포기 조건 매각(인수 없음) · 토지 별도등기·주차 0.61대 주의",
      rights: [
        "명세서 비고: HUG 임차보증금반환청구권 포기 조건 매각 → 인수 권리 없음",
        "전입 2022-03-21 vs 말소기준 2022-10-05 → 선순위지만 포기 조건",
        "토지 별도등기 있음 — 2018년 약정·환매특약",
        "주차 세대당 0.61대 · 2019년 준공 · 실거래 1억 1,000~1억 2,800만 원",
        "유찰 시 2027-01-28 4,528만 원(34%) → 모든 조건 100% 부합 (다음 점검 최우선 확인)"
      ],
      extra: 0,
      extraNote: "HUG 청구권 포기 조건 매각 → 인수 0원. 단 토지 별도등기는 별도 확인",
      market: "실거래 1억 1,000~1억 2,800만 원 · 주차 세대당 0.61대",
      verdict: "조건부 공부용 — HUG 잔액 포기 약속은 좋지만 토지 별도등기·주차가 걸림",
      checks: [
        "HUG 청구권 포기 특약 문구 원문 확인",
        "토지 별도등기(2018년 약정·환매특약) 내용 확인",
        "주차 대수(세대당 0.61대) 확인",
        "관리사무소 최근 3년치 공용 관리비 체납 확인",
        "12-24 유찰 시 2027-01-28 기일·4,528만 원(34%) 반영 확인"
      ],
      taxRate: 1.1
    },
    {
      id: "2025타경504144-1", caseNo: "2025타경504144", seq: 1,
      status: "near", base: false,
      addr: "대전 서구 둔산동 1369 넥서스밸리 비동 13층 1320호",
      kind: "오피스텔", built: null, area: 24.11, pyeong: 7.3, pyeongEst: false,
      appraisal: 4900, minPrice: 1176, ratio: 24, fails: 4, failNote: "재매각",
      date: "2026-12-24", time: "10:00", place: null, decision: null,
      bidDeposit: "최저가의 20% (재매각)", closed: false, result: null,
      risk: "yes", riskNote: "임차권등기 보증금 4,500만 원(배당요구) 잔액 인수 위험",
      gap: "면적 -0.89㎡",
      memo: "임차권등기 보증금 4,500만 원(배당요구) 잔액 인수 위험 · 재매각 보증금 20%",
      rights: [
        "주택임차권등기 보증금 4,500만 원 · 전입 2023-02-20 · 배당요구 있음 → 배당 결과에 따라 잔액 매수인 인수 위험",
        "재매각 건 — 입찰보증금 최저가의 20%",
        "실거래 3,800~4,100만 원"
      ],
      extra: 4500,
      extraNote: "보증금 4,500만 원 중 배당 미충족 잔액 인수 위험 — 보수적으로 4,500만 원 반영",
      market: "실거래 3,800~4,100만 원",
      verdict: "잔액 인수 위험 — 실질 취득원가로 비교",
      checks: [
        "배당요구 내용·배당순위 확인(잔액 인수 여부)",
        "재매각 입찰보증금 20% 확인",
        "등기부 원문 확인",
        "관리사무소 최근 3년치 공용 관리비 체납 확인",
        "12-24 기일 결과 다음 점검에서 확인"
      ],
      taxRate: 4.6
    },
    {
      id: "2025타경502290-1", caseNo: "2025타경502290", seq: 1,
      status: "near", base: false,
      addr: "대전 서구 갈마동 912 좋은하루 1동 2층 203호",
      kind: "도시형생활주택(법원 표기 아파트)", built: null, area: 22.11, pyeong: 6.7, pyeongEst: false,
      appraisal: 5400, minPrice: 74.6, ratio: 1.4, fails: 12, failNote: null,
      date: "2027-01-19", time: "10:00", place: null, decision: null,
      bidDeposit: "최저가의 20%", closed: false, result: null,
      risk: "yes", riskNote: "선순위 대항력 임차인 보증금 5,000만 원 (경매신청채권자 본인)",
      gap: "면적 -2.89㎡",
      memo: "선순위 대항력 임차인 보증금 5,000만 원 → 실질 약 5,000만 원",
      rights: [
        "선순위 대항력 임차인 보증금 5,000만 원 (전입 2016-07-26, 경매신청채권자 본인) → 실질 약 5,000만 원",
        "입찰보증금 최저가의 20%"
      ],
      extra: 5000,
      extraNote: "선순위 대항력 임차인 보증금 5,000만 원 → 실질 약 5,000만 원",
      market: null,
      verdict: "미끼 — '75만 원'에 낚이면 안 되는 케이스 (실질 약 5,000만 원)",
      checks: [
        "임차인 대항력 요건(전입 2016-07-26·주민등록) 확인",
        "경매신청채권자가 임차인 본인인지 확인",
        "입찰보증금 20% 확인",
        "등기부·매각물건명세서 원문 확인",
        "관리사무소 최근 3년치 공용 관리비 체납 확인"
      ],
      taxRate: 1.1
    },
    {
      id: "2026타경601475-1", caseNo: "2026타경601475", seq: 1,
      status: "near", base: false,
      addr: "대전 유성구 봉명동 540-8 해나래 6층 605호",
      kind: "도시형생활주택", built: null, area: 18.89, pyeong: 5.7, pyeongEst: false,
      appraisal: 10900, minPrice: 5341, ratio: 49, fails: 2, failNote: null,
      date: "2027-01-14", time: "10:00", place: null, decision: null,
      bidDeposit: null, closed: false, result: null,
      risk: "yes", riskNote: "임차권등기 보증금 1억 원(대항력) 인수 위험",
      gap: "면적 -6.1㎡",
      memo: "임차권등기 보증금 1억 원 인수 위험 · 면적 -6.1㎡",
      rights: ["임차권등기 보증금 1억 원(대항력) → 잔액 인수 위험"],
      extra: 10000,
      extraNote: "임차권등기 보증금 1억 원 인수 위험 — 보수적으로 1억 원 반영",
      market: null,
      verdict: "면적 -6.1㎡ + 보증금 1억 인수 위험",
      checks: [
        "임차인 전입일 vs 말소기준권리 확인",
        "잔액 인수 여부 매각물건명세서 원문 확인",
        "등기부 원문 확인",
        "관리사무소 최근 3년치 공용 관리비 체납 확인"
      ],
      taxRate: 1.1
    },
    {
      id: "2026타경600131-1", caseNo: "2026타경600131", seq: 1,
      status: "near", base: false,
      addr: "대전 유성구 봉명동 537-6 대양오피스텔 9층 917호",
      kind: "오피스텔", built: 1997, area: 64.66, pyeong: 19.6, pyeongEst: false,
      appraisal: 6600, minPrice: 2264, ratio: 34, fails: 3, failNote: null,
      date: "2027-01-14", time: "10:00", place: null, decision: null,
      bidDeposit: null, closed: false, result: null,
      risk: "none", riskNote: "인수 권리 없음·임차인 없음",
      gap: "면적 초과 (19.6평)",
      memo: "면적 초과 · 1997년 준공 · 인수 권리 없음·임차인 없음",
      rights: [
        "인수 권리 없음 · 임차인 없음",
        "1997년 준공",
        "면적을 넓히면 평당 116만 원대도 있음"
      ],
      extra: 0,
      extraNote: "인수 권리 없음·임차인 없음 → 추가 인수 0원",
      market: null,
      verdict: "면적 초과(19.6평) — 임차인 없음·권리 깨끗",
      checks: [
        "등기부 원문 확인",
        "1997년 준공 — 건물 노후도 현장 확인",
        "관리사무소 최근 3년치 공용 관리비 체납 확인",
        "면적 초과(19.6평) 임대 수요·시세 확인"
      ],
      taxRate: 4.6
    },
    {
      id: "2025타경503678-1", caseNo: "2025타경503678", seq: 1,
      status: "near", base: false,
      addr: "대전 유성구 봉명동 549-1 사이언스타운주상복합 6층 602호",
      kind: "오피스텔(주상복합)", built: null, area: 69.41, pyeong: 21.0, pyeongEst: false,
      appraisal: 20000, minPrice: 1647, ratio: 8, fails: 7, failNote: null,
      date: "2026-12-31", time: "10:00", place: null, decision: null,
      bidDeposit: null, closed: false, result: null,
      risk: "caution", riskNote: "선순위 임차인 보증금 1억 6,500만 원 — 인수 여부·잔액 확인 필요",
      gap: "면적 초과 (21평)",
      memo: "면적 초과 + 선순위 임차인 보증금 1억 6,500만 원 — 초저가의 이유",
      rights: [
        "선순위 임차인 보증금 1억 6,500만 원 → 초저가의 이유",
        "인수 여부·배당요구 여부는 매각물건명세서 원문 확인 필요(미확인)"
      ],
      extra: 16500,
      extraNote: "선순위 임차인 보증금 1억 6,500만 원 — 인수 여부·잔액 명세서 확인 전까지 보수적으로 반영",
      market: null,
      verdict: "면적 초과 + 선순위 보증금 1억 6,500만 원 → 초저가의 이유",
      checks: [
        "선순위 임차인 대항력·배당요구·인수 여부 원문 확인",
        "등기부 원문 확인",
        "관리사무소 최근 3년치 공용 관리비 체납 확인",
        "12-31 기일 결과 다음 점검에서 확인"
      ],
      taxRate: 4.6
    },
    {
      id: "2025타경504110-1", caseNo: "2025타경504110", seq: 1,
      status: "near", base: false,
      addr: "대전 대덕구 신탄진동 138-9 트윈스아파트 2층 203호",
      kind: "오피스텔(주거용)", built: null, area: 68.36, pyeong: 20.7, pyeongEst: false,
      appraisal: 15600, minPrice: 7644, ratio: 49, fails: 5, failNote: null,
      date: "2027-01-13", time: "10:00", place: null, decision: null,
      bidDeposit: null, closed: false, result: null,
      risk: "yes", riskNote: "임차권등기 대항력 있음 — 보증금액 미확인",
      gap: "면적·가격 초과",
      memo: "면적·가격 초과 + 임차권등기 대항력 있음",
      rights: ["임차권등기 대항력 있음 → 보증금 인수 위험 (보증금액 미확인)"],
      extra: null,
      extraNote: "임차권등기 대항력 있음 — 보증금액 미확인(매각물건명세서 원문 확인 필요)",
      market: null,
      verdict: "면적·가격 초과 + 임차권등기 대항력 있음",
      checks: [
        "임차권등기 보증금액·전입일 원문 확인",
        "등기부 원문 확인",
        "관리사무소 최근 3년치 공용 관리비 체납 확인"
      ],
      taxRate: 4.6
    },

    /* ── 제외 (3) : 공부상 상가·근린생활시설 ── */
    {
      id: "2025타경503601-1", caseNo: "2025타경503601", seq: 1,
      status: "exclude", base: false,
      addr: "대전 서구 탄방동 80-1 둔산쇼핑전자타운 5층 553호",
      kind: "근린생활시설(상가)", built: 1994, area: 33.82, pyeong: 10.2, pyeongEst: true,
      appraisal: null, minPrice: 1008, ratio: 24, fails: 4, failNote: null,
      date: "2027-01-05", time: null, place: null, decision: null,
      bidDeposit: null, closed: false, result: null,
      risk: "none", riskNote: "인수 권리 없음·임차인 없음 (현황조사 폐문부재)",
      gap: "공부상 근린생활시설(상가) — 조건상 제외",
      memo: "공부상 근린생활시설(상가) · 1994년 준공 · 현황조사 폐문부재",
      rights: [
        "공부상 근린생활시설(상가) — '상가·근린 복합 제외' 조건으로 본표에서 제외",
        "인수 권리 없음 · 임차인 없음",
        "현황조사 폐문부재 — 누가 사는지 직접 확인 필요",
        "1994년 준공"
      ],
      extra: 0,
      extraNote: "인수 권리 없음·임차인 없음 (현황조사 폐문부재) → 추가 인수 0원",
      market: null,
      verdict: "제외 — 공부상 상가(근린생활시설)",
      checks: ["현황조사 폐문부재 — 점유자 직접 확인", "등기부·건축물대장 용도(근린생활시설) 확인", "관리사무소 관리비 체납 확인"],
      taxRate: 4.6
    },
    {
      id: "2025타경503601-3", caseNo: "2025타경503601", seq: 3,
      status: "exclude", base: false,
      addr: "대전 서구 탄방동 80-1 둔산쇼핑전자타운 5층 555호",
      kind: "근린생활시설(상가)", built: 1994, area: 31.76, pyeong: 9.6, pyeongEst: true,
      appraisal: null, minPrice: 792, ratio: 24, fails: 4, failNote: null,
      date: "2027-01-05", time: null, place: null, decision: null,
      bidDeposit: null, closed: false, result: null,
      risk: "unknown", riskNote: "권리관계 상세 미확인",
      gap: "공부상 근린생활시설(상가) — 조건상 제외",
      memo: "같은 상가 건물 5층 · 4회 유찰 · 792만 원(감정가의 24%)",
      rights: ["공부상 근린생활시설(상가) — '상가·근린 복합 제외' 조건으로 제외", "권리관계 상세 미확인"],
      extra: null,
      extraNote: "권리관계 상세 메모 없음(제외 물건)",
      market: null,
      verdict: "제외 — 공부상 상가(근린생활시설)",
      checks: ["등기부·매각물건명세서 원문 확인", "점유자 현황 확인", "건축물대장 용도(근린생활시설) 확인"],
      taxRate: 4.6
    },
    {
      id: "2025타경503597-1", caseNo: "2025타경503597", seq: 1,
      status: "exclude", base: false,
      addr: "대전 서구 탄방동 80-1 둔산쇼핑전자타운 5층 545호",
      kind: "근린생활시설(상가)", built: 1994, area: 19.14, pyeong: 5.8, pyeongEst: true,
      appraisal: null, minPrice: 980, ratio: 49, fails: 2, failNote: null,
      date: "2027-01-04", time: null, place: null, decision: null,
      bidDeposit: null, closed: false, result: null,
      risk: "unknown", riskNote: "권리관계 상세 미확인",
      gap: "공부상 근린생활시설(상가) — 조건상 제외",
      memo: "같은 상가 건물 5층 · 2회 유찰 · 980만 원(감정가의 49%)",
      rights: ["공부상 근린생활시설(상가) — '상가·근린 복합 제외' 조건으로 제외", "권리관계 상세 미확인"],
      extra: null,
      extraNote: "권리관계 상세 메모 없음(제외 물건)",
      market: null,
      verdict: "제외 — 공부상 상가(근린생활시설)",
      checks: ["등기부·매각물건명세서 원문 확인", "점유자 현황 확인", "건축물대장 용도(근린생활시설) 확인"],
      taxRate: 4.6
    }
  ],
  glossary: [
    { t: "감정가", lv: "basic", d: "법원이 정한 집값 기준. '출발선에 적힌 가격표'예요. 여기서부터 유찰할 때마다 20~30%씩 내려가요." },
    { t: "유찰", lv: "basic", d: "입찰자가 없어서 안 팔린 것. '다음 회차에 할인해서 다시 파는 것'이에요. 대전 물건은 보통 감정가 100% → 70% → 49% → 34% 순으로 내려가요." },
    { t: "최저가", lv: "basic", d: "이번 회차에 부를 수 있는 가장 낮은 가격. 입찰보증금은 보통 최저가의 10%, 재매각 건은 20%인 경우도 있어요." },
    { t: "매각기일", lv: "basic", d: "법원이 실제로 입찰을 받는 날. 시간이 적힌 이 목록의 물건은 모두 10:00에 시작해요." },
    { t: "말소기준권리", lv: "check", d: "'빚 줄 서는 기준 날짜'. 근저당·압류·강제경매 중 가장 빠른 날짜 하나예요. 이 날짜 이후에 붙은 빚·등기는 낙찰로 사라지고, 이전 것은 내가 인수할 수 있어요." },
    { t: "대항력", lv: "danger", d: "세입자의 '먼저 왔다는 힘'. 은행(근저당)보다 전입일이 하루라도 빠르면, 못 받은 보증금을 낙찰자가 대신 줘야 해요." },
    { t: "임차권등기", lv: "danger", d: "세입자가 보증금을 못 받고 이사 가면서 등기부에 남긴 '돈 아직 못 받음' 표식. 날짜가 최근이어도 실제 최초 전입일을 봐야 해요." },
    { t: "배당요구", lv: "basic", d: "세입자가 '집 판 돈에서 내 보증금 먼저 달라'고 신청한 것. 신청했으면 그만큼은 배당으로 받아 가요." },
    { t: "인수 권리", lv: "check", d: "낙찰자가 그대로 떠안는 권리·보증금. '인수 권리 없음'이면 깨끗하고, '잔액 매수인 인수'면 최저가에 없는 돈을 더 내야 해요." },
    { t: "HUG 대위변제", lv: "check", d: "집주인 대신 보증보험사(HUG·HF)가 세입자에게 보증금을 먼저 주고 그 권리를 이어받은 것. 경매를 신청한 쪽이 보통 이 회사예요." },
    { t: "청구권 포기", lv: "basic", d: "HUG·세입자가 '못 받은 나머지 보증금은 낙찰자한테 달라고 안 할게'라고 약속한 특별 조건 → 인수 0원." },
    { t: "토지 별도등기", lv: "danger", d: "집은 깨끗한데 그 건물이 선 땅에 옛날 빚·약속(환매특약 등)이 남아 있다는 표시 → 초보자는 패스!" }
  ]
};
