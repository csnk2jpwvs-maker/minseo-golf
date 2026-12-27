/* 레슨 증상 찾기 — 데이터 (노션 ‘골프 레슨프로 지식 & 설명 노트’ 토글 2·3에서 2026-12-25 추출)
 * symptoms: 토글 2 ‘증상별 빠른 찾기’ 표 30행 원문 그대로 (row·conceptNote·line — 앞 6행 기존 + 8행 2026-12-25 AI 초안 + 16행 2026-12-26 AI 초안)
 *   뒤 24행: draft=true · refs=[TGM 7판 PDF 쪽 이미지로 확인한 코드·쪽수(confirmed) | 적용·추론(applied)]
 * concepts: 토글 3 ‘TGM 핵심 원리 & 회원 설명 멘트 표’ 9행 원문 그대로 (meaning·line·shorts)
 * units: 토글 3의 TGM 49단원 요약 발췌 (①~⑤ 5단원 + ⑥~⑧ 12-25 학습분 + ⑨~㉖ 12-26 학습분 + ㉗~㊾ 12-27 학습분)
 */
window.LESSON_DATA = {
  "meta": {
    "title": "레슨 증상 찾기",
    "subtitle": "회원 미스샷 → 원인 → 한 줄 레슨 멘트",
    "source": "골프 레슨프로 지식 노트 (TGM 7판 기반 · 2026-12-26 기준)",
    "notion": "골프 레슨프로 지식 & 설명 노트 — 2. 증상별 빠른 찾기 표 · 3. TGM 핵심 원리 표 (2026-12-26 확인)",
    "draftNote": "2026-12-25 추가 8행 + 2026-12-26 추가 16행(총 24행: 생크·훅·푸시·풀·거리 부족·아이언 높게 뜸·칩샷·벙커·퍼트 방향 + 치킨윙·배치기·엎어치기·오버스윙·리버스 피봇·체중 잔류·스웨이·헤드업·덕 훅·토우·힐·어프로치 거리·벙커 탈출·경사 라이·발끝 경사·퍼트 거리·퍼트 밀림·당김)은 TGM 원리로 AI가 정리한 초안 — 레슨프로 검토 전",
    "updated": "2026-12-26"
  },
  "symptoms": [
    {
      "id": "fat",
      "chip": "뒤땅·스쿠핑",
      "title": "뒤땅·스쿠핑",
      "titleSub": "땅부터 맞음",
      "row": "뒤땅·스쿠핑 (땅부터 맞음)",
      "voices": [
        "땅부터 맞아요",
        "공을 퍼 올리는 것 같아요",
        "디벗 나요"
      ],
      "aliases": [
        "뒤땅",
        "뒷땅",
        "디벗",
        "딥디벗",
        "스쿠핑",
        "땅부터",
        "퍼올리기",
        "퍼 올려",
        "플립",
        "flip",
        "땅을 먼저",
        "땅부터 맞",
        "지면부터",
        "공 뒤에 맞",
        "바닥부터",
        "땅을 쳐",
        "툭툭 맞",
        "임팩트 때 땅"
      ],
      "causeShort": "왼손목이 임팩트에서 꺾여(Flip) 헤드가 손보다 먼저 올라오면 뒤땅 · 눈이 공 위에 박히면 최저점이 공 뒤에 머묾",
      "concepts": [
        "flw",
        "ball-forward-focus"
      ],
      "conceptNote": "Flat Left Wrist · Ball Forward Focus",
      "line": "손목 펴지 말고, 공 앞 5cm 잔디만 보면서 왼손목을 평평하게 지나치게요.",
      "units": [
        {
          "id": "imperatives",
          "why": "① FLW — 왼손목이 꺾이면(스쿠핑·플립) 헤드가 손보다 먼저 올라와 뒤땅·약한 공이 난다."
        },
        {
          "id": "snares",
          "why": "QUITTING(멈춤) → Throwaway → Bent Left Wrist → 회원 눈에는 ‘스쿠핑’. 원인은 손 멈춤, 결과가 스쿠핑."
        },
        {
          "id": "zones",
          "why": "BOBBING(주저앉으면 뒤땅)은 Zone #1 — 몸부터 고치는 순서."
        },
        {
          "id": "the-computer",
          "why": "p.584 #09 — “잘나의 임팩트에서 프로그래밍을 조작하려는 잘못된 생각은 골프 테크닉에서 클럽헤드의 무모한 조정(Flipping)을 만든다.” — 임팩트에서 조작하면 클럽헤드가 뒤집힌다(Flipping)."
        },
        {
          "id": "ch2-directional-factors",
          "why": "p.75 #02 — 지렛대 1인치·클럽헤드 아크 반경이 짧아지지 않으면 클럽이 바닥에 눕혔던 곳 지면으로 이동하여 뒷땅이 발생한다."
        },
        {
          "id": "ch2-impact-alignments",
          "why": "p.103 #02 — “임팩트 순간 클럽페이스가 스윗 스팟을 유지하기 위해서는 클럽헤드 아크 반경이 짧아져야 한다. 그렇지 않으면 클럽이 바닥에 놓였던 곳 지면으로 이동하여 뒷땅이 발생한다.” — 아크 반경을 짧게(적절하게 상승된 클럽헤드 높이로 정확한 반경 설정) 해야 뒷땅이 안 난다."
        }
      ]
    },
    {
      "id": "top",
      "chip": "탑볼",
      "title": "탑볼",
      "titleSub": "공 위를 맞음",
      "row": "탑볼 (공 위를 맞음)",
      "voices": [
        "공 위를 맞아요",
        "톱처럼 맞아요"
      ],
      "aliases": [
        "탑볼",
        "탑샷",
        "톱",
        "공 위",
        "얇은",
        "얇게",
        "최저점",
        "로우포인트",
        "low point",
        "공 윗면",
        "공 윗부분",
        "공 위를 맞",
        "얇게 맞",
        "자로 치",
        "톱처럼 맞"
      ],
      "causeShort": "최저점이 공 뒤에 떨어지면 뒤땅·탑볼 · 시선이 공 위에 박혀 있으면 최저점이 공 앞으로 안 따라옴",
      "concepts": [
        "low-point",
        "ball-forward-focus"
      ],
      "conceptNote": "Low Point Control · Ball Forward Focus",
      "line": "머리를 내리지 말고, 왼쪽 어깨가 공을 지나가게 쳐서 최저점을 공 앞으로 옮겨요.",
      "units": [
        {
          "id": "snares",
          "why": "BOBBING(머리가 들리면 탑볼) · QUITTING(Up and In = 탑샷)."
        },
        {
          "id": "zones",
          "why": "BOBBING은 Zone #1(몸) — 먼저 볼 곳."
        }
      ]
    },
    {
      "id": "casting",
      "chip": "캐스팅",
      "title": "캐스팅",
      "titleSub": "힘 없는 약한 공",
      "row": "캐스팅 (힘 없는 약한 공)",
      "voices": [
        "공이 힘없이 뜨고 약해요",
        "손목을 일찍 풀어요"
      ],
      "aliases": [
        "캐스팅",
        "casting",
        "힘없는",
        "약한 공",
        "손목 풀어",
        "플라잉 웨지",
        "flying wedge",
        "스로우어웨이",
        "throwaway",
        "묽",
        "힘없이",
        "공이 약해",
        "손목을 먼저",
        "손목을 일찍",
        "일찍 풀",
        "던져",
        "공이 묽"
      ],
      "causeShort": "오른손목 'ㄱ'자(약 90°)를 임팩트까지 못 유지해 손목을 풀어 던지면(캐스팅) 공이 묽어짐 · PP#3 압력이 빠짐",
      "concepts": [
        "flying-wedge",
        "pp3"
      ],
      "conceptNote": "Flying Wedge · PP#3",
      "line": "오른손목 'ㄱ'자 각도를 임팩트까지 유지하고, 검지 첫 마디로 샤프트 뒤만 가볍게 받쳐요.",
      "units": [
        {
          "id": "imperatives",
          "why": "② PP#3 — 스로우어웨이(손이 헤드를 앞지름)면 힘·일관성을 잃는다."
        },
        {
          "id": "pressure-points",
          "why": "PP#3 — 오른손 검지 첫마디에서 클럽헤드 래그를 느끼는 감지·안내 센서."
        },
        {
          "id": "power-accumulators",
          "why": "PA#2 왼 손목 콕킹 = 스피드 저장창고 · PA#1 오른팔 트러스트(Hitter는 PA#1을 능동으로 민다)."
        },
        {
          "id": "lag-loading",
          "why": "10-19-A Drive Loading — 클럽헤드 허비(Throwaway)는 일반적으로 과도한 가속 때문에 나타난다. 더 짧은 스트로크 및/또는 더 낮은 트리스트들 사용해야 한다. 10-19-C Drag Loading — 클럽헤드 허비(Throwaway) 방지의 경우에는 원심력의 당김(Pull)과 지연된(lagging) 클럽헤드의 드래그(Drag)를 관찰해야 한다."
        },
        {
          "id": "drive-loading-hitting",
          "why": "p.556 #04 DRIVE LOADING — 클럽헤드 허비(Throwaway)는 일반적으로 과도한 가속 때문에 나타난다. 더 짧은 스트로크 및/또는 더 낮은 트러스트를 사용해야 한다. 항상 임팩트로 뒤처진(lagging) 클럽헤드를 밀어(PUSH) 붙이는 것이 Drive Loading이다."
        },
        {
          "id": "drag-loading-swinging",
          "why": "p.563 #04 STANDARD · DRAG LOADING — 클럽헤드 허비(Throwaway) 방지의 경우에는 원심력의 당김(Pull)과 지연된(Lagging) 클럽헤드의 드래그(Drag)를 관찰해야 한다. Drag loading은 “Swinger”의 당기는(PULL) 로프 핸들 기법이다."
        },
        {
          "id": "ch2-plane-hinge-motion",
          "why": "p.91 #08 — 버티컬이 아닌 원 손목의 \"Over Roll\" 또는 \"Under Roll\"은 다른 형태의 클럽헤드 허비(Throwaway)와 임팩트에서 클럽페이스 정렬을 불규칙하게 만든다."
        }
      ]
    },
    {
      "id": "slice",
      "chip": "슬라이스",
      "title": "오른쪽으로 감기는 슬라이스",
      "titleSub": "",
      "row": "오른쪽으로 감기는 슬라이스",
      "voices": [
        "공이 자꾸 오른쪽으로 휘어져요",
        "감겨서 오른쪽으로 가요"
      ],
      "aliases": [
        "슬라이스",
        "slice",
        "휘어져요",
        "휘어져",
        "휘어",
        "감겨",
        "감기는",
        "오른쪽으로",
        "오버더톱",
        "over the top",
        "아웃인",
        "아웃-인",
        "페이스 열림",
        "오른쪽으로 날아",
        "오른쪽으로 가",
        "커브",
        "열린 페이스",
        "페이스가 열려",
        "바깥에서 안쪽",
        "아웃에서 인"
      ],
      "causeShort": "오버더톱(아웃-인)으로 가파르게 내려오거나 페이스가 경로보다 열려(face-to-path 열림) 오른쪽으로 감김",
      "concepts": [
        "swing-plane",
        "right-elbow"
      ],
      "conceptNote": "Swing Plane · Right Elbow Tuck & Release",
      "line": "왼쪽으로 조준하지 말고, 오른쪽 주머니로 클럽을 떨궈 안쪽에서 나오게요.",
      "units": [
        {
          "id": "imperatives",
          "why": "③ SPL — 오버더톱·아웃-인 → 슬라이스·뒤땅."
        },
        {
          "id": "zones",
          "why": "진단 퀴즈 — 피니시에서 몸이 뒤로 넘어가고 공도 오른쪽으로 밀리는 푸시 슬라이스 → Zone #1부터."
        },
        {
          "id": "hinges",
          "why": "Horizontal Hinge(10-10-A) — 슬라이스가 고민인 회원에게, 드라이버에서 회전을 살려 줄 때."
        },
        {
          "id": "snares",
          "why": "STEERING(손이 개입해 페이스·궤적 흔들림) · SWAYING(비정상 궤도)."
        },
        {
          "id": "power-accumulators",
          "why": "PA#3 왼 손목 회전 — 놓치면 클럽페이스가 열리거나 닫힌다."
        },
        {
          "id": "pivot",
          "why": "궤도 조절 — Short Pivot(10-12-B)은 닫힌 스탠스로 인사이드 궤도(드로우), Delayed Pivot(10-12-C)은 열린 스탠스로 페이드."
        },
        {
          "id": "shoulder-turn",
          "why": "On Plane(10-13-D) — 다운스트로크 때 오른 어깨가 클럽샤프트 플레인 위로 지나가게. Standard(10-13-A) = Flat(B) 백 + On Plane(D) 다운."
        },
        {
          "id": "drive-loading-hitting",
          "why": "p.555 #03 ANGLED HINGE — 히터의 앵글드 힌지에서 슬라이스 성향은 클럽페이스를 클로즈하여 보상되어야 하며, 탄도 컨트롤에서 \"Laying Back\" 액션에 의한 볼 위치가 매우 중요하다."
        },
        {
          "id": "hinge-actions-full",
          "why": "p.442 10-10-C ANGLED HINGE ACTION — “슬라이스 성향은 클럽페이스 클로즈하여 보상해야 한다.” 앵글드 힌지는 동시에 “Closing and Layback” — 경사면(2-D, 2-G)에 플랫한 왼 손목을 버티컬로 유지하고, 슬라이스 성향은 클럽페이스를 닫아 보상한다."
        },
        {
          "id": "the-computer",
          "why": "p.582 #07 두 번째 프로그래밍 루틴 — “바람, 언덕, 흙, 슬라이스 등과 같은 주어진 조건에서 방향을 제어하기 위해, 볼에 대한 머신(사람)의 ‘위치’들(실제 볼 위치) 정렬하는 것과 관련이 있다.”"
        },
        {
          "id": "ch2-impact-alignments",
          "why": "p.102 #01 — “Angled Hinging은 임팩트에서 클럽페이스 스퀘어가 아닌 슬라이스를 만들므로 클럽페이스는 임팩트 픽스 중에 \"클로즈\"가 돼야 하며” — 앵글드 힌지는 슬라이스를 만드는 성질이 있어 임팩트 픽스 때 클로즈로 놓아 보상한다."
        }
      ]
    },
    {
      "id": "iron-direction",
      "chip": "아이언 방향",
      "title": "아이언 방향이 흔들림",
      "titleSub": "",
      "row": "아이언 방향이 흔들림",
      "voices": [
        "아이언 방향이 안 잡혀요",
        "왼쪽으로도 오른쪽으로도 가요"
      ],
      "aliases": [
        "아이언",
        "방향",
        "흔들림",
        "흔들려요",
        "좌우",
        "빗나감",
        "방향성",
        "좌우로",
        "목표선",
        "빗나가",
        "앞뒤로",
        "방향이 흔들",
        "어디로 갈지"
      ],
      "causeShort": "임팩트 때 왼손목이 평평하지 않거나(FLW) 오른손 검지 첫마디(PP#3)의 압력이 빠지면 페이스·궤적이 흔들림",
      "concepts": [
        "pp3",
        "flw"
      ],
      "conceptNote": "PP#3 · Flat Left Wrist",
      "line": "그립을 꽉 쥐지 말고 오른손 검지 첫 마디에만 압력을 남겨요.",
      "units": [
        {
          "id": "imperatives",
          "why": "① FLW(모양·클럽페이스) + ② PP#3(압력) — 미스가 나면 셋 중 먼저 무너진 하나만 잡는다."
        },
        {
          "id": "pressure-points",
          "why": "PP#3 — 모든 스윙 절차의 감지·안내 센서(10-11-0-3)."
        },
        {
          "id": "snares",
          "why": "STEERING — 손이 개입해 페이스·궤적이 흔들림. “방향은 손 말고 페이스가 정해요!”"
        },
        {
          "id": "hinges",
          "why": "Angled Hinge(10-10-C) — 아이언 기본·컨트롤샷의 힌지."
        }
      ]
    },
    {
      "id": "driver-high",
      "chip": "드라이버 하늘",
      "title": "드라이버가 하늘로 뜸",
      "titleSub": "",
      "row": "드라이버가 하늘로 뜸",
      "voices": [
        "드라이버만 치면 공이 하늘로 떠요",
        "드라이버가 높게 뜨고 짧아요"
      ],
      "aliases": [
        "드라이버",
        "하늘",
        "높게",
        "뜸",
        "떠요",
        "티",
        "쓸어 올려",
        "어퍼컷",
        "하늘로 떠",
        "하늘로 날아",
        "높이 뜨",
        "팝업",
        "뜨는 볼",
        "드라이버만 높게"
      ],
      "causeShort": "드라이버는 최저점이 공 뒤에 와야 업블로우로 쓸어 올려 멀리 보냄 — 최저점이 공 앞이면 하늘로 뜨기 쉬움",
      "concepts": [
        "low-point"
      ],
      "conceptNote": "Low Point Control",
      "line": "티를 높이고 공을 왼발 앞쪽에 두고, 쓸어 올려 치세요.",
      "units": [
        {
          "id": "hinges",
          "why": "Horizontal Hinge(10-10-A) — 드라이버에서 회전을 살려 줄 때 쓰는 힌지."
        }
      ]
    },
    {
      "id": "shank",
      "chip": "생크",
      "title": "생크",
      "titleSub": "힐에 맞음",
      "row": "생크 (힐에 맞음)",
      "voices": [
        "공이 오른쪽으로 툭 튀어요",
        "호젤에 맞는 것 같아요",
        "갑자기 공이 옆으로 날아가요"
      ],
      "aliases": [
        "생크",
        "shank",
        "힐",
        "호젤",
        "오른쪽으로 튐",
        "오른쪽으로 튀",
        "옆으로 튐",
        "샹크",
        "힐에 맞",
        "호젤에 맞",
        "오른쪽으로 툭",
        "오른쪽으로 튀어",
        "옆으로 날아",
        "샹크샷",
        "생크가",
        "쪼개져"
      ],
      "causeShort": "몸이 공 쪽으로 쏠리거나 오버더톱(아웃-인)으로 클럽이 가파르게 내려와 힐·호젤에 맞음 · 공과의 거리가 너무 가까워도 생크",
      "concepts": [
        "swing-plane",
        "low-point"
      ],
      "conceptNote": "Swing Plane · Low Point Control · Three Zones",
      "line": "공에 바짝 붙지 말고 주먹 하나 반 띄워, 발바닥 가운데에 서서 오른쪽 주머니로 클럽을 떨궈 페이스 가운데로 맞혀요.",
      "units": [
        {
          "id": "imperatives",
          "why": "③ SPL — 클럽헤드가 플레인 라인을 벗어나 아웃-인으로 가파르게 내려오면 클럽이 밖으로 나와 힐·호젤에 맞기 쉬움."
        },
        {
          "id": "zones",
          "why": "Zone #1(몸) — 밸런스·척추각이 무너져 몸이 공 쪽으로 쏠리면 힐·호젤에 맞기 쉬움. 손목(Zone #3)보다 먼저 볼 곳."
        },
        {
          "id": "snares",
          "why": "SWAYING(체중 밀림) — 잘못된 피벗으로 몸이 양옆으로 밀리면 궤도·밸런스가 무너져 생크로 이어질 수 있음."
        },
        {
          "id": "ch1-inclined-plane",
          "why": "p.34 #03 — “임팩트에서 래그 프레슈어(프레슈어 포인트 #3)가 손실되면 클럽사프트의 회전을 상실되어 손이 스윗 스팟 대신 호젤을 볼로 보내 미스테리한 “생크”를 만든다.” 클럽헤드 “느낌”은 프레슈어 포인트 #3(오른손 검지 첫 번째 마디)의 스윗 스팟 느낌."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "CH 1 · Inclined Plane",
          "pages": "PDF p.31",
          "what": "The Inclined Plane is Clubshaft Control — 모든 클럽 모션은 플랫한 경사면(플레인)에서 발생, 클럽샤프트는 경사면이 제어"
        },
        {
          "basis": "confirmed",
          "code": "Low Point",
          "pages": "PDF p.101",
          "what": "IMPACT ALIGNMENTS · LOW POINT — 클럽헤드는 플레인 라인 안쪽(Down-and-Out)에서 최저점까지 이동"
        },
        {
          "basis": "confirmed",
          "code": "Zone #1~#3",
          "pages": "PDF p.367~382",
          "what": "Three Zones — Zone #1 Body Control · #2 Club Control · #3 Ball Control"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "생크 원인을 Swing Plane(아웃-인)·Low Point·Zone #1(몸이 공 쪽으로 쏠림)로 묶은 해석과 어드레스 거리(“주먹 하나 반”) 코치는 이 증상에 대한 적용 — 원문에 ‘생크’ 항목은 따로 없음"
        }
      ]
    },
    {
      "id": "hook",
      "chip": "훅",
      "title": "훅",
      "titleSub": "왼쪽으로 감김",
      "row": "훅 (왼쪽으로 감김)",
      "voices": [
        "공이 왼쪽으로 감겨요",
        "왼쪽으로 확 꺾여요",
        "훅이 나요"
      ],
      "aliases": [
        "훅",
        "hook",
        "왼쪽으로 감김",
        "왼쪽으로 감겨",
        "감겨서 왼쪽",
        "왼쪽으로 꺾여",
        "훅샷",
        "덕훅",
        "페이스 닫힘",
        "왼쪽으로 가",
        "왼쪽으로 감겨요",
        "심한 훅",
        "스냅 훅",
        "채찍",
        "페이스가 닫혀",
        "닫혀서 왼쪽",
        "왼쪽으로 꺾여요"
      ],
      "causeShort": "클럽페이스가 경로보다 닫혀(face-to-path 닫힘) 왼쪽으로 감김 — PA#3 왼손목 롤 과다·인-아웃 경로·몸이 머물고 손이 먼저 돌면 심해짐",
      "concepts": [
        "swing-plane"
      ],
      "conceptNote": "Swing Plane · Hinge Actions (10-10-A) · PA#3 (6-B-3-0)",
      "line": "왼손목을 돌려 문을 닫듯이 하지 말고(느낌 No Roll), 가슴이 목표를 향해 도는 만큼 페이스는 그대로 따라오게 해요.",
      "units": [
        {
          "id": "hinges",
          "why": "Horizontal Hinge(10-10-A)는 Closing Only(문짝) — 페이스가 닫히는 힌지. 훅이면 닫힘을 줄여 Angled(10-10-C)·Vertical(10-10-B) 쪽으로."
        },
        {
          "id": "power-accumulators",
          "why": "PA#3(6-B-3-0) 왼 손목 회전(Transfer Power) — 롤이 과하면 클럽페이스가 닫혀 왼쪽으로 감긴다. Wristcock(PA#2)과 독립."
        },
        {
          "id": "zones",
          "why": "Zone #1(몸)부터 — 몸이 제대로 돌지 못하고 손(Zone #3)이 먼저 갈겨지면 페이스가 닫혀 왼쪽으로 감긴다. 고치는 순서는 Zone #1 → #2 → #3."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "10-10-A",
          "pages": "PDF p.438~442",
          "what": "Hinge Actions — 10-10-A Horizontal Hinge(Closing Only·문짝), p.438 Appearance vs Feel 표"
        },
        {
          "basis": "confirmed",
          "code": "6-B-3-0",
          "pages": "PDF p.183~187",
          "what": "Power Accumulator #3 Transfer Power — 왼 손목 회전"
        },
        {
          "basis": "confirmed",
          "code": "CH 1 · Inclined Plane",
          "pages": "PDF p.31",
          "what": "The Inclined Plane is Clubshaft Control — 클럽샤프트는 경사면이 제어"
        },
        {
          "basis": "confirmed",
          "code": "Plane Line",
          "pages": "PDF p.411",
          "what": "CH 10 PLANE LINE — 플레인 라인과 타겟 라인"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "훅을 ‘페이스가 경로보다 닫힘’으로 보고 PA#3 왼손목 롤 과다·인-아웃 경로로 설명한 것, ‘느낌 No Roll’ 처방은 이 증상에 대한 적용"
        }
      ]
    },
    {
      "id": "push",
      "chip": "푸시",
      "title": "푸시",
      "titleSub": "오른쪽으로 뻗음",
      "row": "푸시 (오른쪽으로 뻗음)",
      "voices": [
        "공이 똑바로 오른쪽으로 가요",
        "맞긴 맞는데 오른쪽으로 밀려요",
        "푸시가 나요"
      ],
      "aliases": [
        "푸시",
        "push",
        "오른쪽으로 뻗음",
        "오른쪽으로 뻗",
        "오른쪽으로 밀려",
        "밀려서 오른쪽",
        "블록",
        "block",
        "오른쪽으로 가",
        "오른쪽으로 푸시",
        "페이스가 열려",
        "열린 채",
        "똑바로 안 가",
        "오른쪽 미스",
        "오른쪽으로 빗나"
      ],
      "causeShort": "클럽 경로가 안쪽에서 오른쪽으로(인-아웃) 향하거나 페이스가 눕는(Vertical Hinge·열림) 채 맞아 공이 오른쪽으로 뻗음",
      "concepts": [
        "swing-plane",
        "flw"
      ],
      "conceptNote": "Swing Plane · Hinge Actions (10-10-B) · Shoulder Turn (10-13-D)",
      "line": "클럽을 오른쪽으로 밀지 말고, 왼손목 등이 평평한 채로 가슴을 목표로 끝까지 돌려 페이스가 목표선을 보게 해요.",
      "units": [
        {
          "id": "imperatives",
          "why": "③ SPL — 클럽헤드가 플레인 라인(목표선) 위로 통과해야 방향이 잡힌다. 경로가 안쪽에서 오른쪽으로 밀리면 푸시."
        },
        {
          "id": "hinges",
          "why": "Vertical Hinge(10-10-B)는 Laying Back Only — 페이스가 눕고(열린 채) 맞으면 공이 오른쪽으로 뻗는다. 풀스윙 기본은 Angled(10-10-C)."
        },
        {
          "id": "shoulder-turn",
          "why": "On Plane(10-13-D) — 다운스트로크에서 오른 어깨가 클럽샤프트 플레인 위로 임팩트까지 이동해 딜리버리 정렬을 맞춘다."
        },
        {
          "id": "zones",
          "why": "Zone #1(몸)부터 — 피니시에서 몸이 뒤로 넘어가고 공이 오른쪽으로 밀리는 푸시 슬라이스 → Zone #1부터(손목 Zone #3은 증상)."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "10-10-B",
          "pages": "PDF p.438~442",
          "what": "Hinge Actions — 10-10-B Vertical Hinge(Laying Back Only·시계추)"
        },
        {
          "basis": "confirmed",
          "code": "10-13-D",
          "pages": "PDF p.461~466",
          "what": "Shoulder Turn — 10-13-D On Plane: 오른 어깨가 다운스트로크 클럽샤프트 플레인에서 임팩트로 이동"
        },
        {
          "basis": "confirmed",
          "code": "Plane Line",
          "pages": "PDF p.411",
          "what": "CH 10 PLANE LINE — 플레인 라인과 타겟 라인"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "푸시를 인-아웃 경로·페이스 열림으로 보고 10-10-B·10-13-D를 묶은 처방은 이 증상에 대한 적용"
        }
      ]
    },
    {
      "id": "pull",
      "chip": "풀",
      "title": "풀",
      "titleSub": "왼쪽으로 뻗음",
      "row": "풀 (왼쪽으로 뻗음)",
      "voices": [
        "공이 똑바로 왼쪽으로 가요",
        "맞긴 맞는데 왼쪽으로 뻗어요",
        "풀이 나요"
      ],
      "aliases": [
        "풀",
        "pull",
        "왼쪽으로 뻗음",
        "왼쪽으로 뻗",
        "왼쪽으로 당겨",
        "당겨서 왼쪽",
        "오버더톱 풀",
        "왼쪽으로 가",
        "왼쪽 미스",
        "왼쪽으로 빗나",
        "덮어 내려",
        "어깨로 덮",
        "오버더톱",
        "아웃에서 안으로"
      ],
      "causeShort": "오버더톱(아웃-인)으로 가파르게 내려오거나 페이스가 닫힌(Horizontal Hinge) 채 맞아 공이 왼쪽으로 뻗음",
      "concepts": [
        "swing-plane",
        "flw"
      ],
      "conceptNote": "Swing Plane · Hinge Actions (10-10-A) · Pivot (10-12-B)",
      "line": "어깨로 덮어 내리지 말고 오른쪽 주머니로 클럽을 떨궈 안쪽에서 나오게 하면서, 손으로 페이스를 닫지 말고 목표선에 맞춰 지나가게요.",
      "units": [
        {
          "id": "imperatives",
          "why": "③ SPL — 클럽헤드가 플레인 라인 바깥으로 나와 아웃-인(오버더톱)으로 내려오면 왼쪽으로 뻗거나 왼쪽으로 감긴다."
        },
        {
          "id": "hinges",
          "why": "Horizontal Hinge(10-10-A)는 Closing Only — 페이스가 닫히며 왼쪽으로 간다. 풀스윙 기본은 Angled(10-10-C)."
        },
        {
          "id": "pivot",
          "why": "Pivot(10-12) — Delayed Pivot(10-12-C, 열린 스탠스)은 페이드 쪽, Short Pivot(10-12-B, 닫힌 스탠스)로 인사이드 궤도를 만들어 드로우 쪽으로."
        },
        {
          "id": "zones",
          "why": "오버더톱·아웃-인은 몸이 먼저 덤비는 것 — 고치는 순서는 Zone #1(몸) → Zone #2(클럽) → Zone #3(공)."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "10-10-A",
          "pages": "PDF p.438~442",
          "what": "Hinge Actions — 10-10-A Horizontal Hinge(Closing Only)"
        },
        {
          "basis": "confirmed",
          "code": "10-12-B",
          "pages": "PDF p.455~460",
          "what": "Pivot — 10-12-B Short Pivot(닫힘 Closed: 백 자유 / 팔로우 제한)"
        },
        {
          "basis": "confirmed",
          "code": "CH 1 · Inclined Plane",
          "pages": "PDF p.31",
          "what": "The Inclined Plane is Clubshaft Control — 클럽샤프트는 경사면이 제어"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "풀을 오버더톱(아웃-인)·닫힌 페이스로 보고 10-10-A·10-12-B를 묶은 처방은 이 증상에 대한 적용"
        }
      ]
    },
    {
      "id": "distance",
      "chip": "거리 부족",
      "title": "거리 부족",
      "titleSub": "맞았는데 짧음",
      "row": "거리 부족 (맞았는데 짧음)",
      "voices": [
        "거리가 예전만큼 안 나요",
        "맞긴 맞는데 공이 짧아요",
        "공이 죽어서 가요"
      ],
      "aliases": [
        "거리",
        "거리 부족",
        "비거리",
        "짧아",
        "짧아요",
        "죽은 공",
        "공이 죽",
        "헤드 스피드",
        "헤드스피드",
        "스피드",
        "힘이 안 실려",
        "거리가 짧",
        "짧게 맞",
        "멀리 안 가",
        "덜 나가",
        "거리 손실",
        "공이 안 나가",
        "비거리가 줄"
      ],
      "causeShort": "몸통 회전(PA#4)이 안 쓰여 다운스윙 초기 가속이 없거나, 손목을 일찍 풀어(Throwaway·QUITTING) 헤드 스피드가 죽음",
      "concepts": [
        "pa4",
        "throwaway"
      ],
      "conceptNote": "PA#4 (6-B-4-0) · Clubhead Throwaway · SNARES (Quitting)",
      "line": "힘 더 주려고 오른팔로 때리지 말고, 왼팔을 어깨에 붙인 채 몸통을 먼저 돌려서 공을 지나가게 해요.",
      "units": [
        {
          "id": "power-accumulators",
          "why": "PA#4(6-B-4-0) — 몸통(피벗) 회전이 마스터 어큐뮬레이터. 다운스윙 초기 가속이 안 나오면 나머지 셋(PA#1 → PA#2 → PA#3)이 다 무너져 거리가 안 나온다."
        },
        {
          "id": "snares",
          "why": "QUITTING(멈춤) — 릴리즈 때 손이 느려지거나 멈추면 헤드 스피드가 죽는다. 해법은 리듬(Sustain the Lag) — “공 앞에서 브레이크 밟지 마세요!”"
        },
        {
          "id": "imperatives",
          "why": "② PP#3 — 클럽헤드 래그 압력이 빠지면(Throwaway) 손이 헤드를 앞지르며 힘·일관성을 잃는다."
        },
        {
          "id": "hip-action",
          "why": "10-15-B Delayed — 어깨가 백 스트로크 힙 턴을 이끌고 파워를 만들고, 그다음 힙이 다운 스트로크 숄더 턴을 인계 받아 주도하여 파워를 만든다."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "6-B-4-0",
          "pages": "PDF p.187",
          "what": "Power Accumulator #4 (Radius Power) — 왼팔–왼어깨 앵글, 마스터 어큐뮬레이터"
        },
        {
          "basis": "confirmed",
          "code": "6-D-1~3",
          "pages": "PDF p.220~225",
          "what": "Clubhead Throwaway — 6-D-1 Wrist Action · 6-D-2 Over Acceleration · 6-D-3 Quitting"
        },
        {
          "basis": "confirmed",
          "code": "QUITTING",
          "pages": "PDF p.150~155",
          "what": "SNARES — QUITTING: 릴리즈에서 손을 느리게 하거나 멈추게 함"
        },
        {
          "basis": "confirmed",
          "code": "10-15-B",
          "pages": "PDF p.474~479",
          "what": "Hip Action — 10-15-B Delayed: 어깨가 백스트로크 힙 턴을 이끌어 파워를 만들고, 힙이 다운스트로크 숄더 턴을 인계 받아 주도하여 파워를 만든다"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "거리 손실을 PA#4(몸통 회전) 부족·Throwaway·QUITTING·힙 액션 딜레이(10-15-B)로 묶은 해석은 이 증상에 대한 적용"
        }
      ]
    },
    {
      "id": "iron-high",
      "chip": "아이언 높게 뜸",
      "title": "아이언이 높게 뜸",
      "titleSub": "로프트보다 높이 떠서 짧음",
      "row": "아이언이 높게 뜸 (로프트보다 높이 떠서 짧음)",
      "voices": [
        "아이언만 높게 떠요",
        "아이언이 하늘로 올라가요",
        "아이언이 뜨고 짧아요"
      ],
      "aliases": [
        "아이언",
        "높게 뜸",
        "높게 뜨",
        "높게 떠",
        "하늘로",
        "로프트",
        "롱 아이언",
        "숏 아이언",
        "탄도",
        "뜨는 공",
        "아이언이 높게",
        "높이 떠",
        "하늘로 높게",
        "탄도가 높",
        "과도한 로프트",
        "아이언이 뜨"
      ],
      "causeShort": "최저점이 공 뒤에 떨어지거나 왼손목이 꺾여(플립) 로프트가 더해지면 아이언이 설계보다 높게 떠서 짧아짐 · 시선이 공 위에 박혀도 그렇게 됨",
      "concepts": [
        "low-point",
        "flw",
        "ball-forward-focus"
      ],
      "conceptNote": "Low Point Control · Flat Left Wrist · Ball Forward Focus",
      "line": "공을 퍼 올리지 말고, 손을 공보다 앞에 둔 채 왼손목을 평평하게 지나치게 해서 공을 누르고 지나가요.",
      "units": [
        {
          "id": "imperatives",
          "why": "① FLW — 왼손목이 꺾여(플립·스쿠핑) 로프트가 더해지면 아이언이 설계 로프트보다 높게 뜬다."
        },
        {
          "id": "hinges",
          "why": "Angled Hinge(10-10-C) — 아이언 기본 힌지(Closing + Layback). 탄도 제어를 위한 Layback 액션은 공 위치에 의해 이루어진다(10-10-C)."
        },
        {
          "id": "zones",
          "why": "Zone #3(공) — 손·클럽페이스·힌지·방향. 로프트가 커지는 건 Zone #3의 문제 — 먼저 Zone #1(몸)이 버티는지부터 확인."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "Low Point",
          "pages": "PDF p.101",
          "what": "IMPACT ALIGNMENTS · LOW POINT — 최저점과 임팩트 정렬"
        },
        {
          "basis": "confirmed",
          "code": "FLW",
          "pages": "PDF p.4~12",
          "what": "PREFACE · Three Imperatives — 클럽페이스는 플랫한 왼 손목이 제어"
        },
        {
          "basis": "confirmed",
          "code": "CH 1 · Left Wrist",
          "pages": "PDF p.50",
          "what": "The Left Wrist is Clubface Control — 플랫한 왼 손목이 클럽페이스를 제어"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "‘로프트가 더해져 높게 뜸’ 설명과 Ball Forward Focus(※ TGM 공식 용어 아닌 시선·집중 팁)는 이 증상에 대한 적용"
        }
      ]
    },
    {
      "id": "chip-bunker",
      "chip": "칩샷·벙커",
      "title": "칩샷·벙커 실수",
      "titleSub": "공이 낮게 깔려 턱에 맞음",
      "row": "칩샷·벙커 실수 (공이 낮게 깔려 턱에 맞음)",
      "voices": [
        "칩이 자꾸 턱에 맞아요",
        "벙커에서 공이 안 떠요",
        "칩샷이 자꾸 땅에 박혀요"
      ],
      "aliases": [
        "칩",
        "칩샷",
        "칩 샷",
        "벙커",
        "벙커샷",
        "로브",
        "로브샷",
        "숏게임",
        "어프로치",
        "턱",
        "공이 안 떠",
        "chip",
        "bunker",
        "칩이 턱",
        "벙커 탈출",
        "벙커에서",
        "로브샷 턱",
        "어프로치 샷",
        "짧은 칩",
        "공이 낮게 깔려"
      ],
      "causeShort": "칩·벙커에서 페이스를 닫아 버리면 공이 낮게 깔려 턱에 맞음 · 최저점이 공 뒤면 뒤땅, 공 앞이면 탑볼 — Vertical Hinge로 하늘 보게 두고 최저점을 공 앞에",
      "concepts": [
        "low-point",
        "flw"
      ],
      "conceptNote": "Flat Left Wrist · Low Point Control · Hinge Actions (10-10-B)",
      "line": "벙커에선 페이스를 닫지 말고 쟁반 받치듯 하늘 보게 두고, 칩은 왼손목을 평평하게 유지한 채 공 앞 잔디를 훑고 지나가요.",
      "units": [
        {
          "id": "hinges",
          "why": "Vertical Hinge(10-10-B) — Laying Back Only. 페이스가 하늘을 계속 보게 두어(로우포인트 전 palm up) 턱 높은 벙커·로브에서 공을 띄운다."
        },
        {
          "id": "pivot",
          "why": "Zero Pivot(10-12-D) — 아주 짧은 칩샷·퍼팅: 몸은 가만히 두고 팔·손목으로만 톡! 백·팔로우 참여 X."
        },
        {
          "id": "shoulder-turn",
          "why": "Zero(10-13-E) — 매우 짧은 스트로크에만 가능·필요. 공보다 몸 위치가 더 중요 — 짧은 칩·퍼트."
        },
        {
          "id": "hip-turn",
          "why": "Zero Hip Turn(10-14-E) — 턴·슬라이드·체중 이동이 모두 없어 무릎·발 액션이 없는 제로 힙 턴. 하프 앤 하프 픽스(10-8-C)에서 가장 효과적 — 짧은 칩·퍼트에 딱."
        },
        {
          "id": "knee-action",
          "why": "Zero(10-16-E) — 무릎 액션은 Zero 또는 최소. 제로 피봇(Zero Pivot) 또는 제로 힙 턴(Zero Hip Turn) 및 제로 풋 액션(Zero Foot Action)에서만 사용되기 때문에 아무런 액션이 발생하지 않는다."
        },
        {
          "id": "foot-action",
          "why": "Zero(10-17-E) — Zero Pivot 또는 Zero Hip Turn에서만 사용되므로 여기서 \"Roll\" 및 \"Lift\"는 최소화이다."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "10-10-B",
          "pages": "PDF p.438~442",
          "what": "Hinge Actions — 10-10-B Vertical Hinge(Laying Back Only)"
        },
        {
          "basis": "confirmed",
          "code": "Low Point",
          "pages": "PDF p.101",
          "what": "IMPACT ALIGNMENTS · LOW POINT — 최저점과 임팩트 정렬"
        },
        {
          "basis": "confirmed",
          "code": "FLW",
          "pages": "PDF p.4~12",
          "what": "PREFACE · Three Imperatives — 클럽페이스는 플랫한 왼 손목이 제어"
        },
        {
          "basis": "confirmed",
          "code": "10-12-D · 10-13-E",
          "pages": "PDF p.455~466",
          "what": "Pivot 10-12-D Zero Pivot · Shoulder Turn 10-13-E Zero — 아주 짧은 칩·퍼트"
        },
        {
          "basis": "confirmed",
          "code": "10-14-E",
          "pages": "PDF p.467~473",
          "what": "Hip Turn — 10-14-E Zero: 턴·슬라이드·체중 이동 없음 → 무릎·발 액션 없음, 하프 앤 하프 픽스(10-8-C)에서 가장 효과적"
        },
        {
          "basis": "confirmed",
          "code": "10-16-E",
          "pages": "PDF p.480~486",
          "what": "Knee Action — 10-16-E Zero: 무릎 액션은 Zero 또는 최소. 제로 피봇(Zero Pivot)·제로 힙 턴(Zero Hip Turn)·제로 풋 액션(Zero Foot Action)에서만 사용"
        },
        {
          "basis": "confirmed",
          "code": "10-17-E",
          "pages": "PDF p.487~493",
          "what": "Foot Action — 10-17-E Zero: Zero Pivot 또는 Zero Hip Turn에서만 사용되므로 여기서 \"Roll\"및 \"Lift\"는 최소화이다"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "칩·벙커 실수를 페이스 닫힘·최저점으로 묶은 해석은 이 증상에 대한 적용"
        }
      ]
    },
    {
      "id": "putt-direction",
      "chip": "퍼트 방향",
      "title": "퍼트 방향이 흔들림",
      "titleSub": "숏 퍼트가 자꾸 빗나감",
      "row": "퍼트 방향이 흔들림 (숏 퍼트가 자꾸 빗나감)",
      "voices": [
        "숏 퍼트가 자꾸 오른쪽으로 가요",
        "퍼터 페이스가 흔들려요",
        "짧은 퍼트를 놓쳐요"
      ],
      "aliases": [
        "퍼트",
        "퍼팅",
        "퍼터",
        "putt",
        "putting",
        "숏퍼트",
        "숏 퍼트",
        "짧은 퍼트",
        "방향",
        "페이스",
        "빗나감",
        "숏퍼트가",
        "퍼트가 왼쪽",
        "퍼트가 오른쪽",
        "퍼트 방향",
        "퍼팅 방향",
        "퍼터가 흔들",
        "방향이 흔들"
      ],
      "causeShort": "퍼트에서도 임팩트 때 왼손목이 평평하지 않거나(FLW) 오른손 검지 압력(PP#3)이 빠지거나 클럽헤드가 플레인 라인(SPL)을 벗어나면 방향이 흔들림",
      "concepts": [
        "flw",
        "pp3"
      ],
      "conceptNote": "Flat Left Wrist · PP#3 · Three Imperatives",
      "line": "퍼트도 똑같이, 왼손목을 평평하게 고정하고 오른손 검지 첫마디로 클럽을 느끼며 퍼터를 목표선 위로 지나가게 해요.",
      "units": [
        {
          "id": "imperatives",
          "why": "① FLW + ② PP#3 + ③ SPL — 셋이 같은 순간에 겹쳐야 퍼트도 방향이 안 흔들린다."
        },
        {
          "id": "pivot",
          "why": "Zero Pivot(10-12-D) — 아주 짧은 칩샷·퍼팅: 몸은 가만히 두고 팔·손목으로만 톡!"
        },
        {
          "id": "shoulder-turn",
          "why": "Zero(10-13-E) — 매우 짧은 스트로크. 공보다 몸 위치가 더 중요 — 짧은 칩·퍼트."
        },
        {
          "id": "hip-turn",
          "why": "Zero Hip Turn(10-14-E) — 짧은 스트로크에 가장 효과적인 제로 힙 턴: 턴·슬라이드·체중 이동이 없어 무릎·발 액션이 없다."
        },
        {
          "id": "knee-action",
          "why": "Zero(10-16-E) — 무릎 액션은 Zero 또는 최소: 제로 피봇(Zero Pivot)·제로 힙 턴(Zero Hip Turn)·제로 풋 액션(Zero Foot Action)에서만 사용되기 때문에 아무런 액션이 발생하지 않는다."
        },
        {
          "id": "foot-action",
          "why": "Zero(10-17-E) — Zero Pivot 또는 Zero Hip Turn에서만 사용되므로 여기서 \"Roll\" 및 \"Lift\"는 최소화이다."
        },
        {
          "id": "left-wrist-action",
          "why": "Single(10-18-C) — 원 손목은 Cocked이 되지만 Turned 되지 않는다. 퍼팅이 일반적인 On Plane \"탑\" 위치로 Horizontal Hinging / Angled Hinging을 가져오게 하거나 손목을 'Vertical'로 유지하며, 스트로크에서 실제로 손의 움직임이 없으므로 클럽헤드 임팩트 픽스 정렬은 그대로 유지된다."
        },
        {
          "id": "trigger-types",
          "why": "10-20-A THE HAND THROW — 탑에서 손이 클럽을 바로 스윙하는 트리거 타입. 원문에 \"Hands Only\" 퍼팅 스트로크에서 사용된다고 적혀 있다(잘 교육 받은 손을 제외하고는 매우 위험하고, 어큐뮬레이터 릴리즈는 매우 점진적이어서 임팩트 또는 그 전에 모두 비워지지 않는다)."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "Three Imperatives",
          "pages": "PDF p.4~12",
          "what": "PREFACE — ① FLW ② PP#3 ③ SPL 세 필수조건"
        },
        {
          "basis": "confirmed",
          "code": "10-11-0-3",
          "pages": "PDF p.445~451",
          "what": "Pressure Point #3 — 10-11-0-3, 오른손 검지 첫마디"
        },
        {
          "basis": "confirmed",
          "code": "CH 1 · Left Wrist",
          "pages": "PDF p.50",
          "what": "The Left Wrist is Clubface Control — 플랫한 왼 손목이 클럽페이스를 제어"
        },
        {
          "basis": "confirmed",
          "code": "10-12-D · 10-13-E",
          "pages": "PDF p.455~466",
          "what": "Pivot 10-12-D Zero Pivot · Shoulder Turn 10-13-E Zero — 아주 짧은 스트로크"
        },
        {
          "basis": "confirmed",
          "code": "10-14-E",
          "pages": "PDF p.467~473",
          "what": "Hip Turn — 10-14-E Zero: 턴·슬라이드·체중 이동 없음 → 무릎·발 액션 없음"
        },
        {
          "basis": "confirmed",
          "code": "10-16-E",
          "pages": "PDF p.480~486",
          "what": "Knee Action — 10-16-E Zero: 무릎 액션은 Zero 또는 최소. 제로 피봇 · 제로 힙 턴 · 제로 풋 액션에서만 사용"
        },
        {
          "basis": "confirmed",
          "code": "10-17-E",
          "pages": "PDF p.487~493",
          "what": "Foot Action — 10-17-E Zero: Zero Pivot 또는 Zero Hip Turn에서만 사용되므로 여기서 \"Roll\"및 \"Lift\"는 최소화이다"
        },
        {
          "basis": "confirmed",
          "code": "10-18-C",
          "pages": "PDF p.494~502",
          "what": "Left Wrist Action — 10-18-C Single: 원 손목은 Cocked이 되지만 Turned 되지 않는다. 퍼팅의 Horizontal Hinging / Angled Hinging · 손목을 'Vertical'로 유지 · 실제로 손의 움직임이 없어 클럽헤드 임팩트 픽스 정렬 유지"
        },
        {
          "basis": "confirmed",
          "code": "10-20-A",
          "pages": "PDF p.511~517",
          "what": "Trigger Types — 10-20-A THE HAND THROW: 탑에서 손이 클럽을 바로 스윙한다. \"Hands Only\" 퍼팅 스트로크에서 사용된다(어큐뮬레이터 릴리즈는 매우 점진적이어서 임팩트 또는 그 전에 모두 비워지지 않는다)"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "퍼트에 FLW·PP#3·SPL을 그대로 적용한 해석은 적용·추론 — 원문에서 퍼트 전용 코드로 확인한 것은 아님"
        }
      ]
    },
    {
      "id": "chicken-wing",
      "chip": "치킨윙",
      "title": "치킨윙",
      "titleSub": "왼팔꿈치가 밖으로 접힘",
      "row": "치킨윙 (왼팔꿈치가 밖으로 접힘)",
      "voices": [
        "피니시에서 왼팔꿈치가 밖으로 벌어져요",
        "치고 나서 왼팔이 닭날개처럼 접혀요",
        "왼팔이 펴지지 않아요"
      ],
      "aliases": [
        "치킨윙",
        "치킨 윙",
        "치킨윙샷",
        "왼팔꿈치",
        "왼팔 꿈치",
        "왼팔꿈치 벌어",
        "팔꿈치 벌어짐",
        "닭날개",
        "왼팔 접힘",
        "왼팔이 접혀",
        "왼팔이 안 펴",
        "왼팔이 굽어",
        "왼팔 굽힘",
        "임팩트 왼팔",
        "chicken wing",
        "chicken-wing"
      ],
      "causeShort": "임팩트에서 왼손목이 평평하지 않고(FLW 무너짐) 왼팔꿈치가 몸 밖으로 접히면 왼팔–샤프트 플라잉 웨지가 무너져 페이스가 흔들림 — 임팩트 뒤 왼팔을 펴고 왼팔꿈치를 옆구리에 붙인 채 지나가게",
      "concepts": [
        "flw",
        "flying-wedge"
      ],
      "conceptNote": "Flat Left Wrist · Flying Wedge (6-B-3-0-1) · AI 초안(적용·추론)",
      "line": "피니시에서 왼팔꿈치를 옆구리에 붙인다고 생각하고, 왼손목 등이 평평한 채로 왼팔을 쭉 뻗어 지나가요.",
      "units": [
        {
          "id": "imperatives",
          "why": "① FLW — 임팩트에서 왼손목 등이 평평해야 클럽페이스를 제어한다. 왼팔꿈치가 접히며 왼손목이 꺾이면(FLW 무너짐) 페이스가 흔들린다."
        },
        {
          "id": "hinges",
          "why": "10-10-A Horizontal Hinge — 왼손목을 지면에 수직으로 세우고 Full Roll로 닫히게. 왼팔꿈치가 벌어지면 힌지 액션이 안 된다."
        },
        {
          "id": "zones",
          "why": "Zone #2(Club Control) — 팔·파워 패키지·클럽 궤적. 손(Zone #3)보다 먼저 팔 모양(Zone #2)을 확인."
        },
        {
          "id": "left-wrist-action",
          "why": "10-18-A Standard — 백 스트로크에서 Turned and Cocked(FCT), 릴리즈에서 Rolled and Uncocked. 왼손목 액션이 끝까지 풀리지 않고 새면 왼팔꿈치가 접힌다."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "FLW",
          "pages": "PDF p.4~12",
          "what": "PREFACE · Three Imperatives — 클럽페이스는 플랫한 왼 손목이 제어"
        },
        {
          "basis": "confirmed",
          "code": "6-B-3-0-1",
          "pages": "PDF p.183~187",
          "what": "Flying Wedge — 두 개의 플라잉 웨지(왼팔 + 샤프트 정렬)"
        },
        {
          "basis": "confirmed",
          "code": "10-10-A",
          "pages": "PDF p.438~442",
          "what": "Hinge Actions — 10-10-A Horizontal Hinge(Closing Only) · 왼손목을 지면에 수직으로 유지"
        },
        {
          "basis": "confirmed",
          "code": "10-18-A",
          "pages": "PDF p.494~502",
          "what": "Left Wrist Action — Standard: Turned and Cocked(FCT) → Rolled and Uncocked"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "‘치킨윙(왼팔꿈치 벌어짐)’을 FLW·플라잉 웨지·10-10-A·10-18-A로 묶은 해석 — TGM 원문에 ‘치킨윙’ 항목은 없음"
        }
      ]
    },
    {
      "id": "early-extension",
      "chip": "배치기",
      "title": "배치기 · 얼리 익스텐션",
      "titleSub": "임팩트 전 몸이 일어서고 엉덩이가 공 쪽으로 나옴",
      "row": "배치기 · 얼리 익스텐션 (임팩트 전 몸이 일어서고 엉덩이가 공 쪽으로 나옴)",
      "voices": [
        "치기 직전에 몸이 벌떡 들려요",
        "엉덩이가 공 쪽으로 밀려 나와요",
        "배치기가 나요",
        "자세가 갑자기 펴져요"
      ],
      "aliases": [
        "배치기",
        "얼리 익스텐션",
        "얼리익스텐션",
        "early extension",
        "early-extension",
        "엉덩이 나옴",
        "엉덩이가 앞으로",
        "골반 밀림",
        "골반이 앞으로",
        "힙 스러스트",
        "hip thrust",
        "히프 스러스트",
        "상체가 먼저 펴",
        "몸이 먼저 펴",
        "허리 펴짐",
        "하체 펴짐",
        "치기 전에 몸이 펴"
      ],
      "causeShort": "백스윙~다운스윙에서 골반(힙)이 공 쪽으로 밀려 나오고 상체가 일어서면(배치기·얼리 익스텐션) 척추각이 무너져 탑볼·뒤땅·생크가 나기 쉬움 — Zone #1(몸)의 밸런스·축·척추각부터",
      "concepts": [
        "low-point",
        "swing-plane"
      ],
      "conceptNote": "Low Point Control · Swing Plane · Three Zones · AI 초안(적용·추론)",
      "line": "백스윙에서 만든 허리 각도를 그대로 두고, 엉덩이를 공 쪽으로 밀지 말고 왼발에 체중을 실어 가슴을 목표로 돌려요.",
      "units": [
        {
          "id": "zones",
          "why": "Zone #1(Body Control) — 밸런스·피벗·축·척추각. 배치기(얼리 익스텐션)는 Zone #1이 먼저 무너진 것 — 손(Zone #3)보다 몸부터."
        },
        {
          "id": "snares",
          "why": "SWAYING(몸이 옆으로 밀림) · BOBBING(머리 높이가 변함) — 잘못된 피벗으로 Shoulder-to-Ball 반경이 무너지면 배치기·뒤땅·탑볼로 이어진다."
        },
        {
          "id": "hip-turn",
          "why": "10-14-A Standard — 양방향 자유 턴 + 양방향 체중 이동. 힙이 공 쪽으로 밀리는 대신 제자리에서 돌며 체중을 옮긴다."
        },
        {
          "id": "pivot",
          "why": "10-12-A Standard Pivot — 평행 스탠스·백 자유 / 팔로우 자유. 풀스윙 기본 피봇으로 돌면 척추각이 덜 무너진다."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "Zone #1~#3",
          "pages": "PDF p.367~382",
          "what": "Three Zones — Zone #1 Body Control · #2 Club Control · #3 Ball Control"
        },
        {
          "basis": "confirmed",
          "code": "SNARES — SWAYING · BOBBING",
          "pages": "PDF p.150~155",
          "what": "SNARES — SWAYING(체중 밀림) · BOBBING(머리 상하로 높이 변함): 잘못된 피벗 → 반경 붕괴"
        },
        {
          "basis": "confirmed",
          "code": "10-14-A",
          "pages": "PDF p.467~473",
          "what": "Hip Turn — 10-14-A Standard: 양방향 자유 턴 + 양방향 체중 이동"
        },
        {
          "basis": "confirmed",
          "code": "10-12-A",
          "pages": "PDF p.455~460",
          "what": "Pivot — 10-12-A Standard Pivot: 평행 스탠스·백 자유 / 팔로우 자유"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "배치기(얼리 익스텐션)를 Zone #1 척추각 붕괴·SWAYING/BOBBING·10-14-A에서 벗어난 힙 이동으로 묶은 해석 — TGM 원문에 ‘얼리 익스텐션’ 항목은 없음"
        }
      ]
    },
    {
      "id": "over-the-top",
      "chip": "엎어치기",
      "title": "엎어치기 · 오버더톱",
      "titleSub": "다운스윙에서 어깨가 먼저 덤벼 아웃-인으로 내려옴",
      "row": "엎어치기 · 오버더톱 (다운스윙에서 어깨가 먼저 덤벼 아웃-인으로 내려옴)",
      "voices": [
        "어깨로 엎어쳐요",
        "클럽이 바깥에서 안쪽으로 내려와요",
        "다운스윙이 가파르고 왼쪽으로 휘어요",
        "오버더톱이 나요"
      ],
      "aliases": [
        "엎어치기",
        "오버더톱",
        "over the top",
        "over-the-top",
        "오버더탑",
        "아웃인",
        "아웃-인",
        "아웃에서 인",
        "바깥에서 안",
        "밖에서 안",
        "어깨로 덮",
        "어깨가 먼저",
        "어깨로 시작",
        "가파른 다운스윙",
        "스티프",
        "out to in",
        "클럽이 밖으로",
        "다운스윙 어깨"
      ],
      "causeShort": "다운스윙 첫 움직임에서 오른 어깨가 먼저 덤벼 클럽이 플레인 바깥→안(아웃-인)으로 가파르게 내려오면(오버더톱) 슬라이스·뒤땅이 따라옴 — 손이 아니라 몸통·오른팔꿈치를 오른쪽 주머니 방향으로 떨구기",
      "concepts": [
        "swing-plane",
        "right-elbow"
      ],
      "conceptNote": "Swing Plane · Right Elbow Tuck & Release · Shoulder Turn (10-13-D) · AI 초안(적용·추론)",
      "line": "어깨로 덮지 말고 오른팔꿈치를 오른쪽 옆구리 쪽에 붙인 채, 클럽을 오른쪽 주머니로 떨구듯 안쪽에서 나오게 해요.",
      "units": [
        {
          "id": "imperatives",
          "why": "③ SPL — 클럽헤드가 플레인 라인 안쪽에서 통과해야 방향이 잡힌다. 아웃-인으로 가파르게 내려오면 오버더톱·슬라이스."
        },
        {
          "id": "shoulder-turn",
          "why": "10-13-D On Plane — 다운스트로크 때 오른 어깨가 클럽샤프트 플레인 위로 지나가 임팩트로 가야 한다. 어깨가 먼저 플레인 밖으로 덤비면 오버더톱."
        },
        {
          "id": "pivot",
          "why": "10-12-C Delayed Pivot — 백은 제한, 팔로우 자유. 열린 스탠스로 페이드·피치 쪽에서 오버더톱을 교정."
        },
        {
          "id": "zones",
          "why": "Zone #2(Club Control) — 클럽 궤적(스윙 플레인)이 무너진 곳. 원인은 Zone #1(몸·어깨)이 먼저 덤비는 것."
        },
        {
          "id": "snares",
          "why": "STEERING — 손으로 공을 맞추려 억지 조작하면 궤적·페이스가 흔들린다. Flight Line 무시, Plane Line만 따르기."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "CH 1 · Inclined Plane",
          "pages": "PDF p.31",
          "what": "The Inclined Plane is Clubshaft Control — 클럽샤프트는 경사면이 제어"
        },
        {
          "basis": "confirmed",
          "code": "10-13-D",
          "pages": "PDF p.461~466",
          "what": "Shoulder Turn — 10-13-D On Plane: 오른 어깨가 다운스트로크 클럽샤프트 플레인에서 임팩트로 이동"
        },
        {
          "basis": "confirmed",
          "code": "10-12-C",
          "pages": "PDF p.455~460",
          "what": "Pivot — 10-12-C Delayed Pivot(열림 Open: 백 제한 / 팔로우 자유)"
        },
        {
          "basis": "confirmed",
          "code": "Plane Line",
          "pages": "PDF p.411",
          "what": "CH 10 PLANE LINE — 플레인 라인과 타겟 라인"
        },
        {
          "basis": "confirmed",
          "code": "STEERING",
          "pages": "PDF p.150~155",
          "what": "SNARES — STEERING: 손 조작 → 왼손목 Bent + 클럽헤드 Throwaway"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "엎어치기(오버더톱)를 ③ SPL·10-13-D·10-12-C·STEERING으로 묶은 해석은 적용·추론"
        }
      ]
    },
    {
      "id": "overswing",
      "chip": "오버스윙",
      "title": "오버스윙",
      "titleSub": "백스윙이 탑을 넘어감",
      "row": "오버스윙 (백스윙이 탑을 넘어감)",
      "voices": [
        "백스윙이 너무 커요",
        "탑에서 클럽이 너무 넘어가요",
        "백스윙 끝에서 손이 등 뒤로 감겨요",
        "오버스윙이에요"
      ],
      "aliases": [
        "오버스윙",
        "overswing",
        "백스윙 큼",
        "백스윙 크게",
        "너무 넘어감",
        "너무 넘어가",
        "과도한 백스윙",
        "탑 오버",
        "클럽이 넘어",
        "손이 등 뒤",
        "과회전",
        "백스윙이 길어",
        "탑에서 넘어",
        "백스윙 과다",
        "오버 스윙"
      ],
      "causeShort": "백스윙에서 어깨가 힙 턴을 이끌고 스타트다운 전에 힙이 인계하지 않으면(10-15-B Delayed 미적용) 백스윙이 탑을 넘어감 · Delayed Hip Action은 오버스윙을 방지하고, 10-12-C Delayed Pivot은 백 스트로크를 제한한다",
      "concepts": [
        "pa4"
      ],
      "conceptNote": "PA#4 (6-B-4-0) · Hip Action (10-15-B Delayed) · Pivot (10-12-C) · AI 초안(적용·추론)",
      "line": "백스윙 끝을 정해 두고 그 지점에서 멈춘 뒤, 스타트다운은 힙이 먼저 켜도록 해요 — 클럽이 탑을 넘어 더 돌아가지 않게요.",
      "units": [
        {
          "id": "hip-action",
          "why": "10-15-B Delayed — 어깨가 백 스트로크 힙 턴을 이끌고, 힙이 다운 스트로크 숄더 턴을 인계 받아 주도. 딜레이 힙 턴은 오버 스윙을 방지."
        },
        {
          "id": "pivot",
          "why": "10-12-C Delayed Pivot — 백 제한 / 팔로우 자유. 백 스트로크를 제한해 오버스윙을 막는다."
        },
        {
          "id": "power-accumulators",
          "why": "PA#4(6-B-4-0) — 몸통 회전이 마스터 어큐뮬레이터. 백스윙을 어깨 턴으로 만들고 과한 팔 오버런을 막는다."
        },
        {
          "id": "shoulder-turn",
          "why": "10-13-B Flat — 더 플랫한 플레인 앵글에서 오른 어깨를 ‘온 라인’에 배치하는 백스윙 전용 숄더 턴."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "10-15-B",
          "pages": "PDF p.474~479",
          "what": "Hip Action — 10-15-B Delayed: 딜레이 힙 턴은 오버 스윙을 방지 · Clearing of the Right Hip"
        },
        {
          "basis": "confirmed",
          "code": "10-12-C",
          "pages": "PDF p.455~460",
          "what": "Pivot — 10-12-C Delayed Pivot(백 제한 / 팔로우 자유)"
        },
        {
          "basis": "confirmed",
          "code": "10-13-B",
          "pages": "PDF p.461~466",
          "what": "Shoulder Turn — 10-13-B Flat: 백스윙 전용"
        },
        {
          "basis": "confirmed",
          "code": "6-B-4-0",
          "pages": "PDF p.187",
          "what": "Power Accumulator #4 (Radius Power) — 마스터 어큐뮬레이터"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "오버스윙을 10-15-B Delayed Hip Action·10-12-C Delayed Pivot·PA#4로 묶은 해석은 적용·추론"
        }
      ]
    },
    {
      "id": "reverse-pivot",
      "chip": "리버스 피봇",
      "title": "리버스 피봇",
      "titleSub": "역체중 · 체중이 반대쪽에 실림",
      "row": "리버스 피봇 (역체중 · 체중이 반대쪽에 실림)",
      "voices": [
        "백스윙 때 왼발에 체중이 실려요",
        "피니시에서 오른발에 체중이 남아요",
        "체중이 반대로 움직여요",
        "역체중이에요"
      ],
      "aliases": [
        "리버스 피봇",
        "리버스피봇",
        "reverse pivot",
        "역체중",
        "체중 반대",
        "체중이 반대로",
        "왼발에 체중",
        "피니시 오른발",
        "백스윙 왼쪽",
        "꺾인 축",
        "역피벗",
        "축이 기울",
        "기울어진 축",
        "상체가 왼쪽으로",
        "체중이 안 넘어가",
        "체중이 반대"
      ],
      "causeShort": "백스윙에서 상체가 목표 쪽(왼쪽)으로 기울거나 체중이 왼발에 실리고 피니시에서 오른발에 남으면(리버스 피봇) 회전 축·궤도·힘이 무너짐 — 10-14-A Standard의 양방향 체중 이동(백=오른발, 피니시=왼발)으로",
      "concepts": [
        "pa4",
        "swing-plane"
      ],
      "conceptNote": "PA#4 (6-B-4-0) · Hip Turn (10-14-A) · Shoulder Turn (10-13-C) · AI 초안(적용·추론)",
      "line": "백스윙에서는 오른발 안쪽에 체중을 싣고, 치면서 왼발로 옮겨 피니시에서 왼발 하나로 설 수 있게 해요.",
      "units": [
        {
          "id": "hip-turn",
          "why": "10-14-A Standard — 양방향 자유 턴 + 양방향 체중 이동(백=오른쪽, 피니시=왼쪽). 역체중은 이 기본형에서 벗어난 것."
        },
        {
          "id": "shoulder-turn",
          "why": "10-13-C Rotated — 척추에 직각인 패스. Axis Tilt를 쓰면 이동 없는(Shiftless) 힙 턴이 되는 축 기울기 — 축이 틀어지면 리버스 피봇 쪽이 된다."
        },
        {
          "id": "power-accumulators",
          "why": "PA#4(6-B-4-0) — 몸통(피벗) 회전이 마스터 어큐뮬레이터. 축이 기울면 회전 파워가 실리지 않는다."
        },
        {
          "id": "snares",
          "why": "SWAYING — 회전 대신 몸이 옆으로 밀리면 중심축이 무너진다. 해법: 중심축 피벗 유지."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "10-14-A",
          "pages": "PDF p.467~473",
          "what": "Hip Turn — 10-14-A Standard: 양방향 자유 턴 + 양방향 체중 이동"
        },
        {
          "basis": "confirmed",
          "code": "10-13-C",
          "pages": "PDF p.461~466",
          "what": "Shoulder Turn — 10-13-C Rotated: Turned Shoulder Plane Angle · 축 기울기(Axis Tilt)"
        },
        {
          "basis": "confirmed",
          "code": "6-B-4-0",
          "pages": "PDF p.187",
          "what": "Power Accumulator #4 (Radius Power) — 마스터 어큐뮬레이터"
        },
        {
          "basis": "confirmed",
          "code": "SNARES — SWAYING",
          "pages": "PDF p.150~155",
          "what": "SNARES — SWAYING: 잘못된 피벗으로 몸이 양옆으로 밀림 → 비정상 궤도"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "리버스 피봇(역체중)을 10-14-A 체중 이동 이탈·10-13-C 축 기울기(Axis Tilt)로 설명한 것은 적용·추론 — 10-14-D Reverse Hip Turn은 리버스 피벗이 아니라 백스윙 중 힙을 임팩트 픽스 쪽으로 되돌리는 보상 동작"
        }
      ]
    },
    {
      "id": "hanging-back",
      "chip": "체중 잔류",
      "title": "오른발 체중 잔류 · 행잉 백",
      "titleSub": "피니시에서도 오른발에 체중이 남음",
      "row": "오른발 체중 잔류 · 행잉 백 (피니시에서도 오른발에 체중이 남음)",
      "voices": [
        "피니시에서 오른발에 체중이 남아요",
        "왼발로 체중이 안 넘어가요",
        "행잉 백이에요",
        "뒤에 앉아서 치는 느낌이에요"
      ],
      "aliases": [
        "행잉 백",
        "hanging back",
        "hanging-back",
        "체중 잔류",
        "오른발 체중",
        "오른발에 남아",
        "오른발 남음",
        "체중 이동 안 됨",
        "체중 안 넘어감",
        "왼발로 안 넘어",
        "뒤에 앉아",
        "뒤에 남아",
        "체중이 뒤에",
        "왼발에 안 실려",
        "행잉백"
      ],
      "causeShort": "피니시까지 체중이 오른발에 남으면(행잉 백) 왼발로 넘어가는 체중 이동이 덜 돼 뒤땅·푸시·팔로우 미흡이 나기 쉬움 — 10-14-A Standard(양방향 체중 이동)·10-17-A(피니시 오른발 Rolled & Lifted)로",
      "concepts": [
        "pa4"
      ],
      "conceptNote": "PA#4 (6-B-4-0) · Hip Turn (10-14-A) · Foot Action (10-17-A) · AI 초안(적용·추론)",
      "line": "피니시에서 왼발 하나로 3초 서 봐요 — 오른발 뒤꿈치가 들려야 체중이 왼쪽으로 다 넘어간 거예요.",
      "units": [
        {
          "id": "hip-turn",
          "why": "10-14-A Standard — 양방향 체중 이동. 피니시까지 오른발에 체중이 남는 것은 이동이 덜 된 것."
        },
        {
          "id": "foot-action",
          "why": "10-17-A Standard — 피니시에서 오른발이 Rolled and Lifted. 오른 뒤꿈치가 안 들리면 체중이 덜 넘어간 것."
        },
        {
          "id": "power-accumulators",
          "why": "PA#4(6-B-4-0) — 몸통 회전이 마스터 어큐뮬레이터. 체중이 뒤에 남으면 피벗 회전이 안 실린다."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "10-14-A",
          "pages": "PDF p.467~473",
          "what": "Hip Turn — 10-14-A Standard: 양방향 자유 턴 + 양방향 체중 이동"
        },
        {
          "basis": "confirmed",
          "code": "10-17-A",
          "pages": "PDF p.487~493",
          "what": "Foot Action — 10-17-A Standard: 피니시에서 오른발이 Rolled and Lifted"
        },
        {
          "basis": "confirmed",
          "code": "6-B-4-0",
          "pages": "PDF p.187",
          "what": "Power Accumulator #4 (Radius Power) — 마스터 어큐뮬레이터"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "오른발 체중 잔류(행잉 백)를 10-14-A 체중 이동·10-17-A 오른발 들림·PA#4 회전 실패로 묶은 해석은 적용·추론"
        }
      ]
    },
    {
      "id": "sway",
      "chip": "스웨이",
      "title": "스웨이",
      "titleSub": "백스윙에서 몸이 옆으로 밀림",
      "row": "스웨이 (백스윙에서 몸이 옆으로 밀림)",
      "voices": [
        "백스윙에서 몸이 오른쪽으로 밀려요",
        "옆으로 흔들려요",
        "무릎이 오른쪽으로 밀려요",
        "스웨이예요"
      ],
      "aliases": [
        "스웨이",
        "sway",
        "swaying",
        "옆으로 밀림",
        "좌우 밀림",
        "몸이 밀려",
        "오른쪽으로 밀려",
        "무릎 밀림",
        "골반 밀림",
        "체중 밀림",
        "밀리면서 쳐",
        "옆으로 이동",
        "회전 대신",
        "오른쪽으로 흘러",
        "스웨이잉",
        "옆으로 흔들"
      ],
      "causeShort": "회전 대신 몸이 옆으로 밀리면(스웨이·SWAYING) 중심축·밸런스·궤도가 무너져 뒤땅·슬라이스·힘 손실로 이어짐 — 해법은 중심축 피벗 유지",
      "concepts": [
        "swing-plane",
        "pa4"
      ],
      "conceptNote": "Swing Plane · PA#4 (6-B-4-0) · SNARES (SWAYING) · AI 초안(적용·추론)",
      "line": "옆으로 밀지 말고 제자리에서 턴하세요 — 오른발 바깥으로 체중이 넘어가지 않게, 왼발에 버틴 채 가슴만 돌려요.",
      "units": [
        {
          "id": "snares",
          "why": "SWAYING — 잘못된 피벗으로 몸이 양옆으로 좌우 밀림 → 비정상 궤도·타이밍·밸런스 붕괴. 해법: 중심축 피벗 유지 — Zone #1부터 교정."
        },
        {
          "id": "hip-turn",
          "why": "10-14-B Slide — 양방향 체중 이동을 하면서 제한(delayed)된 뒤 힙을 슬라이딩하는 타입. 스웨이와 구분해 힙이 과하게 밀리지 않게."
        },
        {
          "id": "zones",
          "why": "Zone #1(Body Control) — 밸런스·피벗·축. 스웨이는 Zone #1을 먼저 볼 것."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "SNARES — SWAYING",
          "pages": "PDF p.150~155",
          "what": "SNARES — SWAYING: 잘못된 피벗으로 몸이 양옆으로 좌우 밀림 → 비정상 궤도·타이밍·밸런스 붕괴"
        },
        {
          "basis": "confirmed",
          "code": "10-14-B",
          "pages": "PDF p.467~473",
          "what": "Hip Turn — 10-14-B Slide: 제한(delayed)된 뒤 힙을 슬라이딩"
        },
        {
          "basis": "confirmed",
          "code": "Zone #1~#3",
          "pages": "PDF p.367~382",
          "what": "Three Zones — Zone #1 Body Control(밸런스·피벗·축)"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "스웨이를 SNARE SWAYING·10-14-B Slide와 구분·Zone #1로 묶은 해석은 적용·추론"
        }
      ]
    },
    {
      "id": "head-up",
      "chip": "헤드업",
      "title": "일어나기 · 헤드업 · 보빙",
      "titleSub": "머리가 먼저 들리고 높이가 변함",
      "row": "일어나기 · 헤드업 · 보빙 (머리가 먼저 들리고 높이가 변함)",
      "voices": [
        "공 보려고 머리를 빨리 들어요",
        "치자마자 고개를 들어요",
        "머리가 위아래로 움직여요",
        "일어나면서 쳐요"
      ],
      "aliases": [
        "헤드업",
        "head up",
        "헤드 업",
        "머리 들림",
        "고개 들림",
        "빨리 들어요",
        "일어나기",
        "일어남",
        "보빙",
        "bobbing",
        "머리 높이",
        "눈높이 변함",
        "상체 들림",
        "몸 일어남",
        "치자마자 고개",
        "머리 흔들",
        "일어서서 쳐"
      ],
      "causeShort": "허리·무릎을 잘못 움직여 머리 높이가 변하면(보빙·BOBBING) Shoulder-to-Ball 반경이 붕괴해 들리면 탑볼, 주저앉으면 뒤땅 — 머리는 그 자리에서 돌고 높이는 일정하게",
      "concepts": [
        "low-point",
        "ball-forward-focus"
      ],
      "conceptNote": "Low Point Control · Ball Forward Focus · SNARES (BOBBING) · AI 초안(적용·추론)",
      "line": "머리는 그 자리에서 돌되 높이는 바꾸지 마세요 — 눈높이(머리 천장)를 그대로 두고, 공은 끝까지 보고 치고 나서 고개를 들어요.",
      "units": [
        {
          "id": "snares",
          "why": "BOBBING — 허리·무릎을 잘못 움직여 높이가 변함 → Shoulder-to-Ball 반경 붕괴. 들리면 탑볼, 주저앉으면 뒤땅. 해법: 반경 일정하게."
        },
        {
          "id": "zones",
          "why": "Zone #1(Body Control) — 머리 높이·척추각·밸런스는 Zone #1. 손(Zone #3)보다 먼저."
        },
        {
          "id": "the-computer",
          "why": "p.584 #09 — 임팩트에서 프로그래밍을 조작하려는 잘못된 생각이 클럽헤드의 무모한 조정(Flipping)을 만든다. 공을 보려고 임팩트 전에 머리를 드는 것도 같은 함정."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "SNARES — BOBBING",
          "pages": "PDF p.150~155",
          "what": "SNARES — BOBBING: 허리·무릎을 잘못 움직여 높이가 변함 → Shoulder-to-Ball 반경 붕괴 (들리면 탑볼, 주저앉으면 뒤땅)"
        },
        {
          "basis": "confirmed",
          "code": "Low Point",
          "pages": "PDF p.101",
          "what": "IMPACT ALIGNMENTS · LOW POINT — 최저점과 임팩트 정렬"
        },
        {
          "basis": "confirmed",
          "code": "Zone #1~#3",
          "pages": "PDF p.367~382",
          "what": "Three Zones — Zone #1 Body Control(밸런스·피벗·축·척추각)"
        },
        {
          "basis": "confirmed",
          "code": "14-0 #09",
          "pages": "PDF p.584",
          "what": "The Computer — 임팩트에서 프로그래밍을 조작하려는 잘못된 생각이 클럽헤드의 무모한 조정(Flipping)을 만든다"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "일어나기·헤드업·보빙을 BOBBING·Shoulder-to-Ball 반경·Low Point로 묶은 해석은 적용·추론"
        }
      ]
    },
    {
      "id": "duck-hook",
      "chip": "덕 훅",
      "title": "드라이버 낮게 감김 · 덕 훅",
      "titleSub": "드라이버만 낮게 왼쪽으로 꺾임",
      "row": "드라이버 낮게 감김 · 덕 훅 (드라이버만 낮게 왼쪽으로 꺾임)",
      "voices": [
        "드라이버만 낮게 왼쪽으로 꺾여요",
        "드라이버가 툭 떨어지듯 뻗어요",
        "덕 훅이 나요",
        "드라이버가 앞에서만 왼쪽으로 가요"
      ],
      "aliases": [
        "덕 훅",
        "덕훅",
        "duck hook",
        "duck-hook",
        "드라이버 훅",
        "낮게 감김",
        "낮게 왼쪽",
        "드라이버 왼쪽",
        "스냅 훅",
        "드라이버 감겨",
        "툭 떨어",
        "드라이버만 훅",
        "낮게 훅",
        "훅 낮게",
        "드라이버 낮게"
      ],
      "causeShort": "드라이버는 업블로우로 쓸어 올리는데(최저점이 공 뒤) 최저점이 공 앞으로 가고 페이스가 닫히면(PA#3 롤 과다·인-아웃) 낮게 왼쪽으로 감김 — 티 높이·볼 위치(왼발 앞)·왼손목 롤을 같이 볼 것",
      "concepts": [
        "low-point",
        "swing-plane"
      ],
      "conceptNote": "Low Point Control · Swing Plane · PA#3 (6-B-3-0) · AI 초안(적용·추론)",
      "line": "드라이버는 티를 살짝 높이고 공을 왼발 앞쪽에 두고, 왼손목을 돌려 닫지 말고(느낌 No Roll) 쓸어 올려요.",
      "units": [
        {
          "id": "hinges",
          "why": "10-10-A Horizontal Hinge — Closing Only(문짝). 페이스가 닫히는 힌지 — 덕 훅이면 닫힘을 줄여 Angled(10-10-C)·Vertical(10-10-B) 쪽으로."
        },
        {
          "id": "power-accumulators",
          "why": "PA#3(6-B-3-0) 왼 손목 회전(Transfer Power) — 롤이 과하면 클럽페이스가 닫혀 왼쪽으로 감긴다."
        },
        {
          "id": "zones",
          "why": "Zone #3(공) — 손·클럽페이스·힌지·방향. 페이스가 닫히는 것은 Zone #3의 마지막 확인."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "Low Point",
          "pages": "PDF p.101",
          "what": "IMPACT ALIGNMENTS · LOW POINT — 아이언 다운블로우, 드라이버는 최저점이 공 뒤에 와 업블로우"
        },
        {
          "basis": "confirmed",
          "code": "10-10-A",
          "pages": "PDF p.438~442",
          "what": "Hinge Actions — 10-10-A Horizontal Hinge(Closing Only·문짝)"
        },
        {
          "basis": "confirmed",
          "code": "6-B-3-0",
          "pages": "PDF p.183~187",
          "what": "Power Accumulator #3 Transfer Power — 왼 손목 회전"
        },
        {
          "basis": "confirmed",
          "code": "CH 1 · Inclined Plane",
          "pages": "PDF p.31",
          "what": "The Inclined Plane is Clubshaft Control — 클럽샤프트는 경사면이 제어"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "드라이버 덕 훅을 ‘최저점이 공 앞 + 페이스 닫힘(PA#3 롤 과다·인-아웃)’으로 묶은 해석은 적용·추론"
        }
      ]
    },
    {
      "id": "toe-heel",
      "chip": "토우·힐",
      "title": "토우·힐 타점 치우침",
      "titleSub": "페이스 가운데를 벗어나 힐·토우에 맞음",
      "row": "토우·힐 타점 치우침 (페이스 가운데를 벗어나 힐·토우에 맞음)",
      "voices": [
        "공이 페이스 가운데에 안 맞아요",
        "힐 쪽에 맞아요",
        "토우에 맞아요",
        "자꾸 끝쪽에 맞아요"
      ],
      "aliases": [
        "토우",
        "힐",
        "토우샷",
        "힐샷",
        "토우 힐",
        "toe",
        "heel",
        "페이스 가운데",
        "가운데 안 맞",
        "힐 쪽에 맞",
        "토우에 맞",
        "끝에 맞",
        "살짝 벗어나",
        "페이스 중심",
        "타점",
        "임팩트 위치",
        "센터 미스"
      ],
      "causeShort": "임팩트 위치가 공에서 벗어나면(힐·토우) 생크·파워 손실·방향 흔들림 — 힐이면 공에 너무 가깝고, 토우면 공에 멀거나 클럽이 안쪽으로 들어옴 · 어드레스 거리(주먹 하나 반)·스윙 플레인을 먼저 확인",
      "concepts": [
        "swing-plane",
        "low-point"
      ],
      "conceptNote": "Swing Plane · Low Point Control · Three Zones · AI 초안(적용·추론)",
      "line": "어드레스에서 클럽 끝과 공 사이를 주먹 하나 반 띄우고, 힐에 맞으면 반 걸음 뒤로, 토우에 맞으면 반 걸음 앞으로 서서 페이스 가운데로 맞혀요.",
      "units": [
        {
          "id": "imperatives",
          "why": "③ SPL — 클럽헤드가 플레인 라인 위로 통과해야 타점이 페이스 가운데에 온다. 안쪽·바깥으로 벗어나면 힐·토우에 맞는다."
        },
        {
          "id": "zones",
          "why": "Zone #2(Club Control) — 클럽 궤적(스윙 플레인). 타점이 벗어난 것은 Zone #2·#3."
        },
        {
          "id": "snares",
          "why": "STEERING — 손으로 공을 맞추려 조작하면 타점이 흔들린다."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "CH 1 · Inclined Plane",
          "pages": "PDF p.31",
          "what": "The Inclined Plane is Clubshaft Control — 클럽샤프트는 경사면이 제어"
        },
        {
          "basis": "confirmed",
          "code": "Plane Line",
          "pages": "PDF p.411",
          "what": "CH 10 PLANE LINE — 플레인 라인과 타겟 라인"
        },
        {
          "basis": "confirmed",
          "code": "Low Point",
          "pages": "PDF p.101",
          "what": "IMPACT ALIGNMENTS · LOW POINT — 최저점과 임팩트 정렬"
        },
        {
          "basis": "confirmed",
          "code": "Zone #1~#3",
          "pages": "PDF p.367~382",
          "what": "Three Zones — Zone #1 Body Control · #2 Club Control · #3 Ball Control"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "토우·힐 타점 치우침을 SPL·스윙 플레인·어드레스 거리로 묶은 해석은 적용·추론 — 원문에 ‘토우·힐 타점’ 항목은 없음"
        }
      ]
    },
    {
      "id": "approach-distance",
      "chip": "어프로치 거리",
      "title": "어프로치 거리감",
      "titleSub": "칩·피치 거리 조절이 안 됨",
      "row": "어프로치 거리감 (칩·피치 거리 조절이 안 됨)",
      "voices": [
        "칩이 자꾸 짧아요",
        "피치가 길게 넘어가요",
        "거리 조절이 안 돼요",
        "어프로치가 계속 크거나 작아요"
      ],
      "aliases": [
        "어프로치",
        "거리감",
        "거리 조절",
        "칩 거리",
        "피치 거리",
        "어프로치 거리",
        "칩이 짧아",
        "칩이 길어",
        "피치가 짧아",
        "피치가 길어",
        "몇 걸음",
        "거리 계산",
        "웨지 거리",
        "스윙 크기",
        "백스윙 크기",
        "어프로치 샷",
        "숏게임 거리",
        "approach distance",
        "approach-distance"
      ],
      "causeShort": "칩·피치 거리는 클럽 길이·스윙 크기(백스윙 길이)·릴리즈로 정해지는데, 백스윙 크기가 들쭉날쭉하거나 손목을 일찍 풀면(Throwaway) 거리가 안 맞음 — 스윙 크기를 일정하게, 에이밍 포인트를 거리별로",
      "concepts": [
        "low-point",
        "throwaway"
      ],
      "conceptNote": "Low Point Control · Clubhead Throwaway (6-D) · Pivot (10-12-C) · AI 초안(적용·추론)",
      "line": "칩은 백스윙 크기로 거리를 정해요 — 짧은 칩은 발끝만큼, 긴 칩은 무릎만큼 백스윙하고 손목을 풀지 말고 같은 크기로 쳐요.",
      "units": [
        {
          "id": "pivot",
          "why": "10-12-C Delayed Pivot — 백 제한 / 팔로우 자유. 피치샷·쇼트게임 기본 피봇."
        },
        {
          "id": "hinges",
          "why": "10-10-C Angled Hinge — 아이언 기본·컨트롤샷(Closing + Layback). 탄도 제어를 위한 Layback 액션은 공 위치에 의해 이루어진다."
        },
        {
          "id": "the-computer",
          "why": "p.582 #07 세 번째 프로그래밍 루틴 — 클럽 선택을 위한 거리 제어 데이터(레그 프레슈어, 잔다나 바람 조건 등)."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "10-12-C",
          "pages": "PDF p.455~460",
          "what": "Pivot — 10-12-C Delayed Pivot: 피치샷·쇼트게임"
        },
        {
          "basis": "confirmed",
          "code": "10-10-C",
          "pages": "PDF p.438~442",
          "what": "Hinge Actions — 10-10-C Angled Hinge: 아이언 기본·컨트롤샷"
        },
        {
          "basis": "confirmed",
          "code": "14-0 #07",
          "pages": "PDF p.575~584",
          "what": "The Computer — 세 번째 프로그래밍 루틴: 클럽 선택을 위한 거리 제어 데이터"
        },
        {
          "basis": "confirmed",
          "code": "6-D",
          "pages": "PDF p.220~225",
          "what": "Clubhead Throwaway — 6-D-1 Wrist Action · 6-D-2 Over Acceleration · 6-D-3 Quitting"
        },
        {
          "basis": "confirmed",
          "code": "6-E-2",
          "pages": "PDF p.221~226",
          "what": "Aiming Point — 공 앞 지면의 한 점"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "칩·피치 거리감을 스윙 크기·Throwaway·10-12-C·에이밍 포인트로 묶은 해석은 적용·추론"
        }
      ]
    },
    {
      "id": "bunker-escape",
      "chip": "벙커 탈출",
      "title": "벙커 홈런 · 탈출 실패",
      "titleSub": "공 뒤 모래를 깊게 파 먹거나 공이 안 떠서 한 번에 못 나옴",
      "row": "벙커 홈런 · 탈출 실패 (공 뒤 모래를 깊게 파 먹거나 공이 안 떠서 한 번에 못 나옴)",
      "voices": [
        "벙커에서 공을 한 번에 못 빼요",
        "벙커 홈런이 나요",
        "공이 벙커 턱에 다시 떨어져요",
        "모래를 너무 깊게 파 먹어요"
      ],
      "aliases": [
        "벙커 홈런",
        "홈런",
        "벙커 탈출",
        "탈출 실패",
        "벙커에서",
        "벙커 샷",
        "벙커샷",
        "벙커 턱",
        "공이 안 나와",
        "깊게 파",
        "파 먹",
        "벙커 실수",
        "한 번에 못",
        "로브샷",
        "모래 많이",
        "bunker escape",
        "bunker shot"
      ],
      "causeShort": "벙커에서 공 뒤 모래를 너무 많이 파 먹거나(홈런) 페이스를 닫아 공이 낮게 깔리면 탈출 실패 — 페이스는 하늘 보게(Vertical Hinge 10-10-B), 모래는 공 뒤 2~3cm만 얇게 훑고 끝까지 쓸어 올리기",
      "concepts": [
        "low-point",
        "flw"
      ],
      "conceptNote": "Hinge Actions (10-10-B) · Low Point Control · Flat Left Wrist · AI 초안(적용·추론)",
      "line": "벙커에서는 페이스를 열어 하늘을 보게 두고, 공 뒤 모래를 동전 하나 두께만 얇게 훑은 뒤 끝까지 쓸어 올려요 — 공을 직접 치려고 파 먹지 마세요.",
      "units": [
        {
          "id": "hinges",
          "why": "10-10-B Vertical Hinge — Laying Back Only. 페이스가 하늘을 계속 보게 두어(로우포인트 전 palm up) 턱 높은 벙커·로브에서 공을 띄운다."
        },
        {
          "id": "snares",
          "why": "QUITTING — 릴리즈 때 손이 느려지거나 탁 멈춤 → Only Down(뒤땅). 벙커에서도 끝까지 쓸어 올려야 모래를 얇게 훑는다."
        },
        {
          "id": "zones",
          "why": "Zone #3(공) — 클럽페이스·힌지. 페이스를 닫거나 눕히는 문제를 마지막에 확인."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "10-10-B",
          "pages": "PDF p.438~442",
          "what": "Hinge Actions — 10-10-B Vertical Hinge(Laying Back Only·시계추)"
        },
        {
          "basis": "confirmed",
          "code": "Low Point",
          "pages": "PDF p.101",
          "what": "IMPACT ALIGNMENTS · LOW POINT — 최저점과 임팩트 정렬"
        },
        {
          "basis": "confirmed",
          "code": "FLW",
          "pages": "PDF p.4~12",
          "what": "PREFACE · Three Imperatives — 클럽페이스는 플랫한 왼 손목이 제어"
        },
        {
          "basis": "confirmed",
          "code": "QUITTING",
          "pages": "PDF p.150~155",
          "what": "SNARES — QUITTING: 릴리즈 때 손이 느려지거나 탁 멈춤 → Only Down(뒤땅)"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "벙커 홈런·탈출 실패를 10-10-B·최저점·FLW·QUITTING으로 묶은 해석은 적용·추론 — ‘공 뒤 2~3cm’ 모래 타점은 코치 현장 표현"
        }
      ]
    },
    {
      "id": "uphill-downhill",
      "chip": "경사 라이",
      "title": "오르막·내리막 라이",
      "titleSub": "경사지에서 거리·방향이 안 맞음",
      "row": "오르막·내리막 라이 (경사지에서 거리·방향이 안 맞음)",
      "voices": [
        "오르막에서 공이 짧아요",
        "내리막에서 공이 왼쪽으로 가요",
        "경사지에서 자꾸 넘어가요",
        "오르막인데 높이 안 떠요"
      ],
      "aliases": [
        "오르막",
        "내리막",
        "오르막 라이",
        "내리막 라이",
        "경사",
        "경사지",
        "언덕",
        "업힐",
        "다운힐",
        "uphill",
        "downhill",
        "경사 라이",
        "오르막샷",
        "내리막샷",
        "경사면",
        "오르막 경사",
        "내리막 경사",
        "uphill lie",
        "downhill lie"
      ],
      "causeShort": "경사지에서는 어깨선을 경사에 맞추고, 볼 위치·클럽 선택·최저점이 달라짐 — 오르막은 공을 오른발 쪽에 두고 한 클럽 더, 내리막은 왼발 쪽에 두고 낮게 굴러가게",
      "concepts": [
        "low-point",
        "swing-plane"
      ],
      "conceptNote": "Swing Plane · Low Point Control · 14-0 두 번째 프로그래밍 루틴 · AI 초안(적용·추론)",
      "line": "오르막이면 어깨선을 경사에 맞추고 공을 오른발 쪽에 두고 한 클럽 더 잡고, 내리막이면 공을 왼발 쪽에 두고 낮게 굴러가게 목표를 짧게 잡아요.",
      "units": [
        {
          "id": "the-computer",
          "why": "p.582 #07 두 번째 프로그래밍 루틴 — “바람, 언덕, 흙, 슬라이스 등과 같은 주어진 조건에서 방향을 제어하기 위해 … 실제 볼 위치 정렬”. 언덕(경사) 조건을 직접 언급."
        },
        {
          "id": "zones",
          "why": "Zone #1(Body Control) — 경사지에서는 밸런스·축·어깨 정렬이 먼저. Zone #1부터."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "14-0 #07",
          "pages": "PDF p.575~584",
          "what": "The Computer — 두 번째 프로그래밍 루틴: “바람, 언덕, 흙, 슬라이스 등과 같은 주어진 조건에서 방향을 제어하기 위해 … 볼 위치 정렬”"
        },
        {
          "basis": "confirmed",
          "code": "Low Point",
          "pages": "PDF p.101",
          "what": "IMPACT ALIGNMENTS · LOW POINT — 최저점과 임팩트 정렬"
        },
        {
          "basis": "confirmed",
          "code": "Zone #1~#3",
          "pages": "PDF p.367~382",
          "what": "Three Zones — Zone #1 Body Control(밸런스·피벗·축)"
        },
        {
          "basis": "confirmed",
          "code": "CH 1 · Inclined Plane",
          "pages": "PDF p.31",
          "what": "The Inclined Plane is Clubshaft Control — 클럽샤프트는 경사면이 제어"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "오르막·내리막 라이의 볼 위치·클럽 조정·어깨 정렬 처방은 적용·추론(원문은 ‘언덕’ 조건에서 볼 위치 정렬을 말함)"
        }
      ]
    },
    {
      "id": "toe-lie",
      "chip": "발끝 경사",
      "title": "발끝 오르막·내리막 라이",
      "titleSub": "발끝이 오르막 또는 내리막인 사이드 경사",
      "row": "발끝 오르막·내리막 라이 (발끝이 오르막 또는 내리막인 사이드 경사)",
      "voices": [
        "발끝이 오르막이에요",
        "발끝이 내리막이에요",
        "사이드 경사에서 공이 왼쪽이나 오른쪽으로 가요",
        "발끝 경사에서 자꾸 벗어나요"
      ],
      "aliases": [
        "발끝 오르막",
        "발끝 내리막",
        "토 라이",
        "toe lie",
        "사이드 경사",
        "발끝",
        "발뒤꿈치",
        "발끝이 높아",
        "발끝이 낮아",
        "발끝 라이",
        "사이드힐",
        "볼 위 경사",
        "경사 발끝",
        "발끝 경사",
        "발끝 쪽이 높",
        "발끝 쪽이 낮"
      ],
      "causeShort": "발끝이 오르막이면 공이 발보다 높아 굽은 자세가 되고 페이스가 세워져 왼쪽으로, 발끝이 내리막이면 눕혀져 오른쪽으로 가기 쉬움 — 무릎을 굽혀 밸런스를 잡고 경사에 맞게 어드레스(그립·볼 위치)를 조절",
      "concepts": [
        "swing-plane"
      ],
      "conceptNote": "Swing Plane · 14-0 두 번째 프로그래밍 루틴 · AI 초안(적용·추론)",
      "line": "발끝이 오르막이면 무릎을 살짝 굽히고 공을 살짝 오른쪽에, 발끝이 내리막이면 공을 살짝 왼쪽에 두고 왼발 쪽에 체중을 실어요.",
      "units": [
        {
          "id": "the-computer",
          "why": "p.582 #07 두 번째 프로그래밍 루틴 — 바람·언덕·흙 등 주어진 조건에서 방향을 제어하기 위해 볼에 대한 몸 위치 정렬."
        },
        {
          "id": "zones",
          "why": "Zone #1(Body Control) — 밸런스·축. 사이드 경사는 Zone #1의 무릎·체중 배분이 먼저."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "14-0 #07",
          "pages": "PDF p.575~584",
          "what": "The Computer — 두 번째 프로그래밍 루틴: 바람·언덕·흙 등 주어진 조건에서 방향 제어(볼 위치 정렬)"
        },
        {
          "basis": "confirmed",
          "code": "Zone #1~#3",
          "pages": "PDF p.367~382",
          "what": "Three Zones — Zone #1 Body Control(밸런스·피벗·축)"
        },
        {
          "basis": "confirmed",
          "code": "CH 1 · Inclined Plane",
          "pages": "PDF p.31",
          "what": "The Inclined Plane is Clubshaft Control — 클럽샤프트는 경사면이 제어"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "발끝 오르막·내리막(사이드 경사)의 무릎·볼 위치·체중 배분 처방은 적용·추론 — TGM 원문에 ‘토 라이’ 항목은 없음"
        }
      ]
    },
    {
      "id": "putt-distance",
      "chip": "퍼트 거리",
      "title": "퍼트 거리감",
      "titleSub": "숏·롱 퍼트가 계속 짧거나 김",
      "row": "퍼트 거리감 (숏·롱 퍼트가 계속 짧거나 김)",
      "voices": [
        "짧은 퍼트가 자꾸 짧아요",
        "롱 퍼트가 항상 길어요",
        "거리 조절이 안 돼요",
        "퍼트가 홀 1m 앞에서 멈춰요"
      ],
      "aliases": [
        "퍼트 거리",
        "퍼트 거리감",
        "퍼트 짧아",
        "퍼트 길어",
        "롱 퍼트",
        "롱퍼트",
        "숏 퍼트",
        "숏퍼트",
        "거리 조절",
        "퍼트가 짧아",
        "퍼트가 길어",
        "홀 앞에서 멈춰",
        "퍼트 세기",
        "퍼트 강도",
        "퍼트 스트로크",
        "라운드 퍼트",
        "putt distance",
        "putt-distance"
      ],
      "causeShort": "퍼트 거리는 스트로크 크기(백스윙 길이)와 리듬으로 정해지는데, 손목으로 톡 끊거나(핸드 스로우) 백스윙 크기가 들쭉날쭉하면 거리가 안 맞음 — 진자처럼 같은 리듬으로 크기만 바꾸기",
      "concepts": [
        "flw",
        "pp3"
      ],
      "conceptNote": "Flat Left Wrist · PP#3 · Left Wrist Action (10-18-C Single) · AI 초안(적용·추론)",
      "line": "퍼트는 손목을 꺾지 말고 어깨로 진자처럼 흔들어요 — 짧은 퍼트는 백스윙을 작게, 긴 퍼트는 크게, 리듬은 항상 똑같이 '하나-둘'로요.",
      "units": [
        {
          "id": "left-wrist-action",
          "why": "10-18-C Single — 원 손목은 Cocked이 되지만 Turned 되지 않는다. 퍼팅에서 실제로 손의 움직임이 없어 클럽헤드 임팩트 픽스 정렬이 유지된다."
        },
        {
          "id": "trigger-types",
          "why": "10-20-A THE HAND THROW — 원문에 \"Hands Only\" 퍼팅 스트로크에서 사용된다고 적혀 있다. 손만으로 톡 끊는 퍼트는 위험하고 어큐뮬레이터가 모두 안 비워진다."
        },
        {
          "id": "pivot",
          "why": "10-12-D Zero Pivot — 아주 짧은 칩샷·퍼팅: 몸은 가만히 두고 팔·손목으로만 톡!"
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "10-18-C",
          "pages": "PDF p.494~502",
          "what": "Left Wrist Action — 10-18-C Single: Cocked만, Turned 없음 · 퍼팅"
        },
        {
          "basis": "confirmed",
          "code": "10-20-A",
          "pages": "PDF p.511~517",
          "what": "Trigger Types — 10-20-A THE HAND THROW: \"Hands Only\" 퍼팅 스트로크에서 사용된다"
        },
        {
          "basis": "confirmed",
          "code": "10-12-D",
          "pages": "PDF p.455~460",
          "what": "Pivot — 10-12-D Zero Pivot: 아주 짧은 칩샷·퍼팅"
        },
        {
          "basis": "confirmed",
          "code": "Three Imperatives",
          "pages": "PDF p.4~12",
          "what": "PREFACE — ① FLW ② PP#3 ③ SPL 세 필수조건"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "퍼트 거리감을 스트로크 크기·리듬·10-18-C·10-20-A로 묶은 해석은 적용·추론 — 원문에 ‘퍼트 거리감’ 항목은 없음"
        }
      ]
    },
    {
      "id": "putt-push-pull",
      "chip": "퍼트 밀림·당김",
      "title": "퍼트 임팩트 밀림·당김",
      "titleSub": "임팩트에서 퍼터가 목표선 안쪽·바깥쪽으로 지나감",
      "row": "퍼트 임팩트 밀림·당김 (임팩트에서 퍼터가 목표선 안쪽·바깥쪽으로 지나감)",
      "voices": [
        "퍼트가 임팩트에서 밀려요",
        "퍼터가 왼쪽으로 당겨져요",
        "임팩트 때 퍼터가 안쪽으로 지나가요",
        "짧은 거리에서도 자꾸 당겨요"
      ],
      "aliases": [
        "퍼트 밀림",
        "퍼트 당김",
        "임팩트 밀림",
        "임팩트 당김",
        "퍼터 밀림",
        "퍼터 당김",
        "목표선",
        "인-아웃",
        "아웃-인",
        "퍼터 페이스",
        "임팩트 방향",
        "퍼터가 밀려",
        "퍼터가 당겨",
        "짧은 퍼트 당김",
        "안쪽 당김",
        "바깥쪽 밀림",
        "밀고 당기기",
        "putt push",
        "putt pull"
      ],
      "causeShort": "임팩트 때 퍼터가 플레인 라인(목표선) 위에서 벗어나 안쪽에서 바깥(인→아웃)으로 지나가면 오른쪽으로 밀리고, 바깥에서 안(아웃-인)으로 지나가면 왼쪽으로 당겨짐 — 왼손목 평평(FLW)·PP#3 압력·SPL 셋이 같은 순간에 겹쳐야 함",
      "concepts": [
        "pp3",
        "flw"
      ],
      "conceptNote": "Flat Left Wrist · PP#3 · Three Imperatives · AI 초안(적용·추론)",
      "line": "백스윙에서 퍼터를 목표선 바로 뒤로 똑바로 빼고, 왼손목을 평평하게 고정한 채 목표선 위로 똑바로 지나가게 해요.",
      "units": [
        {
          "id": "imperatives",
          "why": "① FLW + ② PP#3 + ③ SPL — 셋이 같은 순간에 겹쳐야 퍼트도 방향이 안 흔들린다. SPL: 퍼터가 플레인 라인 위로 통과."
        },
        {
          "id": "left-wrist-action",
          "why": "10-18-C Single — 원 손목은 Cocked이 되지만 Turned 되지 않는다. 퍼팅에서 손의 움직임이 없어 임팩트 픽스 정렬이 유지된다."
        },
        {
          "id": "trigger-types",
          "why": "10-20-A THE HAND THROW — \"Hands Only\" 퍼팅 스트로크. 손으로 퍼터를 밀거나 당기면 방향이 흔들린다."
        }
      ],
      "draft": true,
      "refs": [
        {
          "basis": "confirmed",
          "code": "Three Imperatives",
          "pages": "PDF p.4~12",
          "what": "PREFACE — ① FLW ② PP#3 ③ SPL 세 필수조건"
        },
        {
          "basis": "confirmed",
          "code": "10-11-0-3",
          "pages": "PDF p.445~451",
          "what": "Pressure Point #3 — 10-11-0-3, 오른손 검지 첫마디"
        },
        {
          "basis": "confirmed",
          "code": "10-18-C",
          "pages": "PDF p.494~502",
          "what": "Left Wrist Action — 10-18-C Single: Cocked만, Turned 없음 · 퍼팅"
        },
        {
          "basis": "confirmed",
          "code": "10-20-A",
          "pages": "PDF p.511~517",
          "what": "Trigger Types — 10-20-A THE HAND THROW: \"Hands Only\" 퍼팅 스트로크"
        },
        {
          "basis": "applied",
          "code": "적용·추론",
          "pages": "",
          "what": "퍼트 임팩트 밀림·당김을 FLW·PP#3·SPL 위반으로 설명하고 인-아웃·아웃-인 경로로 묶은 해석은 적용·추론"
        }
      ]
    }
  ],
  "concepts": [
    {
      "id": "flw",
      "en": "Flat Left Wrist (FLW)",
      "ko": "플랫 레프트 리스트",
      "tag": "FLW",
      "code": "3대 임퍼러티브 ① · 클럽페이스",
      "official": true,
      "unit": "imperatives",
      "meaning": "임팩트 순간 왼손목 등이 평평하게 펴져 왼팔과 샤프트가 일직선이 되는 정렬. 왼손목이 꺾이면(스쿠핑·플립) 헤드가 손보다 먼저 올라와 뒤땅·약한 공이 난다. 평생 고정하는 게 아니라 임팩트를 지날 때만 평평하면 된다.",
      "line": "손목을 꺾어 공을 퍼 담지 말고, 왼손목 등이 왼팔과 일직선인 채로 공을 지나치게요. 손목이 펴지면 뒤땅부터 나요.",
      "shorts": "플랫 레프트 리스트 3초 체크 (12/20)"
    },
    {
      "id": "flying-wedge",
      "en": "Flying Wedge",
      "ko": "플라잉 웨지",
      "tag": "Flying Wedge",
      "code": "TGM 6-B-3-0-1 '두 개의 플라잉 웨지'",
      "official": true,
      "unit": null,
      "meaning": "왼팔+샤프트(왼팔 플라잉 웨지, FLW)와 오른팔 아래팔+샤프트(오른팔 플라잉 웨지, 오른손목 Bent)가 임팩트에서 하나의 평면으로 정렬되는 것. 오른손목을 꺾은 'ㄱ'자 각도(약 90°)를 유지하면 캐스팅(손목 풀어 던지기)이 안 난다. 공이 앞에 있을수록 오른손목 꺾임은 커진다(4-A-2).",
      "line": "오른손목으로 'ㄱ'자 각도를 만든 채로 공을 지나가게요. 손목을 펴서 공을 던지는 순간 캐스팅이 나서 공이 묽어요.",
      "shorts": "플라잉 웨지 3초 체크 (12/20)"
    },
    {
      "id": "low-point",
      "en": "Low Point Control",
      "ko": "로우 포인트 컨트롤",
      "tag": "Low Point",
      "code": "최저점 · 아이언 다운블로우(6번 기준 약 -3~-4°), 드라이버 업블로우",
      "official": true,
      "unit": null,
      "meaning": "클럽헤드 궤적에서 가장 낮은 지점(최저점). 아이언은 최저점이 공보다 살짝 앞(왼쪽)에 와야 다운블로우로 공을 누르며 치고(6번 기준 약 -3~-4°), 드라이버는 최저점이 공 뒤에 와야 업블로우로 쓸어 올려 멀리 보낸다. 최저점이 공 뒤에 떨어지면 뒤땅·탑볼.",
      "line": "아이언은 공이 최저점보다 반 발 앞에 있다고 생각하고 내려 찍으세요. 드라이버는 티를 높게, 공을 왼발 뒤꿈치 쪽에 두고 쓸어 올리시고요.",
      "shorts": "로우 포인트 3초 체크 (12/21)"
    },
    {
      "id": "pp3",
      "en": "Pressure Point #3 (PP#3)",
      "ko": "압력점 #3",
      "tag": "PP#3",
      "code": "10-11-0-3 · 오른손 검지 첫마디",
      "official": true,
      "unit": "pressure-points",
      "meaning": "TGM 4개 압력점 중 클럽헤드 Lag을 가장 직접 느끼는 곳. PP#1 오른손 손바닥 밑부분이 왼손 엄지에 닿는 곳 · PP#2 왼손 약지·중지·새끼 · PP#3 오른손 검지 첫 마디 · PP#4 왼팔이 가슴에 닿는 곳. 오른손 검지 첫 마디를 샤프트 뒤쪽에 가볍게 받치고 임팩트까지 압력을 유지한다.",
      "line": "오른손 검지 첫 마디를 샤프트 뒤에 살짝 대고, 임팩트까지 '이 압력이 남아 있네' 하고 느껴만 주세요. 그립은 꽉 쥐지 마세요.",
      "shorts": "압력점 #3 3초 체크 (12/22)"
    },
    {
      "id": "swing-plane",
      "en": "Swing Plane",
      "ko": "스윙 플레인 · Over-the-Top 교정",
      "tag": "Swing Plane",
      "code": "Plane Line · Over-the-Top 교정",
      "official": true,
      "unit": null,
      "meaning": "샤프트가 지켜야 할 경사진 평면(Plane)과 그 투영선(Plane Line). 오버더톱은 다운스윙 첫 움직임에서 어깨가 먼저 덤벼 클럽이 플레인 바깥→안(아웃-인)으로 가파르게 내려오는 것 → 슬라이스·뒤땅. 해결은 손이 아니라 몸통·오른팔꿈치를 '오른쪽 주머니' 방향으로 떨구는 느낌.",
      "line": "다운스윙은 어깨로 시작하지 말고, '오른쪽 주머니로 클럽을 떨어뜨린다'고 생각하세요. 클럽이 안쪽에서 오른쪽으로 나오면 슬라이스가 줄어요.",
      "shorts": "스윙 플레인 3초 체크 (12/23)"
    },
    {
      "id": "ball-forward-focus",
      "en": "Ball Forward Focus",
      "ko": "공 앞 5cm 시선 팁",
      "tag": "Ball Forward Focus",
      "code": "※ TGM 공식 용어 아닌 시선·집중 팁",
      "official": false,
      "unit": null,
      "meaning": "공 자체가 아니라 '공 앞 5cm 잔디'를 본다. 시선이 공 위에 박혀 있으면 최저점이 공 뒤에 머물러 뒤땅·탑볼이 나기 쉬운데, 눈이 공 앞을 가리키면 스윙의 최저점도 공 앞으로 따라온다.",
      "line": "공을 보지 말고 공 '앞 5cm'의 잔디만 보세요. 눈이 앞에 있으면 헤드가 공보다 앞에서 잔디를 긁어요.",
      "shorts": "공 앞 5cm 시선 팁 (12/20)"
    },
    {
      "id": "right-elbow",
      "en": "Right Elbow Tuck & Release",
      "ko": "오른팔꿈치 붙이기 & 릴리즈",
      "tag": "Right Elbow",
      "code": "※ TGM 공식 용어 아닌 스윙 패턴 팁",
      "official": false,
      "unit": null,
      "meaning": "백스윙에서 오른팔꿈치를 몸 가까이(오른쪽 옆구리 쪽) 붙여 톱을 좁게 만들고, 다운스윙에서 오른손등이 왼손 위로 덮이게 클럽페이스를 회전(릴리즈)해 주는 것. 페이스가 경로보다 열려 생기는 오른쪽 슬라이스에 효과.",
      "line": "백스윙 때 오른팔꿈치를 오른쪽 옆구리에 붙인다고 생각하고, 내려올 때 오른손등이 왼손 위로 덮이게 '문 닫듯이' 돌려 주세요.",
      "shorts": "오른팔꿈치·릴리즈 팁 (12/20)"
    },
    {
      "id": "throwaway",
      "en": "Clubhead Throwaway",
      "ko": "클럽헤드 스로우어웨이",
      "tag": "Throwaway",
      "code": "TGM 6-D (6-D-1 · 6-D-2 · 6-D-3) · PDF 220~225쪽",
      "official": true,
      "unit": null,
      "meaning": "탑에서 클럽헤드를 손으로 '던지고 싶은' 충동이 손을 앞서게 해 임팩트 전에 손목 각도(Lag)가 먼저 풀려버리는 것. 손목 액션 · 과도한 가속(핸드 스피드 과다) · 멈춤(Quitting) 세 얼굴로 나타나고 리듬이 사라진다. 해법은 에이밍 포인트(Aiming Point) — 공이 아니라 공 앞 지면의 한 점에 오른손 검지 압력점 #3(PP#3)을 향하게 한다. 손이 빠르면 그 점은 뒤로, 느리면 앞으로 / 짧게 잡으면(Choke Down) 앞으로. (PDF 220~225쪽)",
      "line": "탑에서 헤드를 손으로 던지지 말고, 공 앞 한 점(에이밍 포인트)에 오른손 검지만 가볍게 향하게 하세요. 손목 각도는 임팩트에서 풀려요.",
      "shorts": "스로우어웨이 vs 에이밍 포인트 3초 체크 (12/24)"
    },
    {
      "id": "pa4",
      "en": "Power Accumulator #4 (PA#4)",
      "ko": "어큐뮬레이터 #4",
      "tag": "PA#4",
      "code": "6-B-4-0 · Radius Power · 마스터 어큐뮬레이터 · PDF p.187",
      "official": true,
      "unit": "power-accumulators",
      "meaning": "왼팔과 왼어깨가 이루는 앵글이 만드는 스윙 반지름(Radius) 파워. 어큐뮬레이터 #4는 어깨와 인 라인 관계를 추구한다. 클럽과 발 사이 스윙 반경 파워 트레인(피벗)의 첫 번째 링크로, 쇼울더 턴 트러스트가 레버를 임팩트로 보내는 다운스트로크의 초기 가속을 공급한다. 오른팔꿈치의 체크 레인(고삐) 트리거 기능도 중요해 어큐뮬레이터 중 '마스터 어큐뮬레이터'라 불린다. (PDF p.187 · 6-B-4-0)",
      "line": "백스윙은 팔로 올리지 말고 왼 어깨로 몸을 먼저 돌려 보세요. 왼팔–왼어깨 각도가 유지되면 손목은 저절로 따라옵니다. 오른팔꿈치는 고삐처럼 그 각도를 잡아 줘요.",
      "shorts": "백스윙, 팔로 올리면 끝일까요? 몸통 회전이 멈추는 이유 (TGM 어큐뮬레이터 #4) (12/25)"
    }
  ],
  "units": [
    {
      "id": "imperatives",
      "num": "①",
      "en": "The Three Imperatives",
      "ko": "임팩트 3가지 필수 조건",
      "ref": "PREFACE p.4~12 · CH 1 · 3대 임퍼러티브",
      "label": "3 Imperatives",
      "summary": "늘 잘 맞는 회원은 FLW·PP#3·SPL 셋이 같은 순간에 겹치는 사람이고, 미스가 나는 회원은 셋 중 하나가 먼저 무너진 사람이야. 셋 다 보지 말고 먼저 무너진 하나만 잡아.",
      "keys": [
        {
          "n": "①",
          "t": "Flat Left Wrist (FLW) at Impact — 플랫 레프트 리스트",
          "d": "모양·클럽페이스. 임팩트 때 손등·왼팔뚝이 일직선 — 로프트·압축·방향을 동시에 결정. 무너지면 Flip(손목이 꺾여 헤드가 먼저 올라옴) → 뒤땅·약한 공."
        },
        {
          "n": "②",
          "t": "Clubhead Lag Pressure Point (PP#3) — 클럽헤드 래그 압력점",
          "d": "압력·스피드. 오른손 검지 첫마디 부근에서 헤드가 손보다 늦게 따라오는 래그(Lag) 감각. 그립은 꽉 쥐지 않는다. 무너지면 스로우어웨이(손이 헤드를 앞지름) → 힘·일관성 상실."
        },
        {
          "n": "③",
          "t": "Straight Plane Line (SPL) — 스트레이트 플레인 라인",
          "d": "궤적. 임팩트 존에서 클럽헤드가 직선 플레인 라인을 따라 통과. 무너지면 오버더톱·아웃-인 → 슬라이스·뒤땅."
        }
      ],
      "formula": "#1 FLW + #2 PP#3 + #3 SPL = 재현 가능한 임팩트",
      "extra": "진단 순서 3초 — ① 뒤땅·스쿠핑·플립이면 → FLW ② 공이 묽고 힘이 없으면 → PP#3 ③ 공이 오른쪽으로 감기거나 아웃-인으로 날면 → SPL",
      "line": "뒷땅·슬라이스 칠 때 3개 다 보지 말고 먼저 무너진 하나만 잡으세요."
    },
    {
      "id": "zones",
      "num": "②",
      "en": "The Three Zones of Control",
      "ko": "제어 3구역",
      "ref": "CH 9, p.367~382",
      "label": "Three Zones",
      "summary": "고치는 순서는 반드시 Zone #1(몸) → Zone #2(클럽) → Zone #3(공). 몸이 버텨야 클럽이 따라오고, 클럽이 따라와야 페이스가 맞는다.",
      "keys": [
        {
          "n": "#1",
          "t": "Zone #1 · Body Control — 몸",
          "d": "밸런스·피벗·축·척추각 — 1순위 (먼저!)"
        },
        {
          "n": "#2",
          "t": "Zone #2 · Club Control — 클럽",
          "d": "팔·파워 패키지·클럽 궤적(스윙 플레인) — 2순위"
        },
        {
          "n": "#3",
          "t": "Zone #3 · Ball Control — 공",
          "d": "손·클럽페이스·힌지·방향 — 3순위 (마지막)"
        }
      ],
      "formula": null,
      "extra": "진단 예 — 피니시에서 몸이 뒤로 넘어가고 공도 오른쪽으로 밀려(푸시 슬라이스) → Zone #1부터! 손목(Zone #3)은 증상일 뿐, 원인은 몸이야.",
      "line": "손은 가만히 두고, 왼발에 버텨서 피니시 3초 서기만 해보세요."
    },
    {
      "id": "hinges",
      "num": "③",
      "en": "Hinge Actions",
      "ko": "힌지 액션 3종",
      "ref": "CH 10, p.438~442 · Appearance vs Feel",
      "label": "Hinge Actions",
      "summary": "p.438 표 하나 — 겉모습(Appearance)과 실제 느낌(Feel)이 다르다. 같은 왼손목 각도로 쳐도 클럽페이스가 움직이는 모습(겉)과 손이 느끼는 회전감(느낌)이 다른 이름으로 불려. 겉 이름과 느낌 이름을 꼭 구분해서 말해 줘.",
      "keys": [
        {
          "n": "10-10-A",
          "t": "Horizontal Hinge — Closing Only (문짝)",
          "d": "겉 Full Roll → 느낌 Roll. 드라이버·슬라이스 억제 / 왼손목을 지면에 수직으로 유지."
        },
        {
          "n": "10-10-B",
          "t": "Vertical Hinge — Laying Back Only (시계추)",
          "d": "겉 No Roll → 느낌 Reverse Roll. 짧은 샷·벙커·로브 / 로우포인트 전 palm up."
        },
        {
          "n": "10-10-C",
          "t": "Angled Hinge — Closing + Layback (카누 패들)",
          "d": "겉 Half Roll → 느낌 No Roll. 아이언 기본·컨트롤샷 / 경사면에 왼손목 수직."
        }
      ],
      "formula": null,
      "extra": "Vertical — 페이스가 하늘을 계속 바라보는(laying back) 힌지. 턱 높은 벙커·로브샷에서 공을 띄우는 데 쓴다.",
      "line": "벙커에서 턱 맞으면 닫지 말고 쟁반 받치듯 하늘 보게 두세요(Vertical)."
    },
    {
      "id": "snares",
      "num": "④",
      "en": "SNARES",
      "ko": "절대 하면 안 되는 함정 4가지",
      "ref": "CH 3, p.150~155",
      "label": "SNARES",
      "summary": "24개 구성요소는 ‘해야 할 일’, SNARES 4가지는 ‘절대 하면 안 되는 징후’. 회원 스윙이 망가졌을 때 새 동작을 가르치기 전에, 이 4가지 중 어느 게 먼저 터졌는지 하나만 지워 줘도 정타율이 확 올라가.",
      "keys": [
        {
          "n": "STEERING",
          "t": "STEERING — 조정",
          "d": "손으로 공을 맞추려 억지 조작 → 왼손목 Bent + 클럽헤드 Throwaway. 미스: 손이 개입해 페이스·궤적이 흔들림. 해법: Flight Line 무시, Plane Line만 따르기. Zone #2·#3. 1줄 멘트 “방향은 손 말고 페이스가 정해요!”"
        },
        {
          "n": "QUITTING",
          "t": "QUITTING — 멈춤",
          "d": "릴리즈 때 손이 느려지거나 탁 멈춤 → Only Down(뒤땅) / Up and In(탑샷). 해법: 리듬 + Sustain the Lag. Zone #2·#3. 1줄 멘트 “공 앞에서 브레이크 밟지 마세요!”"
        },
        {
          "n": "BOBBING",
          "t": "BOBBING — 머리 상하",
          "d": "허리·무릎을 잘못 움직여 높이가 변함 → Shoulder-to-Ball 반경 붕괴. 들리면 탑볼 · 주저앉으면 뒤땅. 해법: Shoulder-to-Ball 반경 일정하게 유지. Zone #1. 1줄 멘트 “눈높이(머리 천장) 그대로 회전!”"
        },
        {
          "n": "SWAYING",
          "t": "SWAYING — 체중 밀림",
          "d": "잘못된 피벗으로 몸이 양옆으로 좌우 밀림 → 비정상 궤도 · 타이밍·밸런스 붕괴. 해법: 중심축 피벗 유지 — Zone #1부터 교정. 1줄 멘트 “옆으로 밀지 말고 그 자리에서 턴!”"
        }
      ],
      "formula": "QUITTING(멈춤) → Throwaway(허비) → Bent Left Wrist → 회원 언어 “스쿠핑” — 원인은 손 멈춤, 결과가 스쿠핑",
      "extra": "회원에게는 ‘스쿠핑’ 대신 “공 앞에서 브레이크 밟지 마세요(리듬)”로 말해 주기",
      "line": null
    },
    {
      "id": "pressure-points",
      "num": "⑤",
      "en": "Pressure Points",
      "ko": "프레슈어 포인트 #1~#4",
      "ref": "CH 10, p.445~451 · 10-11-0",
      "label": "Pressure Points",
      "summary": "프레슈어 포인트는 클럽헤드 컨트롤(1-L-B) — 클럽헤드를 느끼고 제어하는 4개 지점(10-11-0 GENERAL). Hitting = 도끼(Axe) 핸들 vs Swinging = 로프(Rope) 핸들.",
      "keys": [
        {
          "n": "PP#1",
          "t": "오른손바닥 생명선(엄지 두덩) 부근",
          "d": "능동적 ‘직접 드라이브’(10-11-0-1) — 어큐뮬레이터 #1의 능동적 파워 패키지. 오른팔 트러스트를 클럽헤드로 전달. Hitting 핵심."
        },
        {
          "n": "PP#2",
          "t": "왼손 마지막 3손가락 (새끼·약지·중지)",
          "d": "‘수동적 클럽헤드 래그’(10-11-0-2) — 두 번째 지렛대를 자동 작동. Swinging 핵심."
        },
        {
          "n": "PP#3",
          "t": "오른손 검지 첫마디 (샤프트 옆·윗면)",
          "d": "모든 스윙 절차의 감지·안내 센서(10-11-0-3). 둘 다 — 가장 중요."
        },
        {
          "n": "PP#4",
          "t": "왼팔 상단 · 가슴/어깨 접점",
          "d": "첫 번째 지렛대 구동(10-11-0-4) — 몸통 회전을 팔로 전달. Swinging 핵심."
        }
      ],
      "formula": "Hitting = 도끼(Axe) 핸들 vs Swinging = 로프(Rope) 핸들",
      "extra": "Hitting: 어큐뮬레이터 #1과 PP#3(또는 PP#1)만 사용 → 오른팔 트러스트를 클럽헤드에 직접 전달 · Swinging: 어큐뮬레이터 #2·#3(손), PP#1·PP#4(팔)로 첫 번째 지렛대 → 원심력이 두 번째 지렛대를 작동",
      "line": "그립은 꽉 쥐지 말고 오른손 검지 첫마디에만 클럽 무게를 느껴 보세요. 오른손바닥으로 직접 밀면 히팅, 몸통 회전으로 끌고 오면 스윙이에요."
    },
    {
      "id": "power-accumulators",
      "num": "⑥",
      "en": "Power Accumulators",
      "ko": "파워 어큐뮬레이터 #1~#4",
      "ref": "CH 6 · p.183–187",
      "label": "Power Accumulators",
      "summary": "몸(PA#4) → 오른팔(PA#1) → 콕킹(PA#2) → 회전(PA#3). 마스터 어큐뮬레이터 = PA#4 (Radius Power). 히터는 PA#1을 능동으로 밀고, 스윙어는 원심력으로 PA#2·#3을 가속한다.",
      "keys": [
        {
          "n": "PA#1",
          "t": "Muscle Power (6-B-1-0) — 벤딩하는 오른팔",
          "d": "오른팔꿈치 접힘 → 펴짐. Hitter의 머슬 파워 — 릴리즈에서 오른팔이 펴지며 지렛대 가속을 위한 부드럽고 균일한 트러스트를 만듦. Hitter 능동 / Swinger 수동."
        },
        {
          "n": "PA#2",
          "t": "Velocity Power (6-B-2-0) — 왼 손목 콕킹",
          "d": "Wristcock = 스피드 저장창고. 원심력(Swinging) · 어큐뮬레이터 #1(Hitter)로 작동. 인라인 = 풀 확장(FULL EXTENSION) · Downward. Swinging 핵심."
        },
        {
          "n": "PA#3",
          "t": "Transfer Power (6-B-3-0) — 왼 손목 회전",
          "d": "클럽페이스·리듬·롤 파워 컨트롤 — Wristcock(PA#2)과 완전히 독립적. Out-of-Line 금지(플레인에 수직인 방사형 정렬). 둘 다."
        },
        {
          "n": "PA#4",
          "t": "Radius Power (6-B-4-0) — 왼팔–왼어깨 앵글",
          "d": "몸통(피벗) 파워 = 마스터 어큐뮬레이터. 다운스트로크의 초기 가속을 공급. 오른팔꿈치 Checkrein이 트리거. 둘 다 — 최우선."
        }
      ],
      "formula": "몸(PA#4) → 오른팔(PA#1) → 콕킹(PA#2) → 회전(PA#3)",
      "extra": null,
      "line": "힘 더 주려고 오른팔만 쓰지 말고, 왼팔을 어깨에 붙여서 몸으로 시작하세요 — 손목 회전(페이스)은 마지막에 저절로 따라와요."
    },
    {
      "id": "pivot",
      "num": "⑦",
      "en": "Pivot",
      "ko": "피봇 4가지 · 10-12-A~D",
      "ref": "CH 10 · p.455–460",
      "label": "Pivot",
      "summary": "피봇(Pivot) 변화는 스탠스 정렬이 플레인 라인에 대해 어느 방향(평행/닫힘/열림)인지에 따라 한쪽 또는 양방향으로 생성된 회전(Turn) 모션 4가지로 분류돼 — 10-12-A~D. 같은 날 배운 Shoulder Turn과 짝을 이루고, PA#4(몸=피벗 회전)와 이어져.",
      "keys": [
        {
          "n": "10-12-A",
          "t": "Standard Pivot (표준) — 평행(Square)",
          "d": "백 자유 / 팔로우 자유 · 풀스윙·일반 샷 · “평소처럼 양쪽 다 편하게 돌아요”"
        },
        {
          "n": "10-12-B",
          "t": "Short Pivot (숏) — 닫힘(Closed)",
          "d": "백 자유 / 팔로우 제한 · 드로우·인사이드 궤도 조절 · “백은 다 돌고 치고 나서는 덜 열어요”"
        },
        {
          "n": "10-12-C",
          "t": "Delayed Pivot (딜레이) — 열림(Open)",
          "d": "백 제한 / 팔로우 자유 · 피치샷·페이드·쇼트게임 · “백은 작게, 피니시 쪽으로 확 돌아요”"
        },
        {
          "n": "10-12-D",
          "t": "Zero Pivot (제로) — 모든 정렬 가능",
          "d": "백 참여 X / 팔로우 참여 X · 아주 짧은 칩샷·퍼팅 · “몸은 가만히 두고 팔·손목으로만 톡!”"
        }
      ],
      "formula": null,
      "extra": "Open Stance → Delayed Pivot “왼발 살짝 빼고 백은 작게, 치고 나서 몸을 확 열어 주세요” (피치샷·페이드) · Closed Stance → Short Pivot “오른발 살짝 빼고 백은 충분히, 팔로우는 길게 안 열고 끊어 주세요” (드로우)",
      "line": null
    },
    {
      "id": "shoulder-turn",
      "num": "⑧",
      "en": "Shoulder Turn",
      "ko": "숄더 턴 5가지 · 10-13-A~E",
      "ref": "CH 10 · p.461–466",
      "label": "Shoulder Turn",
      "summary": "5가지 숄더 턴 타입은 스트로크할 때 오른 어깨 모선(비행선)의 관계로 분류돼(10-13-0 GENERAL). 플레인 앵글이 ‘플랫’할수록 오른 어깨를 플레인에 유지(On Plane)하는 데 더 많은 숄더 턴이 필요하고, 업라이트하면 반대다.",
      "keys": [
        {
          "n": "10-13-A",
          "t": "Standard (표준)",
          "d": "플랫(13-B) 백스트로크 숄더 턴 + 온 플레인(13-D) 다운스트로크 숄더 턴의 이중 적용. 풀스윙 기본형."
        },
        {
          "n": "10-13-B",
          "t": "Flat (플랫)",
          "d": "더 플랫한 모든 플레인 앵글에서 오른 어깨를 ‘온 라인’에 배치. 백스윙 전용."
        },
        {
          "n": "10-13-C",
          "t": "Rotated (회전)",
          "d": "척추에 직각인 ‘일반적인’ 패스 → Turned Shoulder Plane Angle. 축 기울기(Axis Tilt)를 쓰면 이동 없는(Shiftless) 힙 턴."
        },
        {
          "n": "10-13-D",
          "t": "On Plane",
          "d": "오른 어깨가 다운스트로크 클럽샤프트 플레인에서 임팩트로 정확히 이동해 파워 패키지 딜리버리 정렬을 설정·지원."
        },
        {
          "n": "10-13-E",
          "t": "Zero (제로)",
          "d": "매우 짧은 스트로크에만 가능·필요. 공보다 몸 위치가 더 중요. 짧은 칩·퍼트."
        }
      ],
      "formula": null,
      "extra": null,
      "line": null
    },
    {
      "id": "hip-turn",
      "num": "⑨",
      "en": "Hip Turn",
      "ko": "힙 턴 5가지 · 10-14-A~E",
      "ref": "CH 10 · p.467~473",
      "label": "Hip Turn",
      "summary": "힙 턴(Hip Turn) 변화는 힙 액션(Hip Action)과 구분하려고 ‘전달되는 모션 타입’과 ‘체중 이동 방식’에 따라 5타입(10-14-A~E)으로 분류돼(10-14-0 GENERAL). 스탠다드(A)가 모든 길이의 기본형 — 턴 + 양방향 체중 이동.",
      "keys": [
        {
          "n": "10-14-A",
          "t": "Standard (표준)",
          "d": "모든 길이의 기본. 양방향으로 체중 이동이 있는 양방향 자유 턴(Turn). 풀스윙 기본형."
        },
        {
          "n": "10-14-B",
          "t": "Slide (슬라이드)",
          "d": "양방향 체중 이동을 하면서 제한(delayed)된 뒤 힙을 슬라이딩해 양방향으로 자유롭게 움직임. 10-14-A와 정확히 같은 제한이 필요."
        },
        {
          "n": "10-14-C",
          "t": "Shiftless (무이동)",
          "d": "양방향 자유 턴이지만 어느 방향으로도 체중 이동이 없다. 정확성 중시 ‘부드러운’ 스트로크. Rotated Shoulder Plane Angle(10-13-C)로만 온 플레인 다운스트로크 숄더 턴."
        },
        {
          "n": "10-14-D",
          "t": "Reverse (리버스)",
          "d": "백스윙 중에 힙을 임팩트 픽스 위치 쪽으로 다시 슬라이딩하는 보상 동작. 발에 급격한 제한. 온 플레인으로 잘 갔다가 잘 내려옴 — 짧은 스트로크에 유용. 그립 타입 ‘B’·‘F’와 호환."
        },
        {
          "n": "10-14-E",
          "t": "Zero (제로)",
          "d": "턴·슬라이드·체중 이동이 모두 없어 무릎·발 액션이 없다. 하프 앤 하프 픽스(10-8-C)에서 가장 효과적."
        }
      ],
      "formula": "Standard(A) = 턴 + 양방향 체중 이동 · Shiftless(C) = 턴만(이동 X) · Zero(E) = 턴 X · 이동 X",
      "extra": "Hip Turn(10-14) = 힙이 어떻게 회전·이동하나 · Hip Action(다음 단원) = 숄더 턴을 작동시키는 방향 — 구분하려고 나눈 분류",
      "line": "체중은 한쪽으로도 안 옮기고 몸통만 제자리에서 부드럽게 회전 — 정확성이 필요한 스윙이에요."
    },
    {
      "id": "hip-action",
      "num": "⑩",
      "en": "Hip Action",
      "ko": "힙 액션 4가지 · 10-15-A~D",
      "ref": "CH 10 · p.474~479",
      "label": "Hip Action",
      "summary": "힙 액션(Hip Action)은 힙 액션(있는 경우)이 숄더 턴을 작동시키는 ‘방향’을 기준으로 4타입(10-15-A~D)으로 분류돼(10-15-0 GENERAL). 스탠다드(A)가 기본형 — 힙이 앞장서서 어깨를 양방향으로 당긴다. 딜레이(B)는 어깨가 백을 이끌고 힙이 다운을 인계받아 오버 스윙을 방지하고, 숏(C)은 그 반대, 제로(D)는 힙 액션 없이 힙 턴만 쓰는 타입이다.",
      "keys": [
        {
          "n": "10-15-A",
          "t": "Standard (표준)",
          "d": "전체적으로 힙이 앞장서서 액션을 시작하고 어깨를 양방향으로 당긴다. 기본형."
        },
        {
          "n": "10-15-B",
          "t": "Delayed (딜레이)",
          "d": "어깨는 백 스트로크 힙 턴을 이끌고 파워를 만들고, 그런 다음 힙이 다운 스트로크 숄더 턴을 인계 받아 주도하여 파워를 만든다. 딜레이 힙 턴은 오버 스윙을 방지. 정해진 양만큼 돌린(또는 안 돌린) 지점에서 ‘세미 락(Semi-lock)’ 후 스타트다운까지 딜레이 — 양방향에서 ‘Clearing of the Right Hip’를 보장하는 유일한 방법."
        },
        {
          "n": "10-15-C",
          "t": "Short (숏)",
          "d": "딜레이 힙 액션의 반대. 힙 액션이 백 스트로크에서 숄더 턴에 파워를 주지만 어깨가 다운스트로크 액션을 대신하게 한다."
        },
        {
          "n": "10-15-D",
          "t": "Zero (제로)",
          "d": "힙 턴이 없는 것을 제외하고는 -A(스텐다드)와 비슷할 수 있지만, 일반적으로 양방향으로 일딩이와 어깨 관계를 지각할 수 있는 느슨함이 있다. 모션은 힙 턴 전용이며 어느 방향으로든 ‘진정한’ 액션이 아니다."
        }
      ],
      "formula": "Standard(A) = 힙이 앞장 · Delayed(B) = 백은 어깨→다운은 힙 · Short(C) = 반대 · Zero(D) = 힙 액션 없음",
      "extra": "힙 턴(10-14) = 힙이 어떻게 회전·이동하나 · 힙 액션(10-15) = 힙이 숄더 턴을 작동시키는 방향 — 다음 단원 KNEE ACTION(p.480~)",
      "line": "백스윙은 어깨가 먼저 끌고, 스타트다운에서 힙이 인계받아 이끌어요 — 오버스윙 방지."
    },
    {
      "id": "knee-action",
      "num": "⑪",
      "en": "Knee Action",
      "ko": "무릎 액션 5가지 · 10-16-A~E",
      "ref": "CH 10 · p.480~486",
      "label": "Knee Action",
      "summary": "무릎 액션(Knee Action)은 (1) 구부러진 상태와 펴진 상태의 조합 및 (2) 이러한 조합이 발생하는 기준점(Top·Sit Down·Finish)으로 5타입(10-16-A~E)으로 분류돼(10-16-0 GENERAL). 스탠다드(A)가 기본형 — 탑에서 오른 무릎을 펴고 왼 무릎을 굽혔다가 싯다운에서 양 무릎을 굽힌 상태로 통과해 피니쉬에서 반전하며 스트로크 양 끝에 최대 힙 경사(Slant)를 만든다. 레프트 앵커(B)는 싯다운 후 왼 무릎을 펴지 않고, 라이트 앵커(C)는 그 반대로 싯다운까지 두 무릎을 굽혀 두었다가 왼 무릎부터 펴며, 더블 앵커(D)는 두 무릎을 어드레스 구부린 위치로 유지, 제로(E)는 무릎 액션이 없다.",
      "keys": [
        {
          "n": "10-16-A",
          "t": "Standard (스탠다드)",
          "d": "양방향으로 극한의 동작이 포함된다. 오른 무릎을 똑바로 펴고 왼 무릎을 구부리고, 탑 위치에서 왼 무릎을 똑바로 펴고 오른 무릎을 구부려 피니쉬를 위한 반전 상태인 양 무릎 구부리기(Sit-Down Position) 동작으로 통과한다. 이 시퀀스는 스트로크의 양 끝에 최대 힙 경사(Slant)를 만든다. 기본형."
        },
        {
          "n": "10-16-B",
          "t": "Left Anchor (레프트 앵커)",
          "d": "싯 다운(Sit Down) 위치를 통과한 후에 왼 무릎이 펴지지 않는다는 점을 제외하면 위의 -A(스텐다드)와 같다. 임팩트 및 팔로우-스로우를 통해 일딩이를 더 플랫한 방향으로 유지 시킨다."
        },
        {
          "n": "10-16-C",
          "t": "Right Anchor (라이트 앵커)",
          "d": "-B(LEFT ANCHOR)의 정반대이다. 싯 다운(Sit Down) 위치로 지나갈 때까지 양 무릎이 구부려져 있다. 그런 다음 왼쪽 무릎이 펴지기 시작한다. 이렇게 하면 무릎이 임팩트 전 모선에서 모두 플랫하게 유지되지만 팔로우-스로우에서 왼 무릎을 굳게 펴면 더 빨리 상승하는 경향이 있다."
        },
        {
          "n": "10-16-D",
          "t": "Double Anchor (더블 앵커)",
          "d": "두 무릎은 전체 스트로크에 걸쳐 어드레스 위치 구부린 위치가 유지되어 매우 플랫한 힙 모션을 만든다."
        },
        {
          "n": "10-16-E",
          "t": "Zero (제로)",
          "d": "무릎 액션은 Zero 또는 최소이다. 제로 피봇(Zero Pivot) 또는 제로 힙 턴(Zero Hip Turn) 및 제로 풋 액션(Zero Foot Action)에서만 사용되기 때문에 아무런 액션이 발생하지 않는다."
        }
      ],
      "formula": "Standard(A) = 탑: 오른 무릎 폄·왼 무릎 굽힘 → 싯다운: 양 무릎 굽힘 → 피니쉬: 반전 (양 끝 최대 힙 경사 Slant)",
      "extra": "힙 액션(10-15) = 힙이 어느 방향으로 숄더 턴을 작동시키나 · 무릎 액션(10-16) = 무릎이 어느 기준점에서 구부러지고 펴지나 — 다음 단원 FOOT ACTION(p.487~)",
      "line": "탑에서 오른 무릎을 펴고 싯다운에서 두 무릎을 굽혔다가 피니쉬에서 반대로 — 스탠다드 무릎 액션이에요."
    },
    {
      "id": "foot-action",
      "num": "⑫",
      "en": "Foot Action",
      "ko": "풋 액션 5가지 · 10-17-A~E",
      "ref": "CH 10 · p.487~493",
      "label": "Foot Action",
      "summary": "풋 액션(Foot Action)은 (1) 세 가지 발 위치 조합(1. Flat · 2. Rolled · 3. Lifted(Heel) — 각 발을 개별적으로 고려) 및 (2) 스트로크의 세 기준점(Top·Sit Down·Finish)으로 5타입(10-17-A~E)으로 분류돼(10-17-0 GENERAL). 스탠다드(A)가 기본형 — 이 절차는 최대 풋 액션을 만든다: 탑에서 왼발은 Rolled and Lifted, 싯다운에서 양발이 플랫하게 통과한 후 피니쉬에서 오른발은 \"Rolled\" and \"Lifted\" 된다. 플랫(B)은 스트로크 내내 두 발을 플랫하게 유지하면서 발의 일반적인 롤(Roll)을 허용, 플랫 레프트(C)는 왼 뒤꿈치가 항상 Lifted되지 않는 점만 A와 다르고, 플랫 라이트(D)는 오른 뒤꿈치가 항상 Lifted되지 않는 점만 A와 다르며, 제로(E)는 Zero Pivot 또는 Zero Hip Turn에서만 사용되므로 여기서 \"Roll\" 및 \"Lift\"는 최소화이다.",
      "keys": [
        {
          "n": "10-17-A",
          "t": "Standard (스탠다드)",
          "d": "이 절차는 최대 풋 액션을 만든다. 탑에서 왼발은 Rolled and Lifted에서 Sit-Down에서 양발이 플랫하게 통과한 후, 오른발은 피니쉬에서 \"Rolled\" and \"Lifted\" 된다. 기본형."
        },
        {
          "n": "10-17-B",
          "t": "Flat (플랫)",
          "d": "스트로크 내내 두 발을 플랫하게 유지하면서 발의 일반적인 롤(Roll)을 허용한다."
        },
        {
          "n": "10-17-C",
          "t": "Flat Left (플랫 레프트)",
          "d": "왼 뒤꿈치가 항상 Lifted되지 않는다는 점에서만 위의 -A(스텐다드)와 다르다."
        },
        {
          "n": "10-17-D",
          "t": "Flat Right (플랫 라이트)",
          "d": "오른 뒤꿈치가 항상 Lifted되지 않는다는 점에서만 위의 -A(스텐다드)와 다르다."
        },
        {
          "n": "10-17-E",
          "t": "Zero (제로)",
          "d": "Zero Pivot 또는 Zero Hip Turn에서만 사용되므로 여기서 \"Roll\"및 \"Lift\"는 최소화이다."
        }
      ],
      "formula": "Standard(A) = 탑: 왼발 Rolled & Lifted → 싯다운: 양발 Flat → 피니쉬: 오른발 Rolled & Lifted (최대 풋 액션)",
      "extra": "무릎 액션(10-16) = 무릎이 어느 기준점에서 구부러지고 펴지나 · 풋 액션(10-17) = 발이 어느 기준점에서 Flat · Rolled · Lifted 되나 — 다음 단원 LEFT WRIST ACTION(p.494~)",
      "line": "탑에서는 왼발이 굴러 들고, 싯다운에서 두 발이 평평하게 지나가고, 피니쉬에서는 오른발이 굴러 들려요 — 풋 액션이 가장 큰 기본형이에요."
    },
    {
      "id": "left-wrist-action",
      "num": "⑬",
      "en": "Left Wrist Action",
      "ko": "왼 손목 액션 7가지 · 10-18-A~G",
      "ref": "CH 10 · p.494~502",
      "label": "Left Wrist Action",
      "summary": "왼 손목 액션(Left Wrist Action)은 임팩트 전 왼 손목 위치 변화에 따라 분류돼(10-18-0 GENERAL). 백 스트로크 위치는 \"Turned\" 및/또는 \"Cocked\", 다음 스트로크 위치는 \"Rolled\" 및/또는 \"Uncocked\"이다(Chapter 4). 10-2-C · 10-2-D · 변형 \"B\"를 제외하고는 \"Bent\" 또는 \"Arched\"은 절대로 안 되고, 7가지 액션(10-18-A~G)이 있으며 플라잉 웨지(6-B-3-0-1)를 준수해야 한다. 기본형은 스탠다드(A) — 백 스트로크에서 손목은 Turned and Cocked(FCT) 되므로 릴리즈에서 손목은 Rolled and Uncocked이 돼야 하며, 이 절차를 사용하는 경우에만 손을 힌지 액션 위치로 \"스위블\" 할 수 있다(4-D-0. 스터디). 더블(B)은 원 손목이 더블 콕 위치(Cocked and Bent)에 있다는 점을 제외하면 -A와 같고 진정한 원심력 스윙으로 제한된다. 싱글(C)은 원 손목이 Cocked이 되지만 Turned 되지 않으며(세 가지 대체 절차 · 실제로 손의 움직임이 없어 클럽헤드 임팩트 픽스 정렬 유지), 하프(D)는 \"Turned\"된 다음 \"Rolled\"되지만 Cocked은 없고(어큐뮬레이터 #3 강조), 컷 샷(E)은 임팩트에서 \"Roll\"이 없다. 스페셜(F)은 Single Wrist Action으로 백 스트로크을 하고 Standard Wrist Action으로 다운 스트로크를 하며, 제로(G)는 추가된 Turning, Rolling or Cocking 없이 스트로크 전체에서 선택한 힌징(Hinging)를 사용한다.",
      "keys": [
        {
          "n": "10-18-A",
          "t": "Standard (스탠다드)",
          "d": "백 스트로크에서 손목은 Turned and Cocked(FCT) 되므로 릴리즈에서 손목은 Rolled and Uncocked이 돼야 한다. 이 절차를 사용하는 경우에만 손을 힌지 액션 위치로 \"스위블\" 할 수 있다(4-D-0. 스터디). 기본형."
        },
        {
          "n": "10-18-B",
          "t": "Double (더블)",
          "d": "원 손목이 더블 콕 위치(Cocked and Bent)에 있다는 점을 제외하면 위의 -A(스텐다드)와 같다. 진정한 원심력 스윙으로 제한된다."
        },
        {
          "n": "10-18-C",
          "t": "Single (싱글)",
          "d": "원 손목은 Cocked이 되지만 Turned 되지 않는다. 퍼팅이 On Plane \"탑\" 위치로 Horizontal Hinging / Angled Hinging을 가져오게 하거나 손목을 'Vertical'로 유지한다. 스트로크에서 실제로 손의 움직임이 없으므로 클럽헤드 임팩트 픽스 정렬은 그대로 유지된다."
        },
        {
          "n": "10-18-D",
          "t": "Half (하프)",
          "d": "손목은 \"Turned\"된 다음 \"Rolled\"되지만 Cocked은 없다. 어큐뮬레이터 #3이 강조된다."
        },
        {
          "n": "10-18-E",
          "t": "Cut Shot (컷 샷)",
          "d": "플레인 라인 조합(10-5)이나 릴리즈 전 손목 액션과 상관없이 임팩트에서 \"Roll\"은 없다."
        },
        {
          "n": "10-18-F",
          "t": "Special (스페셜)",
          "d": "Single Wrist Action으로 백 스트로크을 하고 Standard Wrist Action으로 다운 스트로크를 한다."
        },
        {
          "n": "10-18-G",
          "t": "Zero (제로)",
          "d": "추가된 Turning, Rolling or Cocking 없이 스트로크 전체에서 선택한 힌징(Hinging)를 사용한다."
        }
      ],
      "formula": "Standard(A) = 백 스트로크 Turned and Cocked(FCT) → 릴리즈 Rolled and Uncocked (기본형)",
      "extra": "풋 액션(10-17) = 발이 어느 기준점에서 Flat · Rolled · Lifted 되나 · 왼 손목 액션(10-18) = 임팩트 전 왼 손목이 Turned · Cocked · Rolled · Uncocked 되나 — 다음 단원 LAG LOADING(p.503~)",
      "line": "백 스트로크에서 왼 손목이 Turned and Cocked(FCT) 됐다가, 릴리즈에서 Rolled and Uncocked으로 풀려요 — 이 절차일 때만 손을 힌지 액션 위치로 '스위블' 할 수 있어요."
    },
    {
      "id": "lag-loading",
      "num": "⑭",
      "en": "Lag Loading",
      "ko": "래그 로딩 3가지 · 10-19-A~C",
      "ref": "CH 10 · p.503~510",
      "label": "Lag Loading",
      "summary": "래그 로딩(Lag Loading)은 두 번째 지렛대(클럽)를 가속하는 절차의 차이에 따라 분류돼(10-19-0 GENERAL). 반지름(Radially) 방향과 종(Longitudinally) 방향은 상호 배타적이라 둘 다 동시에 적용할 수 없고, 실행의 특성을 결정해 Drive(10-19-A) · Drag(10-19-C) · Flick(10-19-B) 중 하나를 릴리즈로 만든다. 래그 로딩은 클럽헤드 래그 프레슈어 포인트 느낌으로 전체 모션에 영향을 주며, 모두 도리깨(Fail)의 법칙을 준수해야 한다. Drive Loading은 최소 래그[짧은(컴팩트)스트로크] - 근육(근육 당김), Drag Loading은 최대 래그[풀(롱)스트로크]로 되는 경향이 있으며 근육이 늘어나는 것(힘줄 당김)이고, Float Loading은 둘 중 하나일 수 있다(7-20, 참조). Drive(A)는 \"Hitter\"의 \"액슬 핸들(Axe Handle)\" 기술로 오른팔 트러스트로 실행해 뒤처진(lagging) 클럽헤드를 푸쉬(PUSH)하고, Downstroke(B)는 스타트 다운까지 손목 콕킹을 딜레이 시켜 부드럽고 천천히 한 뒤 Flick(자동 또는 비-지능)으로 이어져 19-B/A 또는 19-B/C로 지정된다. Drag(C)는 \"Swinger\"의 당기는(PULL) 로프 핸들 기법으로 클럽 샤프트를 종(Longthwise) 방향으로 가속하며(화살통에서 화살을 빼는 것처럼) \"즉각적인 가속\" 힙 액션(10-15-B)으로 Throw Out Action(6-B-3)에 리듬을 설정한다.",
      "keys": [
        {
          "n": "10-19-0",
          "t": "GENERAL (일반 원칙)",
          "d": "래그 로딩(클럽헤드 느낌)은 두 번째 지렛대(클럽)를 가속하는 절차의 차이에 따라 분류된다. 반지름(Radially) 방향 또는 종(Longitudinally) 방향으로 상호 배타적이며, 둘 다 동시에 적용할 수는 없다. 모두 도리깨(Fail)의 법칙을 준수해야 한다."
        },
        {
          "n": "10-19-A",
          "t": "Drive Loading (드라이브)",
          "d": "\"Hitter\"의 \"액슬 핸들(Axe Handle)\" 기술이다. 느린 스타트다운에서 임팩트까지 휘어진 클럽샤프트를 가속하기 위해 노력하는 클럽헤드 래그(Angular Inertia)에 대한 철저한 오른팔 트러스트로 실행돼야 한다(2-N 참조). 확실 임팩트로 뒤처진(lagging) 클럽헤드를 푸쉬(PUSH)해야 한다."
        },
        {
          "n": "10-19-B",
          "t": "Downstroke (or Float) Loading (다운스트로크/플로트)",
          "d": "스타트 다운까지 손목 콕킹을 딜레이 시키고, 스트로크 패턴 조립 시점을 지정된 대로 완료한다. 콕킹 모션이 전혀 날카롭지 않고 부드럽고 천천히 이루어진다. 자동 또는 비-지능인 플릭(Flicking)액션은 Drive 또는 Drag Loading으로 계속되어, 19-B/A 또는 19-B/C로 지정된다."
        },
        {
          "n": "10-19-C",
          "t": "Drag Loading (드래그)",
          "d": "\"Swinger\"의 당기는(PULL) 로프 핸들 기법으로써, 빠른 스타트다운부터 릴리즈까지 클럽 샤프트를 종(Longthwise) 방향으로 가속하기 위해 노력하며, 화살통에서 화살을 빼는 것처럼 클럽을 아래로 움직이면서 시작해야 한다. \"즉각적인 가속\" 힙 액션(10-15-B)을 채택하여 즉시 Throw Out Action(6-B-3)에 리듬을 설정한다."
        }
      ],
      "formula": "Drive(A) = 액슬 핸들·근육 당김 · Drag(C) = 로프 핸들·힘줄 당김 · 중간 = Float Loading(B)",
      "extra": "왼 손목 액션(10-18) = 임팩트 전 왼 손목이 Turned · Cocked · Rolled · Uncocked 되나 · 래그 로딩(10-19) = 두 번째 지렛대(클럽)를 가속하는 절차가 Drive · Drag · Flick 중 무엇인가 — 다음 단원 TRIGGER TYPES(p.511~)",
      "line": "래그 로딩은 클럽을 두 번째 지렛대처럼 가속하는 방식이에요 — 근육으로 당기는 짧은 컴팩트 스트로크가 Drive, 힘줄로 당기는 긴 스트로크가 Drag, 그 사이가 Float Loading이에요."
    },
    {
      "id": "trigger-types",
      "num": "⑮",
      "en": "Trigger Types",
      "ko": "트리거 타입 5가지 · 10-20-A~E",
      "ref": "CH 10 · p.511~517",
      "label": "Trigger Types",
      "summary": "트리거 타입(Trigger Types)은 액션의 원천(Origin of Action)에 따라 분류된다(10-20-0 GENERAL). 파워 패키지 릴리즈 트리거에 대한 5가지 기본 절차가 나열되어 있고, 다섯 가지 파워 패키지 트리거 절차는 파워 패키지 릴리즈(11-24)와 거의 같은 순서로 나열되어 있다. 변형은 반드시 4-D-0을 준수해야 한다. 10-20-A THE HAND THROW는 탑에서 손이 클럽을 바로 스윙하는 타입으로 \"Hands Only\" 퍼팅 스트로크에서 사용되고(잘 교육 받은 손을 제외하고는 매우 위험, 어큐뮬레이터 릴리즈는 매우 점진적), 10-20-B THE RIGHT ARM THROW는 오른팔(PA #1)이 초기 또는 후반 릴리즈에서 지렛대를 임펙트으로 밀어 넣기만 하는 타입으로 일반적으로 Hitter(10-19-A)로 제한된다. 10-20-C SHOULDER TURN THROW는 왼팔 프레슈어 포인트 #4 로딩 모션(10-11)에 대한 숄더 턴의 급격한 초기 가속이 드래그 로딩(10-19-C)에 의해 피벗의 가속이 감소하면 왼팔이 자동으로 가슴에서 떨어진다(2-M-4 참조). 10-20-D DELIVERY PATH THROW는 딜리버리 라인의 하단 아크가 시작되는 곳(10-23)에 긴 아크 또는 짧은 아크가(7-23) 있으면 자동으로 트리거 되고(Hitting은 THE RIGHT ARM THROW, Swinging은 SHOULDER TURN THROW와 함께 사용), 의도적으로 트리거하면 비-자동 버전을 만들 수 있으며 에이밍 포인트를 조정해야 한다. 10-20-E WRIST THROW는 오른손을 시퀀싱된 릴리즈까지 플레인에 palm-up으로 두고 임의의 지점에서 손목의 Roll로 비-자동 버전을 만들며(어려우면 10-20-D 유지) Swinging만 호환할 수 있다(6-H-0-E. 참조).",
      "keys": [
        {
          "n": "10-20-0",
          "t": "GENERAL (일반 원칙)",
          "d": "트리거 타입은 액션의 원천(Origin of Action)에 따라 분류된다. 파워 패키지 릴리즈 트리거에 대한 5가지 기본 절차가 나열되어 있고, 파워 패키지 릴리즈(11-24)와 거의 같은 순서다. 변형은 반드시 4-D-0을 준수해야 한다."
        },
        {
          "n": "10-20-A",
          "t": "THE HAND THROW (핸드 스로우)",
          "d": "탑에서 손이 클럽을 바로 스윙한다. 잘 교육 받은 손을 제외하고는 매우 위험하다. 어큐뮬레이터 릴리즈는 매우 점진적이어서 임팩트 또는 그 전에 모두 비워지지 않는다. \"Hands Only\" 퍼팅 스트로크에서 사용된다."
        },
        {
          "n": "10-20-B",
          "t": "THE RIGHT ARM THROW (오른팔 스로우)",
          "d": "오른팔(PA #1)은 초기 또는 후반 릴리즈에서 지렛대를 임펙트으로 밀어 넣기만 하면 된다. 일반적으로 Hitter(10-19-A)로 제한된다."
        },
        {
          "n": "10-20-C",
          "t": "SHOULDER TURN THROW (숄더 턴 스로우)",
          "d": "왼팔 프레슈어 포인트 #4 로딩 모션(10-11)에 대한 숄더 턴의 급격한 초기 가속이 드래그 로딩(10-19-C)에 의해 피벗의 가속이 감소하면 왼팔이 자동으로 가슴에서 떨어진다 (2-M-4 참조)."
        },
        {
          "n": "10-20-D",
          "t": "DELIVERY PATH THROW (딜리버리 패스 스로우)",
          "d": "딜리버리 라인의 하단 아크가 시작되는 곳(10-23)에 긴 아크 또는 짧은 아크가(7-23) 있으면 이 던지기(Throw)가 자동으로 트리거 된다. Hitting의 경우 THE RIGHT ARM THROW(10-20-B)와 Swinging의 경우 SHOULDER TURN THROW(10-20-C)와 함께 사용된다."
        },
        {
          "n": "10-20-E",
          "t": "WRIST THROW (손목 스로우)",
          "d": "오른손은 시퀀싱된 릴리즈를 생성할 때까지 플레인에 palm-up으로 남아 있어야 한다. 임의의 지점에서 의도적으로 손목의 Roll을 시작하여 비-자동 버전을 만들 수 있다. Swinging만 호환할 수 있다(6-H-0-E. 참조)."
        }
      ],
      "formula": "액션의 원천(Origin of Action)으로 분류 — A 핸드 · B 오른팔(Hitter) · C 숄더 턴(Swinger) · D 딜리버리 패스(자동) · E 손목(Swinging만)",
      "extra": "래그 로딩(10-19) = 두 번째 지렛대(클럽)를 가속하는 절차가 Drive · Drag · Flick 중 무엇인가 · 트리거 타입(10-20) = 그 릴리즈가 언제·어디서 시작(원천)되나 — 다음 단원 POWER PACKAGE ASSEMBLY POINTS(p.518~)",
      "line": "트리거 타입은 액션이 어디서 시작되나로 다섯 가지예요 — 손(A), 오른팔(B, 히터), 숄더 턴(C, 스윙어), 딜리버리 패스(D, 자동), 손목(E). 딜리버리 라인 하단 아크가 시작되는 곳(10-23)에서 긴 아크·짧은 아크가 있으면 자동으로 트리거돼요."
    },
    {
      "id": "pp-assembly",
      "num": "⑯",
      "en": "Power Package Assembly Points",
      "ko": "파워 패키지 조립 지점 5가지 · 10-21-A~E",
      "ref": "CH 10 · p.518~524",
      "label": "PP Assembly Points",
      "summary": "파워 패키지 조립 지점(Power Package Assembly Points)은 조립이 완료된 딜리버리 패스에 따라 분류된다(10-21-0 GENERAL). 세 개의 기준점이 5개의 변동을 만든다 — 1. 각 라인 패스의 탑 · 2. 딜리버리 패스에 있는 모든 지점 · 3. 탑(엔드)을 초과하는 모든 지점. 다음 스트로크에서 #3 프레슈어 포인트가 설정될 때까지 조립은 완료되지 않는다. \"탑\"은 손이 어깨높이에 있고 플레인 위에 있음을 의미하며, \"탑\"은 백 스트로크의 끝이다(클럽, 플레인 앵글 또는 바디 포지션은 이 관계를 변경하지 않는다). 10-21-A TOP은 패키지 조립이 손이 다음 스트로크가 시작하기 전에 탑에서 완료되고, 10-21-B SIDE는 패스에 있는 모든 지점이 백 스트로크의 끝 또는 해당 특정 스트로크의 탑일 수 있다는 점을 제외하고 A(TOP)와 같다. 10-21-C END는 다음 스트로크에서 볼에 대한 어떤 패스가 사용되는지와 관계없이 백 스트로크에서 탑을 너머 아치를 만들 때 백 스트로크 끝(End)에서 조립이 발생할 수 있고, 10-21-D DOWNSTROKE TOP은 손이 아크의 엔드(End)에서 조립이 완료되기를 기다리지 않고 탑으로 다시 이동해 손이 다음 스트로크 패스를 따라 강하게 이동하는 탑에서 조립이 완료된다는 점을 제외하고 10-21-C (End)와 같다. 10-21-E DOWNSTROKE SIDE는 10-21-D(Downstroke Top)의 단축 버전으로, 손이 다음 스트로크 패스를 따라 이동하는 동안 손이 탑에서 조립이 완료되지 않고 다시 볼 쪽으로 이동하면서 라인을 따라 사전 설정된 포인트(릴리즈 포인트까지 포함)에서 실제 조립이 완료된다는 점을 제외하면 10-21-A(Top)와 같다.",
      "keys": [
        {
          "n": "10-21-0",
          "t": "GENERAL (일반 원칙)",
          "d": "파워 패키지 조립 지점은 조립이 완료된 딜리버리 패스에 따라 분류된다. 세 개의 기준점이 5개의 변동을 만든다. 1. 각 라인 패스의 탑. 2. 딜리버리 패스에 있는 모든 지점. 3. 탑(엔드)을 초과하는 모든 지점. 다음 스트로크에서 #3 프레슈어 포인트가 설정될 때까지 조립은 완료되지 않는다. \"탑\"은 손이 어깨높이에 있고 플레인 위에 있음을 의미한다. 클럽, 플레인 앵글 또는 바디 포지션은 이 관계를 변경하지 않는다. \"탑\"은 백 스트로크의 끝이다."
        },
        {
          "n": "10-21-A",
          "t": "TOP (탑)",
          "d": "패키지 조립은 손이 다음 스트로크가 시작하기 전에 탑에서 완료된다."
        },
        {
          "n": "10-21-B",
          "t": "SIDE (사이드)",
          "d": "패스에 있는 모든 지점이 백 스트로크의 끝 또는 해당 특정 스트로크의 탑일 수 있다는 점을 제외하고 위(Top)의 \"A\"와 같다."
        },
        {
          "n": "10-21-C",
          "t": "END (엔드)",
          "d": "다음 스트로크에서 볼에 대한 어떤 패스가 사용되는지와 관계없이 백 스트로크에서 탑을 너머 아치를 만들 때 백 스트로크 끝(End)에서 조립이 발생할 수 있다."
        },
        {
          "n": "10-21-D",
          "t": "DOWNSTROKE TOP (다운스트로크 탑)",
          "d": "손이 아크의 엔드(End)에서 조립이 완료되기를 기다리지 않고 탑으로 다시 이동하여 손이 다음 스트로크 패스를 따라 강하게 이동하는 탑에서 조립이 완료된다는 점을 제외하고 위의 10-21-C (End)와 같다."
        },
        {
          "n": "10-21-E",
          "t": "DOWNSTROKE SIDE (다운스트로크 사이드)",
          "d": "위의 10-21-D(Downstroke Top)의 단축 버전이다. 손이 다음 스트로크 패스를 따라 이동하는 동안 손이 탑에서 조립이 완료되지 않고 다시 볼 쪽으로 이동하면서 라인을 따라 사전 설정된 포인트(릴리즈 포인트까지 포함)에서 실제 조립이 완료된다는 점을 제외하면 10-21-A(Top)와 같다."
        }
      ],
      "formula": "세 기준점(① 각 라인 패스의 탑 ② 딜리버리 패스에 있는 모든 지점 ③ 탑(엔드)을 초과하는 지점) → 5개의 변동",
      "extra": "트리거 타입(10-20) = 릴리즈가 언제·어디서 시작(원천)되나 · 조립 지점(10-21) = 파워 패키지 조립이 어디서 완료되나 — 다음 단원 POWER PACKAGE LOADING ACTION(p.525~)",
      "line": "파워 패키지 조립 지점은 조립이 완료되는 딜리버리 패스로 다섯 가지예요 — 탑(A), 사이드(B), 엔드(C), 다운스트로크 탑(D), 다운스트로크 사이드(E). 다음 스트로크에서 #3 프레슈어 포인트가 잡힐 때까지 조립은 끝난 게 아니에요."
    },
    {
      "id": "pp-loading",
      "num": "⑰",
      "en": "Power Package Loading Action",
      "ko": "파워 패키지 로딩 액션 3가지 · 10-22-A~C",
      "ref": "CH 10 · p.525~529",
      "label": "PP Loading Action",
      "summary": "파워 패키지 로딩 액션(Power Package Loading Action)은 액션이 시작될 수 있는 3개의 기준점을 기준으로 분류된다(10-22-0 GENERAL). 액션의 다양성은 무한하지만, 전체 아크의 대략적인 부분에서 간단한 세 가지 — 가능한 한 날카롭게(Snap), 가능한 한 점진적으로(Sweep), 그리고 그사이 어딘가 — 로 나뉜다. 10-22-A FULL SWEEP은 백 스트로크가 시작될 때 로딩 액션을 시작하여 부드럽고 균등하게 지렛대를 가속하여 의도한 조립 지점에 도달한다. 10-22-B RANDOM SWEEP은 Snap과 Sweep의 극단 사이의 미리 결정된 지점에서 로딩 액션을 시작하고 의도된 조립 지점 위치에 도달한다. 10-22-C SNAP은 지렛대의 딜레이 된 스냅과 함께 마지막 순간에 파워 패키지 로딩을 배치한다.",
      "keys": [
        {
          "n": "10-22-0",
          "t": "GENERAL (일반 원칙)",
          "d": "로딩 액션은 액션이 시작될 수 있는 3개의 기준점을 기준으로 분류된다. 액션의 다양성은 무한하지만, 전체 아크의 대략적인 부분에서 간단한 세 가지 가능한 한 날카롭게(Snap), 가능한 한 점진적으로(Sweep), 그리고 그사이 어딘가로 나뉜다."
        },
        {
          "n": "10-22-A",
          "t": "FULL SWEEP (풀 스윕)",
          "d": "백 스트로크가 시작될 때 로딩 액션을 시작하여 부드럽고 균등하게 지렛대를 가속하여 의도한 조립 지점에 도달한다."
        },
        {
          "n": "10-22-B",
          "t": "RANDOM SWEEP (랜덤 스윕)",
          "d": "Snap과 Sweep의 극단 사이의 미리 결정된 지점에서 로딩 액션을 시작하고 의도된 조립 지점 위치에 도달한다."
        },
        {
          "n": "10-22-C",
          "t": "SNAP (스냅)",
          "d": "지렛대의 딜레이 된 스냅과 함께 마지막 순간에 파워 패키지 로딩을 배치한다."
        }
      ],
      "formula": "액션이 시작될 수 있는 3개의 기준점으로 분류 — A FULL SWEEP · B RANDOM SWEEP · C SNAP (Sweep ↔ 그사이 ↔ Snap)",
      "extra": "조립 지점(10-21) = 파워 패키지 조립이 어디서 완료되나 · 로딩 액션(10-22) = 액션이 어디서 시작되나 — 다음 단원 POWER PACKAGE DELIVERY PATHS(p.530~)",
      "line": "파워 패키지 로딩 액션은 액션이 어디서 시작되나로 세 가지예요 — 백 스트로크 시작부터 부드럽고 고르게 지렛대를 가속하는 풀 스윕(A), 두 극단 사이 미리 정한 지점에서 시작하는 랜덤 스윕(B), 지렛대의 늦춰진 스냅과 함께 마지막 순간에 로딩을 넣는 스냅(C)이에요."
    },
    {
      "id": "pp-delivery",
      "num": "⑱",
      "en": "Power Package Delivery Paths",
      "ko": "파워 패키지 딜리버리 패스 5가지 · 10-23-A~E",
      "ref": "CH 10 · p.530~536",
      "label": "PP Delivery Paths",
      "summary": "파워 패키지 딜리버리 패스(Power Package Delivery Paths)는 손이 이동하는 세 가지 가능한 패스 타입을 기준으로 분류되고, 그 결과 5개의 정의 가능한 패스가 있다(10-23-0 GENERAL). 딜리버리 패스는 클럽헤드가 아닌 손(Hands)의 패스이고, 5개의 다른 스트로크 패스는 동일한 백 스트로크 이동에도 모두 유효하다. 10-23-A STRAIGHT LINE은 플레인 시프트가 없을 때 에이밍 포인트를 통과하는 팁의 손 위치에서 직접 이어지는 직선인 딜리버리 패스에 손을 유지한다. 10-23-B ANGLED LINE은 다운 스트로크에서 엘보 플레인 앵글(또는 다시 뒤로) 이동을 포함하는 플레인 앵글 변형과 함께 사용되며, 스트레이트 탑 위치에서 손은 에이밍 포인트로 직접 드라이브를 시작하기 전에 엘보 플레인 앵글의 플레인까지 거의 수직 패스로 이동한다. 10-23-C TOP ARC AND STRAIGHT LINE은 손이 탑 위치를 넘어 엔드에서 다시 탑 위치로 돌아올 때 아크를 따라 위아래로 이동하며, 이 \"재추적(retracing)\"는 드래그 로딩(10-19-C)의 종(Longitudinal) 방향 가속에 이상적이다. 10-23-D TOP ARC AND ANGLED LINE은 탑 위치에서 손이 Angled Line 딜리버리 패스(위의 \"B\")를 취하는 것을 제외하고는 위의 \"C\"와 같다. 10-23-E CIRCLE은 스트레이트 라인 패스가 시도되지 않고, 손은 탑 아래 또는 위에 형성된 탑의 아크의 연속성을 따라 스윙하며, 모든 조립 지점에서 볼까지의 패스는 써클이다 — \"No Axis Tilt\" 및 이프리치 아크 딜리버리 라인에서만 사용된다.",
      "keys": [
        {
          "n": "10-23-0",
          "t": "GENERAL (일반 원칙)",
          "d": "파워 패키지 딜리버리 패스는 손이 이동하는 세 가지 가능한 패스 타입을 기준으로 분류된다. 그 결과 5개의 정의 가능한 패스가 있다. 딜리버리 패스는 클럽헤드가 아닌 손(Hands)의 패스이다. 5개의 다른 스트로크 패스는 동일한 백 스트로크 이동에도 모두 유효하다."
        },
        {
          "n": "10-23-A",
          "t": "STRAIGHT LINE (스트레이트 라인)",
          "d": "플레인 시프트가 없을 때, 에이밍 포인트를 통과하는 팁의 손 위치에서 직접 이어지는 직선인 딜리버리 패스에 손을 유지한다."
        },
        {
          "n": "10-23-B",
          "t": "ANGLED LINE (앵글드 라인)",
          "d": "다운 스트로크에서 엘보 플레인 앵글(또는 다시 뒤로) 이동을 포함하는 플레인 앵글 변형과 함께 사용된다. 스트레이트 탑 위치에서 손은 에이밍 포인트로 직접 드라이브를 시작하기 전에 엘보 플레인 앵글의 플레인까지 거의 수직 패스로 이동한다."
        },
        {
          "n": "10-23-C",
          "t": "TOP ARC AND STRAIGHT LINE (탑 아크 + 직선)",
          "d": "손이 탑 위치를 넘어 엔드에서 다시 탑 위치로 돌아올 때 아크를 따라 위아래로 이동한다. 이 \"재추적(retracing)\"는 드래그 로딩(10-19-C)의 종(Longitudinal) 방향 가속에 이상적이다."
        },
        {
          "n": "10-23-D",
          "t": "TOP ARC AND ANGLED LINE (탑 아크 + 앵글)",
          "d": "이 패스는 탑 위치에서 손이 Angled Line 딜리버리 패스(위의 \"B\")를 취하는 것을 제외하고는 위의 \"C\"와 같다."
        },
        {
          "n": "10-23-E",
          "t": "CIRCLE (써클)",
          "d": "여기서는 스트레이트 라인 패스가 시도되지 않는다. 손은 탑 위치에 도달했는지와 관계없이 패스의 일부가 탑의 아크가 될 수 있으므로, 탑 아래 또는 위에 형성된 탑의 아크의 연속성을 따라 스윙한다. 모든 조립 지점에서 볼까지의 패스는 써클이며, 일반적으로 필요한 것은 아니지만 \"No Axis Tilt\" 및 이프리치 아크 딜리버리 라인에서만 사용된다."
        }
      ],
      "formula": "손(Hands)이 이동하는 3가지 패스 타입으로 분류 → 5개 — A STRAIGHT LINE · B ANGLED LINE · C TOP ARC AND STRAIGHT LINE · D TOP ARC AND ANGLED LINE · E CIRCLE",
      "extra": "로딩 액션(10-22) = 액션이 어디서 시작되나 · 딜리버리 패스(10-23) = 손이 어떤 경로로 움직이나 — 다음 단원 POWER PACKAGE RELEASE(p.537~)",
      "line": "파워 패키지 딜리버리 패스는 클럽헤드가 아니라 '손이 이동하는 경로'로 다섯 가지예요 — 직선(A), 앵글(B), 탑 아크 뒤 직선(C), 탑 아크 뒤 앵글(D), 그리고 전부 써클(E)이에요. 5개 모두 백 스트로크 이동이 같아도 유효해요."
    },
    {
      "id": "pp-release",
      "num": "⑲",
      "en": "Power Package Release",
      "ko": "파워 패키지 릴리즈 6타입 · 10-24-A~F",
      "ref": "CH 10 · p.537~545",
      "label": "PP Release",
      "summary": "파워 패키지 릴리즈(Power Package Release)는 릴리즈 타입과 릴리즈 포인트의 조합을 기준으로 분류된다(10-24-0 GENERAL). 3개의 릴리즈 포인트(Sweep, Random, Snap)와 2개의 릴리즈 타입(Automatic and Non-Automatic)은 6개의 조합을 만들고, 모든 릴리즈 변형은 Hitting과 Swinging 모두에 유효하며, 모든 릴리즈에는 동일한 어프리치 앵글(Angle of Approach) 요구 사항이 적용된다. 스냅 릴리즈는 릴리즈 모션 중 하나 또는 둘 다일 수 있다. 10-24-A FULL SWEEP RELEASE는 스타트다운에서 Hand Throw 또는 Right Arm Throw 비-자동(Non-Automatic) 트리거 타입으로 릴리즈를 트리거 하고 사용된 모든 어큐물레이터는 천천히 고르게 스트레이트가 되면서 자동되며 클럽헤드는 임팩에서 천천히 고르게 가속된다. 10-24-B NON-AUTOMATIC RANDOM SWEEP은 다운 스트로크에서 미리 선택된 지점에 도달할 때까지 릴리즈(Non-Automatic Trigger)의 의도적인 조작으로 딜레이 된다는 점을 제외하면 \"A\"와 같다. 10-24-C AUTOMATIC RANDOM SWEEP은 비-자동 트리거의 의도적인 근육 조작 대신 자동(Automatic) 트리거 타입 또는 조합이 사용된다는 점에서만 \"B\"와 다르고 일반적으로 에이밍 포인트 조정을 사용한다. 10-24-D NON-AUTOMATIC SNAP RELEASE는 릴리즈의 트리거가 가능한 한 오래 딜레이 되고 손이 여전히 임팩트 위치 및 포지션에 도착할 수 있도록 비-자동 트리거 타입의 의도적인 조정을 실행하는 것이며 충분한 시간이 필요하다 — 강력하고 고의적인 재촉질 모션이다. 10-24-E AUTOMATIC SNAP RELEASE는 마치 릴리즈가 전혀 없는 것처럼 스냅 릴리즈를 통해 래그 프레슈어 포인트를 구동하며 에이밍 포인트 개념을 사용해야만 가능하고 정밀 임팩트 제어도 마찬가지이다. 10-24-F FLIP RELEASE는 피벗이 제어하는 절차(Pivot Controlled Hands)로 바디와 관련하여 손의 느낌을 기준으로 특정 지점에 도달한 때 자동 \"Flip\"(빠르거나 느리게)에 의해 릴리즈(모든 클럽 포함)를 발생시킨다 — 손이 원심력의 리듬을 감지하고 조작해 클럽샤프트를 \"온 플레인\"으로 움직이며 \"Open\" 및 \"Closed\" 스탠스 라인으로 클럽 길이 차이를 보상하고 Right Forearm Takeaway로 시작해야 하는 진정한 \"Hand Controlled Pivot\" 절차로 변경해야 한다.",
      "keys": [
        {
          "n": "10-24-0",
          "t": "GENERAL (일반 원칙)",
          "d": "파워 패키지 릴리즈는 릴리즈 타입과 릴리즈 포인트의 조합을 기준으로 분류된다. 3개의 릴리즈 포인트(Sweep, Random, Snap)와 2개의 릴리즈 타입(Automatic and Non-Automatic)은 6개의 조합을 만든다. 모든 릴리즈 변형은 Hitting과 Swinging 모두에 유효하다. 모든 릴리즈에는 동일한 어프리치 앵글(Angle of Approach) 요구 사항이 적용된다. 스냅 릴리즈는 릴리즈 모션 중 하나 또는 둘 다일 수 있다."
        },
        {
          "n": "10-24-A",
          "t": "FULL SWEEP RELEASE (풀 스위프 릴리즈)",
          "d": "스타트다운에서 Hand Throw 또는 Right Arm Throw 비-자동(Non-Automatic) 트리거 타입으로 릴리즈를 트리거 한다. 사용된 모든 어큐물레이터는 천천히 고르게 스트레이트가 되면서 자동되며, 클럽헤드는 임팩에서 천천히 고르게 가속된다."
        },
        {
          "n": "10-24-B",
          "t": "NON-AUTOMATIC RANDOM SWEEP (비-자동 랜덤 스위프)",
          "d": "다운 스트로크에서 미리 선택된 지점에 도달할 때까지 릴리즈(Non-Automatic Trigger)의 의도적인 조작으로 딜레이 된다는 점을 제외하면 위의 \"A\"와 같다."
        },
        {
          "n": "10-24-C",
          "t": "AUTOMATIC RANDOM SWEEP (자동 랜덤 스위프)",
          "d": "비-자동(Non-Automatic) 트리거의 의도적인 근육 조작 대신 자동(Automatic) 트리거 타입 또는 조합이 사용된다는 점에서만 위의 \"B\"와 다르다. 일반적으로 에이밍 포인트 조정을 사용한다."
        },
        {
          "n": "10-24-D",
          "t": "NON-AUTOMATIC SNAP RELEASE (비-자동 스냅 릴리즈)",
          "d": "릴리즈의 트리거(Triggering)가 가능한 한 오래 딜레이 되고, 손이 여전히 임팩트 위치 및 포지션에 도착할 수 있도록 비-자동(Non-Automatic) 트리거 타입의 의도적인 조정을 실행하는 것이며, 충분한 시간이 필요하다. 강력하고 고의적인 재촉질 모션이다."
        },
        {
          "n": "10-24-E",
          "t": "AUTOMATIC SNAP RELEASE (자동 스냅 릴리즈)",
          "d": "마치 릴리즈가 전혀 없는 것처럼 스냅 릴리즈를 통해 래그 프레슈어 포인트를 구동한다. 이 액션은 에이밍 포인트 개념을 사용해야만 가능하며, 정밀 임팩트 제어도 마찬가지이다. 강력한 자동 채찍질 모션 타입은 이 절차를 이해하는 데 매우 효과적이다"
        },
        {
          "n": "10-24-F",
          "t": "FLIP RELEASE (플립 릴리즈)",
          "d": "이 피벗이 제어하는 절차(Pivot Controlled Hands)는 바디와 관련하여 손의 느낌을 기준으로 특정 지점에 도달한 때 자동 \"Flip\"(빠르거나 느리게)에 의해 릴리즈(모든 클럽 포함)를 발생시킨다. 손이 의식적으로 원심력의 리듬을 감지하고 조작할 수 있어서 클럽샤프트를 \"온 플레인\"으로 움직일 수 있다. 적절한 임팩트는 손이 이러한 액션의 순서를 정한 결과이다 — 즉, 기본적으로 왼팔(모멘텀 전달 또는 오른팔 보조역할 포함 여부와 관계없이)을 강하게 당기는 것을 의미한다. p.545 계속: 이 전차와 동등한 에이밍 포인트는 바디와 관련하여 볼 위치를 변경하는 \"Open\" 및 \"Closed\" 스탠스 라인으로 주어진 릴리즈 타입에 대해 다른 길이의 클럽샤프트를 보상하고, 플레이어의 습관적인 피벗 절차를 통해 연습해야 하지만, 피벗의 오류가 있으면 결과에 부정적인 영향을 미친다. 임시적인 것들 제외하고 모든 필수 구성 요소 위치는 방해될 수 있으며 엄청난 대가가 붙을 수 있다. Flip 릴리즈 절차는 솔더 된 \"테이크어웨이\"를 사용하며, \"Pivot Controlled Hands\"로서의 바디와 관련 (볼 관련이 아님)된 실행 일부이다. 피벗은 어느 정도의 정밀도로 제어를 향상하게 시킬 기하학적인 손과 클럽의 정렬 및 관계를 만들도록 교육될 수 있지만, Right Forearm Takeaway로 시작해야 하는 진정한 \"Hand Controlled Pivot\" 절차로 변경해야 한다."
        }
      ],
      "formula": "3개의 릴리즈 포인트(Sweep·Random·Snap) × 2개의 릴리즈 타입(Automatic·Non-Automatic) = 6 조합 + 10-24-F FLIP RELEASE — A FULL SWEEP · B NON-AUTOMATIC RANDOM SWEEP · C AUTOMATIC RANDOM SWEEP · D NON-AUTOMATIC SNAP RELEASE · E AUTOMATIC SNAP RELEASE · F FLIP RELEASE",
      "extra": "딜리버리 패스(10-23) = 손이 어떤 경로로 움직이나 · 릴리즈(10-24) = 언제·어떻게(자동/비자동 트리거) 손이 릴리즈되나 — CH 10 마지막 단원 (다음은 CH 11 STROKE PATTERNS p.546~551)",
      "line": "파워 패키지 릴리즈는 '릴리즈 포인트(스위프·랜덤·스냅)'와 '릴리즈 타입(자동·비자동)'의 조합 6개예요 — 스위프는 A(풀 스위프), 랜덤은 B(비자동)·C(자동), 스냅은 D(비자동)·E(자동), 조합표 밖에 F FLIP RELEASE(피벗 컨트롤 핸즈)가 있어요."
    },
    {
      "id": "stroke-patterns",
      "num": "⑳",
      "en": "Stroke Patterns",
      "ko": "스트로크 패턴 · 12-1 Hitting / 12-2 Swinging · 12-5-1 Starter",
      "ref": "CH 11 · p.546~551",
      "label": "Stroke Patterns",
      "summary": "스트로크 패턴(Stroke Patterns)은 10장의 24개 구성요소 중 각각 하나의 변형이 포함된, 플레이어가 선택한 \"모션\"이다(12-0 GENERAL). 베이직 스트로크 패턴은 스트로크 타입(어큐뮬레이터 조합)을 제외한 Zone #3(볼 컨트롤)에서만 편차가 발생할 수 있는 선호 패턴 또는 중심 패턴이고, 베이직 스트로크 패턴을 획득하면 한 번에 하나의 변형을 추가 할 수 있으며, 과정을 너무 서두르면 골프의 기본기가 흔들리고 곤란한 슬럼프가 발생할 수 있다. 12-1(Hitting)과 12-2(Swinging)는 풀 피벗 스트로크에 대한 것이며, 이 패턴으로 짧은 스트로크와 퍼팅 패턴을 만들어야 하고 플레이어는 학습할 패턴을 하나씩만 추가해야 한다. 필요에 따라 선호도 순서 또는 조합으로 1. Power Accumulators · 2. Lag Pressure · 3. Release Interval · 4. Pivot · 5. Arm Motion · 6. Release Motions의 6단계를 줄이거나 생략할 수 있지만, 위의 6단계는 단축되어야 하지만 어큐뮬레이터 #3을 변경 해서는 안 된다. 모든 풀 및 짧은 스트로크 정렬과 패스를 동일하게 유지해야 하며, 칩과 퍼트는 변형이 아닌 미니어처에 불과하다. 입문자에게는 12-1 또는 12-2의 구성 요소 2, 3, 6, 10, 11, 18 및 19를 사용하는 베이직 \"숏 코스\" 또는 12-5의 \"베이직 모션 커리큘럼\", 특히 12-5-1 스타터(Starter) 패턴이 권장된다 — 나머지 패턴은 한 번에 하나의 구성 요소씩 나중에 추가할 수 있고, 즉각적인 완벽이 아닌 지속적인 개선이 현신적인 골프임을 기억해야 한다. 숙련자는 12-4의 절차를 수행하거나 현재 절차를 간단히 설명하고 체계적으로 수정할 수 있으며, 제안된 나머지 베이직 패턴과 가장 호환이 잘되는 가까운 카탈로그 변형으로 조정돼야 한다 — 선택한 패턴은 완벽할 필요는 없지만 기하학(스케치 1-L)이 패턴을 G.O.L.F 쪽으로 기울인 것이다. 이 시스템은 법칙을 기반으로 하며 법칙은 의도에 따라 변경되지 않는다 — 구성요소 위치나 포지션보다 모션과 액션의 정렬 및 관계가 더 중요하고, \"구성 요소 위치 및 포지션 느낌\"을 \"구성 요소 정렬 및 관계 느낌\"으로 바꿔야 한다. 첫 단계는 현재 플레이 수준과 관계없이 12-5장에 명시된 절차를 따르는 것이 좋다.",
      "keys": [
        {
          "n": "12-0",
          "t": "GENERAL (일반 원칙)",
          "d": "플레이어의 \"스트로크 패턴\"은 10장의 24개 구성요소 중 각각 하나의 변형이 포함되어 있다. 베이직 스트로크 패턴은 스트로크 타입(어큐뮬레이터 조합)을 제외한 Zone #3(볼 컨트롤)에서만 편차가 발생할 수 있는 선호 패턴 또는 중심 패턴이다. 베이직 스트로크 패턴을 획득하면 한 번에 하나의 변형을 추가 할 수 있다. 베이직 스트로크 패턴 과정을 너무 서두르면 골프의 기본기가 흔들리고 곤란한 슬럼프가 발생할 수 있다."
        },
        {
          "n": "12-1",
          "t": "Hitting (히팅 스트로크 패턴)",
          "d": "스트로크 패턴 12-1(Hitting) 및 12-2(Swinging)는 풀 피벗 스트로크에 대한 것이다. 이 패턴으로 짧은 스트로크와 퍼팅 패턴을 만들어야 하며, 플레이어는 학습할 패턴을 하나씩만 추가해야 한다."
        },
        {
          "n": "12-2",
          "t": "Swinging (스윙 스트로크 패턴)",
          "d": "12-1(Hitting)과 함께 풀 피벗 스트로크 패턴. 필요에 따라 선호도 순서 또는 조합으로 점진식으로 특정 액션을 줄이거나 생략하면 된다 — 1. Power Accumulators 2. Lag Pressure 3. Release Interval 4. Pivot 5. Arm Motion 6. Release Motions. 위의 6단계는 단축되어야 하지만 어큐뮬레이터 #3을 변경 해서는 안 된다. 모든 풀 및 짧은 스트로크 정렬과 패스를 동일하게 유지해야 한다. 칩과 퍼트는 변형이 아닌 미니어처에 불과하다."
        },
        {
          "n": "12-4",
          "t": "숙련자 절차",
          "d": "숙련자는 12-4의 절차를 수행하거나 현재 절차를 간단히 설명하고 체계적으로 수정할 수 있다. 제안된 나머지 베이직 패턴과 가장 호환이 잘되는 가까운 카탈로그 변형으로 조정돼야 한다. 선택한 패턴은 완벽할 필요는 없지만, 기하학(스케치 1-L)이 패턴을 G.O.L.F 쪽으로 기울인 것이다."
        },
        {
          "n": "12-5",
          "t": "베이직 모션 커리큘럼 · 12-5-1 Starter 패턴",
          "d": "골프를 시작하는 사람들을 위해 12-1 또는 12-2의 구성 요소 2, 3, 6, 10, 11, 18 및 19를 사용하는 베이직 \"숏 코스\" 또는 12-5의 \"베이직 모션 커리큘럼\", 특히 12-5-1은 스타터(Starter) 패턴이 권장된다. 나머지 패턴은 나중에 추가할 수 있다 (한 번에 하나의 구성 요소). 스트로크 패턴은 플레이어가 선택한 \"모션\"이다. 모션이 샷을 만든다. 모션이 향상됨에 따라 샷도 향상된다."
        },
        {
          "n": "원칙",
          "t": "정렬 및 관계 느낌 (p.551)",
          "d": "스트로크 패턴을 실행할 때 구성요소 위치나 포지션 보다, 이 시스템의 모션과 액션의 정렬 및 관계가 더 중요하다. 이 시스템은 법칙을 기반으로 하며 법칙은 의도에 따라 변경되지 않는다. 그것을 \"올바르게\" 해야 할 뿐만 아니라 올바른 이유를 위해서라도 해야 한다. 그렇지 않으면 모순이 끝없이 꼬리를 물 것이다. 쓰레기 투입, 쓰레기 배출이다. \"구성 요소 위치 및 포지션 느낌\"을 \"구성 요소 정렬 및 관계 느낌\"으로 바꿔야 한다. 이 시스템의 첫 번째 단계는 현재 플레이 수준과 관계없이 12-5장에 명시된 절차를 따르는 것이 좋다."
        }
      ],
      "formula": "12-0 GENERAL · 12-1 Hitting / 12-2 Swinging(풀 피벗 스트로크) · 12-4 숙련자 절차 · 12-5 베이직 모션 커리큘럼 / 12-5-1 Starter (구성 요소 2, 3, 6, 10, 11, 18, 19 · 베이직 \"숏 코스\")",
      "extra": "소개 단원 — 원문 페이지 배너는 CHAPTER 12 STROKE PATTERNS, 목차상 CH 11(p.546~551) · 코드도 원문대로 12-x — 다음 단원 DRIVE LOADING BASIC PATTERN (HITTING)(p.552~)",
      "line": "스트로크 패턴은 10장 24개 구성요소 중 하나씩의 변형을 고른 '모션'이에요 — 베이직 패턴을 얻은 뒤 한 번에 하나씩만 바꾸고, 칩과 퍼트는 변형이 아니라 같은 스윙의 미니어처예요."
    },
    {
      "id": "drive-loading-hitting",
      "num": "㉑",
      "en": "Drive Loading Basic Pattern (Hitting)",
      "ko": "드라이브 로딩 베이직 패턴 (히팅) · 12-1-0 · #01~#06",
      "ref": "CH 12 · p.552~558",
      "label": "Drive Loading Hitting",
      "summary": "드라이브 로딩 베이직 패턴 (히팅)(12-1-0)은 10-19-A Drive Loading을 기반으로 하며 강한(Stronger) 플레이어에게 가장 유용하다(12-1-0) — “전문가” 단계에 도달할 때까지 다른 변형으로 “Customizing”을 하지 말아야 한다. p.553의 24개 구성요소 카탈로그에서 Comments에 “숏 코스”가 붙은 7개(2 · 3 · 6 · 10 · 11 · 18 · 19)가 입문 세트이고 CH 11의 12-5-1 스타터 패턴과 같은 조합이다. #02 PUNCH — 팔꿈치 위치가 몸의 “아래 및 옆쪽(Down-and-at-the-side)”에서 임팩트(6-E)로 스트레이트 오른손 펀치, 오른 팔뚝은 “패닝(Fanning)” 타입 모션, 히팅의 어큐뮬레이터 조합은 #1·#2·#3이며 물리학은 근육 트러스트(Thrust)다 — 밴딩하는 오른팔이 만드는 머슬 파워 어큐뮬레이터 #1이 가장 주요하고, 프레슈어 포인트 #1 및 #3이 어큐뮬레이터 #1을 만든다. #03 ANGLED HINGE — 히터의 Angled Hinge Action은 오른팔을 곧게 펴는 패드-휠 모션과 같고 Hitting(10-19-A)을 크게 단순화 시킨다. 슬라이스 성향은 클럽페이스를 클로즈하여 보상되어야 하며, 탄도 컨트롤에서 “Laying Back” 액션에 의한 볼 위치가 매우 중요하다. 히터의 프레슈어 포인트 조합은 #1, #3이다. #04 SINGLE — 히터의 왼 손목 액션은 Single이며 백 스트로크에서 왼 손목은 Cocked이 되지만 Turned 되지 않는다. Drive Loading은 “Hitter”의 “액슬 핸들(Axe Handle)” 기술이며, 클럽헤드 허비(Throwaway)는 일반적으로 과도한 가속 때문에 나타나므로 더 짧은 스트로크 및/또는 더 낮은 트러스트를 사용해야 한다. #05 THE RIGHT ARM THROW — 히터의 트리거 타입은 Right Arm Throw(10-20-B)이고, 히터의 조립 시점는 탑(10-21-A)이다. 다음 스트로크에서는 Drive Loading(10-19-A)에 따라 클럽헤드 래그(프레슈어 포인트 #3)가 오른 어깨 위치에서 설정돼야 한다. #06 STRAIGHT LINE — 플레인 시프트(10-7)가 없을 때, 에이밍 포인트(2-J-3) 통과하는 답의 손 위치에서 직접 이어지는 직선인 딜리버리 패스에 손을 유지한다. 손은 Wheel SPOKE 모션으로 클럽샤프트를 감지해야 한다. NON-AUTOMATIC RANDOM SWEEP — 스타트다운에서 Hand Throw 또는 Right Arm Throw(10-20) 비-자동(Non-Automatic) 트리거 타입으로 릴리즈가 시작된다.",
      "keys": [
        {
          "n": "12-1-0",
          "t": "Drive Loading Basic Pattern (Hitting) — 12-1-0",
          "d": "이 패턴은 구성요소의 Drive Loading(10-19-A)을 기반으로 하며 강한(Stronger) 플레이어에게 가장 유용하다. “전문가” 단계에 도달할 때까지 다른 변형으로 “Customizing”을 하지 말아야 한다. p.553 24개 카탈로그 Comments “숏 코스” 7개 = 2 · 3 · 6 · 10 · 11 · 18 · 19."
        },
        {
          "n": "#02",
          "t": "PUNCH — STROKES-TYPES & VARIATIONS 1, 2, 3",
          "d": "팔꿈치가 몸에 닿는지와 관계없이 팔꿈치 위치가 몸의 “아래 및 옆쪽(Down-and-at-the-side)”에서 임팩트(6-E)에서 스트레이트 오른손 펀치가 전달된다. 오른 팔뚝은 “패닝(Fanning)” 타입 모션이 있어야 한다. 기본적으로 히팅의 어큐뮬레이터 조합은 #1, #2, #3이고 Hitting의 물리학은 근육 트러스트(Thrust)이다. 프레슈어 포인트 #1 및 #3은 어큐뮬레이터 #1을 만든다."
        },
        {
          "n": "#03",
          "t": "ANGLED HINGE — PRESSURE POINTS 1, 3",
          "d": "히터의 Angled Hinge Action은 오른팔을 곧게 펴는 패드-휠 모션과 같으며, 우수한 방법이며, Hitting(10-19-A)을 크게 단순화 시킨다. 숄더 턴은 왼 손목 액션 싱글(10-18-C)의 모양을 변경하지만 느낌은 변경하지는 않는다. 슬라이스 성향은 클럽페이스를 클로즈하여 보상되어야 하며, 탄도 컨트롤에서 “Laying Back” 액션에 의한 볼 위치가 매우 중요하다. 히터의 프레슈어 포인트 조합은 #1, #3이다."
        },
        {
          "n": "#04",
          "t": "SINGLE — DRIVE LOADING",
          "d": "히터의 왼 손목 액션은 Single이며, 백 스트로크에서 왼 손목은 Cocked이 되지만 Turned 되지 않는다. Drive Loading은 “Hitter”의 “액슬 핸들(Axe Handle)”기술이다. 모든 짧은 샷은 짧고 강한 스트로크가 될 수 있으며, 하나의 어큐뮬레이터만 사용하여 불필요한 모션을 모두 제거할 수 있다. 항상 임팩트로 뒤지진(lagging) 클럽헤드를 밀어(PUSH)붙이는 것이다. 클럽헤드 허비(Throwaway)는 일반적으로 과도한 가속 때문에 나타난다. 더 짧은 스트로크 및/또는 더 낮은 트러스트를 사용해야 한다."
        },
        {
          "n": "#05",
          "t": "THE RIGHT ARM THROW — TOP",
          "d": "히터의 트리거 타입은 Right Arm Throw(10-20-B)이며, 오른팔(6-B-1)은 초기 또는 꾸준 릴리즈에서 지렛대(6-A)를 임팩트로 밀어 넣기만 하면 된다. 히터의 조립 시점는 탑(10-21-A)이다. 다음 스트로크에서는 Drive Loading(10-19-A)에 따라 클럽헤드 래그(프레슈어 포인트 #3)가 오른 어깨 위치에서 설정돼야 한다."
        },
        {
          "n": "#06",
          "t": "STRAIGHT LINE — NON-AUTOMATIC RANDOM SWEEP",
          "d": "플레인 시프트(10-7)가 없을 때, 에이밍 포인트(2-J-3) 통과하는 답의 손 위치에서 직접 이어지는 직선인 딜리버리 패스에 손을 유지한다. 테이크어웨이에서 탑 그리고 다시 돌아오는(BACK AGAIN) 손은 선택한 딜리버리 패스의 직선 연장을 추적하는 Wheel SPOKE 모션으로 클럽샤프트를 감지해야 한다. 스타트다운에서 Hand Throw 또는 Right Arm Throw(10-20) 비-자동(Non-Automatic) 트리거 타입으로 릴리즈가 시작된다."
        }
      ],
      "formula": "12-1-0 · #01~#06 — Drive Loading(10-19-A) 기반 · 숏 코스 = 구성 요소 2, 3, 6, 10, 11, 18, 19 · 어큐뮬레이터 #1·#2·#3(PA#1 주인공) · PP#1·#3 · Right Arm Throw(10-20-B) · Top(10-21-A) · Non-Automatic Random Sweep(10-24-B)",
      "extra": "구성요소 스트로크 패턴(12-1-0) — CH 11 12-5-1 스타터의 '숏 코스' 7개를 히팅 세부까지 채운 패턴 — 다음 단원 DRAG LOADING BASIC PATTERN (SWINGING)(p.559~)",
      "line": "드라이브 로딩 베이직 패턴(히팅)은 10-19-A Drive Loading 위에 24개 구성요소 중 '숏 코스' 7개를 고른 히터 기본형이에요 — 백 스트로크에서 저항하고, 느린 스타트다운부터 오른팔 트러스트로 뒤처지는 클럽헤드를 밀어(PUSH) 붙여요."
    },
    {
      "id": "drag-loading-swinging",
      "num": "㉒",
      "en": "Drag Loading Basic Pattern (Swinging)",
      "ko": "드래그 로딩 베이직 패턴 (스윙잉) · 12-2-0 · #01~#06",
      "ref": "CH 12 · p.559~565",
      "label": "Drag Loading Swinging",
      "summary": "드래그 로딩 베이직 패턴 (스윙잉)(12-2-0)은 10-19-C Drag Loading을 기반으로 하며 더 유연한(Flexible) 플레이어에게 더 유용하다(12-2-0) — “전문가” 단계에 도달할 때까지 다른 변형으로 “Customizing”을 하지 말아야 하고, 그런 다음 3-B를 따라야 한다. p.560의 24개 구성요소 카탈로그에서 Comments에 “숏 코스”가 붙은 7개(2 · 3 · 6 · 10 · 11 · 18 · 19)가 입문 세트이며, 히팅(12-1-0)과 같은 번호지만 변형이 다르다(3 Punch B · 10 Dual Horizontal D · 11 Triple (2/3/4) C-4 · 18 Standard A · 19 Drag C). #02 PITCH(or Slap) — 팔꿈치 위치가 몸의 “아래 및 몸 앞쪽(Down-and-in-the-front)”에서 오른 팔꿈치 언더핸드 푸시가 강력한 손목 슬랩핑(slapping) 모션으로 에이밍 포인트로 전달된다. 스윙잉의 어큐뮬레이터 조합은 #2·#3·#4이고 물리학은 원심력 — PA#2는 원심력, PA#3은 오른 팔목 패닝 모션, PA#1은 절대적으로 수동적, PA#4는 왼팔과 왼 어깨 앵글이 만드는 피벗(Body) 파워다. #03 DUAL HORIZONTAL — Horizontally Mounted Hinge는 왼 손목을 지면에 머티컬로 유지해 임팩트와 팔로우-스루 동안 클럽페이스가 회전(Closing)하게 한다. 스윙어의 프레슈어 포인트 조합은 #2·#3·#4. #04 STANDARD — 스윙의 왼 손목은 Standard(10-18-A)로 백 스트로크에서 Turned and Cocked(FCT), 릴리즈에서 Rolled and Uncooked가 되어야 하고 이 움직임이 Horizontal Hinging을 만든다. Drag Loading은 “Swinger”의 당기는(PULL) 로프 핸들 기법이며, 클럽헤드 허비(Throwaway) 방지의 경우에는 원심력의 당김(Pull)과 지연된(Lagging) 클럽헤드의 드래그(Drag)를 관찰해야 한다. #05 WRIST THROW — 트리거 타입은 Wrist Throw(10-20-E), 조립 지점은 엔드(10-21-C)이고, Shoulder Turn Throw(10-20-C)와 조합하며 Snap Release 10-24-D/E/F와 함께 쓴다. #06 TOP ARC AND STRAIGHT LINE — 탑→엔드→탑 아크의 “재추적(retracing)”이 10-19-C의 종(Longitudinal) 방향 가속에 이상적이고, wheel RIM 모션을 의식해야 한다. AUTOMATIC SNAP RELEASE — 스냅 릴리즈(6-N-0)를 통해 래그 프레슈어 포인트를 구동하며, 에이밍 포인트 개념(6-E-2)을 사용해야만 가능하고 정밀 임팩드 제어도 마찬가지다.",
      "keys": [
        {
          "n": "12-2-0",
          "t": "Drive Loading Basic Pattern (Swinging) — 12-2-0",
          "d": "이 패턴은 구성 요소의 Drag Loading(10-19-C)을 기반으로 하며, 더 유연한(Flexible) 플레이어에게 더 유용하다. “전문가” 단계에 도달할 때까지 다른 변형으로 “Customizing”을 하지 말아야 한다. 그런 다음 3-B를 따라야 한다. p.560 24개 카탈로그 Comments “숏 코스” 7개 = 2 · 3 · 6 · 10 · 11 · 18 · 19."
        },
        {
          "n": "#02",
          "t": "PITCH(or Slap) — STROKES-TYPES & VARIATIONS 2, 3, 4",
          "d": "팔꿈치 위치가 몸의 “아래 및 몸 앞쪽(Down-and-in-the-front)”에서 오른 팔꿈치 언더핸드 푸시가 강력한 손목 슬랩핑(slapping) 모션으로 에이밍 포인트로 전달된다. 스윙잉의 조합은 #2, #3, #4이며, Swinging의 물리학은 원심력이다. 어큐뮬레이터 #2는 원심력에 의해, #3은 원심력에 의한 오른 팔목 패닝 모션에 의해 만들어진다. 어큐뮬레이터 #1은 어큐뮬레이터 #2, #3에 의해 작동될 수 있으나 그 움직임은 절대적으로 수동적이다. 어큐뮬레이터 #4는 왼팔과 왼 어깨가 이루는 앵글에 의해 만들어지는 피벗(Body) 파워다."
        },
        {
          "n": "#03",
          "t": "DUAL HORIZONTAL — PRESSURE POINTS 2, 3, 4",
          "d": "Angle Mounted Hinge는 경사면에서 클럽샤프트를 유지하는 반면, Horizontally Mounted Hinge는 왼 손목을 지면에 머티컬로 유지하여 임팩트 및 팔로우-스루 동안 클럽페이스가 회전(Closing)하게 한다. 원심력을 사용하는 스윙어의 경우에는 프레슈어 포인트 #1이 어큐뮬레이터 #3을 작동시키기 위해 Swinging(10-19-C)을 위한 첫 번째 지렛대(6-A-2)를 작동하기 위한 어큐뮬레이터 #4를 직접 구동(7-11)한다. 프레슈어 포인트 #2이 수능적으로 클럽헤드 래그(6-C-2-A)에 의해 두번째 지렛대(6-B-2)를 작동시켜 Swinger의 로프 핸들의 적용을 적용하게 한다(2-K, 2-M-3)."
        },
        {
          "n": "#04",
          "t": "STANDARD — DRAG LOADING",
          "d": "스윙의 왼 손목 액션은 Standard는 백 스트로크에서 손목은 Turned and Cocked(FCT) 되므로 릴리즈에서 손목은 Rolled and Uncooked이 되어야 한다. 이런 움직임은 자연스럽게 Horizontal Hinging을 만들게 된다. 이 절차를 사용하는 경우에만 손을 힌지 액션 위치로 “스위블” 할 수 있다(4-D-0, 스터디). Drag loading은 “Swinger”의 당기는(PULL) 로프 핸들 기법이다. 빠른 스타트다운부터 릴리즈까지 클럽 샤프트를 종(Lengthwise) 방향으로 가속하기 위한 노력하며, 화살통에서 화살을 빼는 것처럼 클럽을 아래로 움직이면서 시작해야 하며, 릴리즈 스위치가 끝날 때까지 이 모션이 유지돼야 한다. 클럽헤드 허비(Throwaway) 방지의 경우에는 원심력의 당김(Pull)과 지연된(Lagging) 클럽헤드의 드래그(Drag)를 관찰해야 한다."
        },
        {
          "n": "#05",
          "t": "WRIST THROW — END",
          "d": "스윙어의 트리거 타입은 Wrist Throw(10-20-E)이며, 2-G 및 4-D-0에 따라 오른손은 시원성원 딜리즈를 생성할 때까지 플레인에 Palm-up으로 남아있으면서 딜리버리 패스 라인의 끝에 도달하기 전에 임의의 지점에서 손목의 Roll을 시작하여 빈들 수 있다. 이 타입은 Shoulder Turn Throw(10-20-C)와 조합하여 만들 수 있으며, 릴리스 타입 Non-automatic Snap Realease(10-24-D), Automatic Snap Realease(10-24-E), Flip Realease(10-24-F)와 같이 사용될 수 있다. 스윙어의 조립 지점는 엔드(10-21-C)이다. 래그 로딩과 왼 손목 액션에 따라 어셈블리 포인트는 탑을 너머 엔드까지 진행된다."
        },
        {
          "n": "#06",
          "t": "TOP ARC AND STRAIGHT LINE — AUTOMATIC SNAP RELEASE",
          "d": "손이 탑 위치를 넘어 엔드에서 다시 탑 위치로 돌아올 때 아크를 따라 위아래로 이동한다. 이 “재추적(retracing)”는 10-19-C의 종(Longitudinal)방향 가속에 이상적이다. 테이크어웨이(8-4)에서 탑(8-6)까지 손이 플랫한 지이고 스쿠프 원형 “궤도(Orbit)”패스를 감지하고(5-0) 다시 돌아온다(BACK AGAIN). 플레이어는 손, 클럽샤프트 및 클럽헤드가 볼을 향해 계속해서 회전하는 wheel RIM모션을 의식해야 한다. 마지 릴리즈가 전혀 없는 것처럼 스냅 릴리즈(6-N-0)를 통해 래그 프레슈어 포인트를 구동한다. 이 액션은 에이밍 포인트 개념(6-E-2)을 사용해야만 가능하며, 정밀 임팩드 제어도 마찬가지이다."
        }
      ],
      "formula": "12-2-0 · #01~#06 — Drag Loading(10-19-C) 기반 · 숏 코스 = 구성 요소 2, 3, 6, 10, 11, 18, 19 · 어큐뮬레이터 #2·#3·#4(원심력 · PA#4 Body) · PP#2·#3·#4 · Wrist Throw(10-20-E) · End(10-21-C) · Auto Snap(10-24-E)",
      "extra": "구성요소 스트로크 패턴(12-2-0) — CH 11 12-5-1 스타터의 '숏 코스' 7개를 스윙잉 세부까지 채운 패턴 — 다음 단원 CH 12 MECHANICAL CHECKLIST FOR ALL STROKES(p.566~)",
      "line": "드래그 로딩 베이직 패턴(스윙잉)은 10-19-C Drag Loading 위에 24개 구성요소 중 '숏 코스' 7개를 고른 스윙어 기본형이에요 — 당기는(PULL) 로프 핸들로, 화살통에서 화살 빼듯 클럽샤프트를 종 방향으로 가속해요."
    },
    {
      "id": "mechanical-checklist",
      "num": "㉓",
      "en": "Mechanical Checklist for All Strokes",
      "ko": "메커니컬 체크리스트 (모든 스트로크) · 12-3-0 · #01~#02",
      "ref": "CH 12 · p.566~568",
      "label": "Mechanical Checklist",
      "summary": "메커니컬 체크리스트 (모든 스트로크)(12-3-0)는 스트로크를 개선하고 12개 섹션을 3개 스테이션의 토탈 모션으로 줄이기 위한 섹션별(8장) 체크리스트다(6-P-0). 3개 스테이션은 A. 어드레스(8-3) · B. 탑(8-6) · C. 피니쉬(8-12)이고, 스타트업(3-F-5) 전에 최대한 준비하고, 탑(6-F)을 통해 최대한 정밀하게 준비하고, 피니쉬(2-N)를 위해 적절한 임팩트 위치를 만들어 최대한 부드럽고 완전하게 준비해야 한다(6-M-0, 참조). “모든 단계가 개선되면 토탈 모션이 개선된다.” · “교육받은 손이 피벗을 제어해야 한다(9-1).” #02(원문에 코드·제목 없음)는 각 섹션에 대해 나열된 각 항목의 위치와 액션 순서를 지정해야 하고, 그런 다음 5-0에 따라 위의 A, B, C(어드레스, 탑, 피니쉬)를 STAR SYSTEM TRIAD(Preface)에 의해 숙달해야 한다고 말한다. p.568에는 12개 섹션 목록이 있다 — Section 1 Preliminary Address(1~2) · Section 2 Impact Fix(3~8) · Section 3 Adjusted Address(9~13) · Section 4/5 Backstroke(14~17) · Section 6 The Top(18~24) · Section 7 Start Down(25~28) · Section 8 Downstroke(30~34) · Section 9/10/11 Impact(35~40) · Section 12 Finish(41~45) — 44개 번호(1~45, 29번 없음)다.",
      "keys": [
        {
          "n": "12-3-0",
          "t": "MECHANICAL CHECKLIST FOR ALL STROKES",
          "d": "스트로크를 개선하고 12개 섹션을 3개 스테이션의 토탈 모션으로 줄이기 위한 섹션별(8장) 체크리스트이다(6-P-0). 모든 단계가 개선되면 토탈 모션이 개선된다. 교육받은 손이 피벗을 제어해야 한다(9-1)."
        },
        {
          "n": "3개 스테이션",
          "t": "A. 어드레스(8-3) · B. 탑(8-6) · C. 피니쉬(8-12)",
          "d": "3개 스테이션-A. 어드레스(8-3); B. 탑(8-6); C. 피니쉬(8-12)이다. 스타트업(3-F-5) 전에 최대한 준비하고, 탑(6-F)을 통해 최대한 정밀하게 준비하고, 피니쉬(2-N)를 위해 적절한 임팩트 위치를 만들어 최대한 부드럽고 완전하게 준비해야 한다(6-M-0, 참조)."
        },
        {
          "n": "#02",
          "t": "CHECKLIST — 위치와 액션 순서 지정 (원문에 코드·제목 없음)",
          "d": "각 섹션에 대해 나열된 각 항목의 위치와 액션 순서를 지정해야 한다. 그런 다음 5-0에 따라 위의 A, B, C(어드레스, 탑, 피니쉬)를 STAR SYSTEM TRIAD(Preface)에 의해 숙달해야 한다."
        },
        {
          "n": "12개 섹션",
          "t": "Section 1~12 · 44개 항목 (1~45, 29번 없음)",
          "d": "Section 1 Preliminary Address(1~2) · Section 2 Impact Fix(3~8) · Section 3 Adjusted Address(9~13) · Section 4/5 Backstroke(14~17) · Section 6 The Top(18~24) · Section 7 Start Down(25~28) · Section 8 Downstroke(30~34) · Section 9/10/11 Impact(35~40) · Section 12 Finish(41~45). 원문 번호 그대로 29번 없음(28→30), 25번 Extensor Action Rhythm은 대시 없음."
        },
        {
          "n": "9-1",
          "t": "교육받은 손이 피벗을 제어한다",
          "d": "교육받은 손이 피벗을 제어해야 한다(9-1). 모든 단계가 개선되면 토탈 모션이 개선된다."
        }
      ],
      "formula": "12-3-0 · #01~#02 — 12개 섹션 → 3개 스테이션(어드레스 8-3 · 탑 8-6 · 피니쉬 8-12) · 섹션별(8장) 체크리스트(6-P-0) · 6-M-0 · 9-1",
      "extra": "체크리스트 — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · 다음 단원 CH 12 BASIC REQUIREMENTS(p.569~)",
      "line": "메커니컬 체크리스트는 12개 섹션을 어드레스·탑·피니쉬 3개 스테이션의 토탈 모션으로 줄이는 8장 체크리스트예요 — 각 섹션 항목의 위치와 액션 순서를 지정하고, 5-0에 따라 세 스테이션을 STAR SYSTEM TRIAD(Preface)로 숙달해요."
    },
    {
      "id": "basic-requirements",
      "num": "㉔",
      "en": "Basic Requirements — Basic Motion Curriculum",
      "ko": "베이직 모션 커리큘럼 · 12-5-0 · 12-5.1~12-5-3",
      "ref": "CH 12 · p.569~574",
      "label": "Basic Requirements",
      "summary": "베이직 리콰이어먼츠(Basic Requirements · 12-5-0)는 12-5 BASIC MOTION CURRICULUM의 기본 요건이다 — 가능한 양방향으로 지속해서 Up-and-Back(백 스트록), Down-and-Out(다운 스트로크) 그리고 Up-and-In(팔로우-스로우)으로 천천히 부드러운 모션을 사용하고, 스트로크 중 임팩트에 대한 조정은 절대로 하지 말아야 한다(“Hacking at the Ball” → “Hackers”). 3개 스테이지에 나열된 항목을 순서대로 붙이고, 어드레스 루틴(3-F-5)을 개발하고, 볼 없이 먼저 → 볼을 놓고 실행하며, 3-B·5-0·12-3(트라이어드 포함)을 지키고, Strong Single Action(10-2-B) 그립을 전 과정에 쓴다. 세 단계는 Stage One 12-5.1 BASIC MOTION(p.572 · 약 2피트(60cm) · 피벗·숄더 턴·어큐뮬레이터 #3 제로화 · 22개) · Stage Two 12-5-2 ACQUIRED MOTION(p.573 · 오른 팔꿈치가 지면과 수평을 넘지 않는 모션 · 14개) · Stage Three 12-5-3 TOTAL MOTION(p.574 · 최대 파워 전 완벽한 실행 · 17개) — 구성요소 53개(*표 = 축약 버전 항목).",
      "keys": [
        {
          "n": "12-5-0",
          "t": "BASIC REQUIREMENTS (12-5 BASIC MOTION CURRICULUM — Non-Technicall-Simplified)",
          "d": "가능한 양방향으로 지속해서 Up-and-Back(백 스트록), Down-and-Out(다운 스트로크) 그리고 Up-and-In(팔로우-스로우)으로 천천히 부드러운 모션을 사용한다. 스트로크 중 임팩트에 대한 조정을 절대로 하지 말아야 한다. “무능한 사람(Hackers)” 이며 “무능한 결과(Hacking at the Ball)”만 만들 것이다."
        },
        {
          "n": "Stage One",
          "t": "12-5.1 BASIC MOTION — SHORT IRON · 22개",
          "d": "양방향으로 약 2피트(60cm). 피벗, 숄더 턴 및 어큐뮬레이터 #3을 제로화 한다. 이 단계는 주로 베이직 바디 포지션과 베이직 파워 패키지 구성 요소 정렬 및 팔 모션, 파워 어큐뮬레이터와 관련된다. Putter로 1단계를 반복하고 8-11에 따라, 팔로우-스로우 조정 절차를 주기한다."
        },
        {
          "n": "Stage Two",
          "t": "12-5-2 ACQUIRED MOTION — SHORT IRON · 14개",
          "d": "오른 팔꿈치가 지면과 수평 위치를 초과하지 않는 모션: 최소 피벗으로 설정하고 어큐뮬레이터 #3과 필요한 숄더 턴을 추가한다. 이 단계는 파워 패키지의 핸드 액션 파워 어큐뮬레이터와 바디 모션과 정렬에 관한 것이다."
        },
        {
          "n": "Stage Three",
          "t": "12-5-3 TOTAL MOTION — MIDDLE IRON · 17개",
          "d": "이 단계는 제한 없는 모션을 향해 천천히 움직이면서 롱 아이언과 우드를 사용해도 최대 파워로 해서는 안 된다. 이 단계는 풀 파워 이전에 완벽한 실행을 위한 단계이다. 롱 아이언과 우드를 사용하여 3단계를 반복한다."
        },
        {
          "n": "Hacking",
          "t": "Hacking at the Ball → Hackers (임팩트 때문에 조정 금지)",
          "d": "스트로크 중 임팩트에 대한 조정을 절대로 하지 말아야 한다. “무능한 사람(Hackers)” 이며 “무능한 결과(Hacking at the Ball)”만 만들 것이다."
        },
        {
          "n": "10-2-B",
          "t": "Strong Single Action · 트라이어드(The Triad) · 3-B·5-0·12-3",
          "d": "Strong Single Action(10-2-B) 그립은 전 과정 필수가 된다. Single 또는 Short 시리즈 항목을 먼저 볼 없이, 그다음에 볼을 놓고 실행하고, 트라이어드(The Triad)를 포함한 3-B, 5-0 및 12-3을 준수한다. 12-1(Hitting) 또는 12-2(Swinging) 하나만 적용한다."
        }
      ],
      "formula": "12-5-0 → 12-5.1 BASIC MOTION(22) → 12-5-2 ACQUIRED MOTION(14) → 12-5-3 TOTAL MOTION(17) = 53개(*표 = 축약 버전) · Stage One 피벗·숄더 턴·어큐뮬레이터 #3 제로화 · 양방향 약 2피트(60cm) · 12-1 또는 12-2 하나만 · 10-2-B 필수",
      "extra": "Basic Requirements — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · 다음 단원 CH 14 THE COMPUTER(p.575~)",
      "line": "베이직 모션 커리큘럼은 단계를 하나씩 붙여 나가는 커리큘럼이에요 — 1단계는 퍼터로 약 2피트(60cm), 피벗·숄더 턴·어큐뮬레이터 #3을 제로로 두고 팔만; 2단계는 오른 팔꿈치가 지면과 수평을 넘지 않게; 3단계는 최대 파워 전 완벽한 실행이에요. 임팩트 때문에 중간에 조정하지 말고, 볼 없이 먼저 → 볼을 놓고, 3-B·5-0·12-3(트라이어드)을 지켜요."
    },
    {
      "id": "the-computer",
      "num": "㉕",
      "en": "The Computer — 14-0 Programming Routines 5",
      "ko": "컴퓨터 · 14-0 · 프로그래밍 루틴 5개",
      "ref": "CH 14 · p.575~584",
      "label": "The Computer",
      "summary": "컴퓨터(The Computer · 14-0)는 TGM 7판의 마지막 장이다 — 컴퓨터는 사람의 머리(뇌)와 비슷한 내장형 분석기이고, 컴퓨터 자체와 인큐베이터(저장장치) 두 가지 장치로 구성되어 있다. 인큐베이터는 불완전하고 미개발된 개념을 저장·처리하고, 상황에 대한 반복적인 검토로 누락된 요소가 채워지는 잠재의식 과정이다 — 인큐베이터를 시두르지 말고 규칙적으로 마음속으로 되짚어 본다. “컴퓨터”는 단지 “할”뿐이며 “No”버튼은 없다. 프로그래밍 루틴은 5개(#06~#08) — ① 모든 패턴(1-L-20)의 동일한 기하학 = 기본 프로그램(p.581) ② 조건별 방향 제어(볼 위치 정렬) ③ 거리 제어 데이터(레그 프레슈어·잔다나 바람 조건 등) ④ 기초 기하학은 그대로 + 변형 “느낌”의 차이(Adjusted Address→팔로우-스로우 유지 · 의식 질차 3-B) ⑤ 정신적 자세(“All Systems Go”까지 클럽을 움직이지 않기 · “비트 누르기” = 볼 액션→핸드 액션 전환)(p.582~583). 볼도 컴퓨터다 — 4만분의 1초 임팩트 동안 충돌의 수신·분석·응답이며, “정확한 입력이 정확한 출력”이다. 서둘러야 하는 시간은 샷과 샷 사이이다.",
      "keys": [
        {
          "n": "14-0",
          "t": "THE COMPUTER — 컴퓨터(머리) + 인큐베이터(저장장치)",
          "d": "컴퓨터는 사람의 머리(뇌)와 비슷하다. 컴퓨터(머리)는 모든 사람이 가지고 있는 내장형 분석기이다. 실제로 컴퓨터는 컴퓨터 자체와 인큐베이터의 두 가지 장치로 구성되어 있다. 후자에는, 불완전하고 미개발된 개념을 저장하고 처리하여 적어도 부분적인 프로그래밍을 할 수 있다."
        },
        {
          "n": "인큐베이터",
          "t": "저장장치 · 잠재의식 과정 — 시두르지 말 것",
          "d": "상황에 대한 반복적인 검토를 통해 누락된 요소가 제공된다 — 의식적인 생각을 힘들게 만드는 신비한 잠재의식 과정이다. 인큐베이터를 시두르려고 하지 말아야 한다. 모든 준비가 완료되면 컴퓨터가 알아서 처리한다. 단지 규칙적으로 마음속으로 되짚어 보는 것을 잊지 말아야 한다. “컴퓨터”는 단지 “할”뿐이며, “No”버튼은 없다."
        },
        {
          "n": "#06",
          "t": "첫 번째 프로그래밍 루틴 — 기본 프로그램(1-L-20)",
          "d": "모든 패턴(1-L-20)에 대한 동일한 기하학은 컴퓨터의 기본 프로그램이다. 모든 후속 프로그래밍은 기본 사항과 동일해야 한다. Hitting 또는 Swinging의 물리와 및 특수 역학(Mechanics)은 개인적인 베이직 토탈 모션(12-1, 2 및 3)을 지시한다. 따라서 컴퓨터의 기본 프로그래밍 루틴은 기본 절차의 느낌을 유지해야 한다."
        },
        {
          "n": "#07",
          "t": "두 번째 · 세 번째 · 네 번째 프로그래밍 루틴",
          "d": "두 번째 = 바람, 언덕, 흙, 슬라이스 등 주어진 조건에서 방향을 제어하기 위해, 볼에 대한 머신(사람)의 “위치”들(실제 볼 위치) 정렬. 세 번째 = 클럽 선택을 위한 거리 제어 데이터(레그 프레슈어, 잔다나 바람 조건 등). 네 번째 = 기초 기하학을 변경하지 않으면서 선택한 변형에 대한 “느낌”의 정확한 차이 — 조정된 어드레스(Adjusted Address)에서 팔로우-스로우까지 유지, 블랙아웃(Blackout)을 없애는 의식 질차(3-B), 손, 손, 손(5-0, 6-G)."
        },
        {
          "n": "#08",
          "t": "다섯 번째 프로그래밍 루틴 — “All Systems Go”",
          "d": "정신적 자세이다. 프로그램을 제외한 모든 것을 생각에서 지워버리는 절차의 비 감정적 실행 버튼이다. “비트 누르기”는 볼 액션에서 핸드 액션으로의 완전한 전환을 의미한다. 볼 위에 서 있는 자신을 “All Systems Go”로 완전히 인식할 때까지 클럽을 움직이지 말아야 한다. 스트로크 중에 “You Program”에서 “Ball Program”으로 다시 이동하는 것은 매우 위험하다."
        },
        {
          "n": "#09",
          "t": "“정확한 입력이 정확한 출력” · Flipping",
          "d": "임팩트는 볼에 대한 컴퓨터의 프로그래밍이다. 잘나의 임팩트에서 프로그래밍을 조작하려는 잘못된 생각은 골프 테크닉에서 클럽헤드의 무모한 조정(Flipping)을 만든다. 볼도 컴퓨터 — 4만분의 1초 임팩트 동안 전달되는 충돌의 수신, 분석 및 응답이다. “정확한 입력이 정확한 출력”이다. “부정확한 입력은 부정확한 출력이다.” 서둘러야 하는 시간은 샷과 샷 사이이다."
        }
      ],
      "formula": "컴퓨터(머리) + 인큐베이터(저장장치) → 프로그래밍 루틴 5개(#06~#08) → #09 “정확한 입력이 정확한 출력” · 서둘러야 하는 시간은 샷과 샷 사이",
      "extra": "The Computer — p.582 슬라이스 조건(두 번째 프로그래밍 루틴)→슬라이스 · p.584 Flipping→뒤땅·스쿠핑 연결 · CH 14 마지막 단원(p.585 뒷표지)",
      "line": "컴퓨터는 머리예요 — 정보를 정확하게 넣고, 저장장치는 억지로 흔들지 말고 규칙적으로 되짚어 보세요. 프로그램은 한번 넣으면 믿고 중간에 손대지 말고요 — ‘안 해’ 대신 ‘이렇게 해’로 말하고, 임팩트에서 조작하지 말고 정확하게 입력하면 볼이 정확하게 출력해요."
    },
    {
      "id": "basic-grips",
      "num": "㉖",
      "en": "Basic Grips — 10-1 Grip Types 5",
      "ko": "베이직 그립 · 10-1 · 그립 5타입",
      "ref": "CH 10 · p.383~386",
      "label": "Basic Grips",
      "summary": "CH 10 BASIC GRIPS(10-1 Grip Types 5) — CH 10 앞부분의 첫 단원이다. p.383 디바이더(Third Pressure Point ③ 사진 + 캡션)가 “오른 집게손가락이 클럽헤드 래그 프레슈어에 민감하게 유지하면서, 클럽샤프트를 감싸고 있는 모든 손가락으로 클럽을 잡아야 한다”고 말한다. 10-1-0 GENERAL: 베이직 그립은 오버랩 없는 것을 포함하는 핸드 오버랩의 양에 따라 분류된다. 타입은 5개 — 10-1-A OVERLAPPING(오른손 마지막 손가락이 왼손 첫 번째 손가락과 겹칠 수 있음 · 겹침↑ → 오른손 지렛대 영향↓) · 10-1-B BASEBALL(손 사이 거리↑ → 임팩트에서 오른손의 클럽헤드 로딩 지지력↑·클럽헤드 가속↓ · 강하고 신중한 스트로크(낮은 스피드 및 높은 트러스트)의 실행에 매우 효과적) · 10-1-C REVERSE OVERLAP(왼손 첫 번째 손가락이 오른손 마지막 손가락 위로 · 오버랩↑ → 왼손 제어↓) · 10-1-D INTERLOCKING(오른손 마지막 손가락과 왼손 첫 번째 손가락이 연동 — “interlock”을 방해 없이는 조정이나 변형을 사용할 수 없음) · 10-1-E CROSS HAND(손 위치는 정해져 있다 — 오른손이 왼손 위 · 주요 특징은 오른팔 엑션이 플랫한 왼 손목을 압도할 수 없다는 것 · 단점은 부당한 비용 · 변형 B, C, D를 포함하여 일반 오버랩을 적용하는 모든 것에 이 그립에 적용된다).",
      "keys": [
        {
          "n": "10-1-0",
          "t": "GENERAL — 오버랩 양(없음 포함)으로 분류 · 오른 집게손가락 = 클럽헤드 래그 프레슈어",
          "d": "베이직 그립은 오버랩 없는 것을 포함하는 핸드 오버랩의 양에 따라 분류된다. 오른 집게손가락이 클럽헤드 래그 프레슈어에 민감하게 유지하면서, 클럽샤프트를 감싸고 있는 모든 손가락으로 클럽을 잡아야 한다."
        },
        {
          "n": "10-1-A",
          "t": "OVERLAPPING — 오버랩↑ → 오른손 지렛대 영향↓",
          "d": "오른손 마지막 손가락이 왼손의 첫 번째 손가락과 겹칠 수 있으며, 겹치는 양을 늘어나면 오른손의 지렛대 영향이 더욱 줄어든다."
        },
        {
          "n": "10-1-B",
          "t": "BASEBALL — 손 사이 거리↑ → 로딩 지지력↑·클럽헤드 가속↓ · 강하고 신중한 스트로크에 효과적",
          "d": "손 사이의 거리가 늘어나면 임팩트에서 오른손의 클럽헤드 로딩 지지력이 좋아지지만, 클럽헤드 가속은 약화된다. 강하고 신중한 스트로크(낮은 스피드 및 높은 트러스트)의 실행에는 매우 효과적이다."
        },
        {
          "n": "10-1-C",
          "t": "REVERSE OVERLAP — 왼손 첫 번째 손가락이 오른손 마지막 손가락 위로 · 오버랩↑ → 왼손 제어↓",
          "d": "왼손의 첫 번째 손가락이 오른손의 마지막 손가락 위로 겹칠 수 있다. 오버랩의 양이 늘어나면 왼손의 제어가 더욱 감소한다."
        },
        {
          "n": "10-1-D",
          "t": "INTERLOCKING — 손가락 연동 · “interlock”을 방해 없이는 조정·변형 불가",
          "d": "오른손의 마지막 손가락과 왼손의 첫 번째 손가락이 연동되며, \"interlock\"을 방해 없이는 조정이나 변형을 사용할 수 없다."
        },
        {
          "n": "10-1-E",
          "t": "CROSS HAND — 오른손이 왼손 위 · 오른팔 엑션이 플랫한 왼 손목을 압도 못 함",
          "d": "크로스 핸드 그립은 완전히 다른 전차가 있어야 하며, 그 단점은 부당한 비용이 발생한다. 손 위치는 정해져 있다(오른손이 왼손 위). 주요 특징은 오른팔 엑션이 플랫한 왼 손목을 압도할 수 없다는 것이다. 변형 B, C, D를 포함하여 일반 오버랩을 적용하는 모든 것에 이 그립에 적용된다."
        }
      ],
      "formula": "10-1-0 GENERAL(오버랩 양으로 분류) → 10-1-A OVERLAPPING · 10-1-B BASEBALL · 10-1-C REVERSE OVERLAP · 10-1-D INTERLOCKING · 10-1-E CROSS HAND — 오른 집게손가락 = 클럽헤드 래그 프레슈어에 민감하게 · 모든 손가락으로 감싸 잡기",
      "extra": "Basic Grips — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · CH 10 앞부분 첫 단원(p.383~386) · 다음 단원 CH 10 GRIP TYPES(p.387~)",
      "line": "그립 이름은 오버랩(겹침)이 얼마나 있느냐로 달라져요 — 오른 집게손가락으로 클럽헤드 무게(래그 프레슈어)를 느끼면서 나머지 손가락으로 감싸 잡으세요. 오버랩을 많이 겹치면 오른손 지렛대가 줄고, 손을 벌리면(베이스볼) 로딩 지지력은 좋아지지만 가속은 약해져요 — 짧고 신중한 샷에 좋아요."
    },
    {
      "id": "grip-types",
      "num": "㉗",
      "en": "Grip Types — 10-2 Grip Types 7",
      "ko": "그립 타입 · 10-2 · 그립 타입 7",
      "ref": "CH 10 · p.387~395",
      "label": "Grip Types",
      "summary": "CH 10 GRIP TYPES(10-2 Grip Types) — CH 10 앞부분 2번째 단원이다. p.387 CHAPTER 10 GRIP TYPES 디바이더: 그립 타입은 임팩트 픽스에서 ① 손이 직각 또는 평행인지(서로 Each other / 지면 The Ground) ② #3 프레슈어 포인트 위치 ③ 특정 원 손목 액션의 범위(수평 Horizontal 4-A · 수직 Perpendicular 4-B)로 분류된다. 10-2-0 GENERAL(p.388): 두 개의 개별 손목을 포함하는 두 개의 개별 액션은 싱글·더블·트리플·쿼드러플 4가지 조합을 만들고, 오른손 그립과 왼손 그립의 유일한 차이점은 클럽샤프트가 왼손의 힐 아래(Under-the-Heel)와 오른손 컵(In-the-Cup)(6-B-3-B) 사이 어딘가에 있다는 것이다. #02(p.389): 코드 = 첫째 왼 손목 · 둘째 오른 손목 · 셋째 #3 프레슈어 포인트 위치(예 V/V/A — Vertical/Vertical/Aft) · #3가 플레인에 있으면 Strong, 아니면 Weak(Pull 마이너 베이직 스트로크) · Weak 3 + Strong 3. #03(p.390): 왼손 엄지는 항상 #3과 같은 라인에 배치하고 오른손바닥의 컵으로 덮는다 · 스트롱 그립 = 플레인에 #1·#3 트러스트 · 그립 조정을 망설이지 말 것. 타입 6개 — 10-2-A WEAK SINGLE ACTION(V/V/T: 양손목 버티컬 · 왼 엄지와 #3는 클럽샤프트 탑 · Wristcock only) · 10-2-B STRONG SINGLE ACTION(V/V/A: #3와 왼 엄지는 온 플레인 클럽샤프트 뒤쪽(Aft) · Wristcock only) · 10-2-C WEAK DOUBLE ACTION(V/R/T: 왼 V · 오른 R(Rolled) → 오른 손목 벤드=왼 손목 콕킹 라인 · 손목 모션 지원) · 10-2-D STRONG DOUBLE ACTION(T/V/A: 오른 V · 왼 T(Turned) → 왼 콕=오른 벤드 라인 · Cut Shot 전차와 매우 호환 · 오른손바닥 패들 휠(paddle-wheel) · 별도 롤링 없음(10-10-C)) · 10-2-E WEAK DOUBLE ACTION UNDERHAND(V/T/U: 왼 V · 오른 T “아치(Arches)” · #3는 클럽샤프트 아래 — 짧은 샷에서 클럽헤드가 플레인 아래로 처지는 것에 저항) · 10-2-F STRONG SINGLE ACTION UNDERHAND(T/T/U: 양손목 Turned, 플레인으로 Cock · 턴 또는 롤이 없다는 점에서만 2-D와 다름 · Wristcock only). p.395 사진 라벨에 10-2-G Triple Action이 있으나 본문 불릿·코드는 없다. p.396부터 CHAPTER 10 STROKES 디바이더(다음 단원).",
      "keys": [
        {
          "n": "10-2-0",
          "t": "GENERAL — 임팩트 픽스에서 3기준 분류 · 왼손은 힐 아래(Under-the-Heel) ↔ 오른손은 컵(In-the-Cup)",
          "d": "그립 타입은 임팩트 픽스에서 ① 손이 직각 또는 평행인지(서로 Each other / 지면 The Ground) ② #3 프레슈어 포인트 위치 ③ 특정 원 손목 액션의 범위(수평 4-A·수직 4-B)로 분류된다. 두 개의 개별 손목을 포함하는 두 개의 개별 액션은 싱글, 더블, 트리플 및 쿼드러플의 4가지 가능한 조합의 액션을 만들 수 있다. 일반적으로 오른손 그립과 왼손 그립의 유일한 차이점은 클럽샤프트가 왼손의 힐 아래(Under-the-Heel)와 오른손 컵(In-the-Cup)(6-B-3-B) 사이 어딘가에 있다는 것이다."
        },
        {
          "n": "10-2-A",
          "t": "WEAK SINGLE ACTION — V/V/T · 양손목 버티컬 · #3 = 클럽샤프트 탑 · Wristcock only",
          "d": "두 손목은 모두 버티컬이고 왼 엄지와 #3 프레슈어 포인트는 본질적으로 오른 손목 버티컬을 얽지 않고 가능한 한 \"클럽샤프트 탑(Top-of-the-Clubshaft)\"에 위치해야 한다. Wristcock only - Single Action."
        },
        {
          "n": "10-2-B",
          "t": "STRONG SINGLE ACTION — V/V/A · #3 = 클럽샤프트 뒤쪽(Aft) · Wristcock only",
          "d": "#3 프레슈어 포인트와 왼 엄지는 임팩트 지점을 위해 온 플레인 위치에서 클럽샤프트의 뒤쪽(Aft)에 있어야 한다. Wristcock only - Single Action."
        },
        {
          "n": "10-2-C",
          "t": "WEAK DOUBLE ACTION — V/R/T · 왼 V · 오른 R(Rolled) · 오른 벤드=왼 콕 라인",
          "d": "왼 손목은 버티컬이고 오른 손목은 클럽 샤프트의 탑으로 롤(Rolled)되어 오른 손목 벤드(Bend)가 왼 손목 콕킹(Cocking) 모션과 같은 라인에 있게 된다. 이 그립 타입은 최대 손목 각 느낌을 충족시키고 핸드 모션(Hand Motion)(4-D-0)보다 손목 모션(Wrist Motion)을 더 강력하게 지원한다. Left Wrist Cock, Right Wrist Bend - Double Action"
        },
        {
          "n": "10-2-D",
          "t": "STRONG DOUBLE ACTION — T/V/A · 왼 T(Turned) · 오른 V · Cut Shot 호환 · 패들 휠 · 별도 롤링 없음(10-10-C)",
          "d": "오른 손목은 버티컬(Vertical)이고 왼 손목이 클럽샤프트의 탑으로 턴(Turned)하여 왼 손목 콕킹모션이 오른 손목 벤드(Bend)와 같은 라인에 있게 된다. #3 프레슈어 포인트와 왼 엄지는 오른 손목 벤드(bend)와 같은 라인에 있다. Double Action - 10-2-C와 유사함. Cut Shot 전차와 매우 호환된다. 임팩트 픽스의 왼 손목 벤드는 스트로크 내내 유지돼야 한다. 이 그립 타입은 최대 손목 콕킹 액션과 가속 및 임팩트 로드에 대해 강력한 지원을 제공한다. 오른손바닥은 플레인에서 회전하는 패들 휠(paddle-wheel)과 똑같이 임팩트 방향으로 움직여야 한다. 임팩트 후까지 별도의 롤링(Rolling) 모션은 없다 (10-10-C 참조)."
        },
        {
          "n": "10-2-E",
          "t": "WEAK DOUBLE ACTION UNDERHAND — V/T/U · 왼 V · 오른 T “아치(Arches)” · #3 = 클럽샤프트 아래",
          "d": "왼 손목은 버티컬(Vertical)이고 왼 손목 콕 모션으로 인해 오른 손목은 플레인에 대해 턴(Turned)이며, \"아치(Arches)\"(또는 \"로테이트(Rotates)\")이다. #3 프레슈어 포인트는 클럽샤프트 아래에 있으며, 짧은 샷을 하는 동안 클럽헤드가 플레인 아래로 처지는 것에 저항한다. Left Wrist \"Cocks,\" Right Wrist \"Arches\" - Double Action."
        },
        {
          "n": "10-2-F",
          "t": "STRONG SINGLE ACTION UNDERHAND — T/T/U · 양손목 Turned · 2-D와 턴·롤 없다는 점만 다름",
          "d": "이 그립은 두 손목 모두 턴(Turned)이 되며, 플레인으로 콕(Cock)이 되면서 이동한다. 턴 또는 롤(Turn or Roll)이 없다는 점에서만 위의 2-D와 다르다. Wristcock only - Single Action."
        },
        {
          "n": "10-2-G",
          "t": "TRIPLE ACTION — 사진 라벨만 (p.395 #08 오른쪽 사진) · 본문 불릿·코드 없음",
          "d": "원문 p.395 #08 오른쪽 사진 라벨 \"10-2-G. Triple Action\"만 있고 본문 불릿·코드는 없다. p.396은 CHAPTER 10 STROKES 디바이더(다음 단원)."
        }
      ],
      "formula": "10-2-0 GENERAL → 코드 = 첫째 왼 손목 · 둘째 오른 손목 · 셋째 #3 프레슈어 포인트 위치 (예 V/V/A = Vertical/Vertical/Aft) → 10-2-A V/V/T · 10-2-B V/V/A · 10-2-C V/R/T · 10-2-D T/V/A · 10-2-E V/T/U · 10-2-F T/T/U (10-2-G Triple Action = 사진 라벨만)",
      "extra": "Grip Types — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · CH 10 앞부분 2번째 단원(p.387~395) · 10-2-G는 사진 라벨만 · 다음 단원 CH 10 STROKES(p.396~)",
      "line": "그립 타입은 임팩트에서 손목 세 개(왼·오른·#3 위치)로 이름이 정해져요 — 양손목을 세우고 #3를 클럽샤프트 탑에 두면 위크 싱글, 뒤쪽에 두면 스트롱 싱글; 오른손목을 롤하면 더블, 왼손목을 턴하면 스트롱 더블(컷샷에 잘 맞아요), #3를 클럽샤프트 아래에 두면 언더핸드예요 — 짧은 샷에서 클럽헤드가 플레인 아래로 처지는 걸 막아 줘요."
    },
    {
      "id": "strokes",
      "num": "㉘",
      "en": "Strokes — 10-3 Strokes 11",
      "ko": "스트로크 · 10-3 · 스트로크 11",
      "ref": "CH 10 · p.396~404",
      "label": "Strokes",
      "summary": "CH 10 STROKES(10-3 Strokes) — CH 10 앞부분 3번째 단원이다. p.396 CHAPTER 10 STROKES 디바이더: 메이저 베이직 스트로크는 스트로크 중에 팔꿈치 위치에 따라 분류되며, 모든 스트로크는 PUNCH, PITCH, PUSH 중 하나를 사용해야 한다. 마이너 베이직 스트로크는 일반적으로 풀 스트로크보다 작으며, 팔 모션에 의해 분류된다. 10-3-0 GENERAL(p.397): 메이저 베이직 스트로크는 팔꿈치 위치로 분류, 모든 스트로크는 세 가지 중 하나. 메이저 3타입 — 10-3-A PUNCH(p.398: 몸의 “아래 및 옆쪽(down-and-at-the-side)” · 임팩트(6-E)에서 스트레이트 오른손 펀치 · 오른 팔목은 “페닝(Fanning)” 타입 모션(10-3-C 직선형 푸시 모션 아님) · 오른 팔꿈치 트리거 딜레이는 힙 슬라이드 또는 힙 턴으로만 증가) · 10-3-B PITCH(or Slap)(p.399: 몸의 “아래 및 몸 앞쪽(down-and-in-the-front)” · 오른 팔목 언더핸드 피치가 강력한 손목 슬랩핑(slapping) 모션으로 에이밍 포인트로 전달 · PUNCH와의 유일한 차이 = 오른 팔꿈치가 많은 양의 힙 이동에 의해 손을 더 뒤에서 릴리즈로 유도 → 스냅 릴리즈(10-24) 시 트리거 딜레이(10-20) 증가) · 10-3-C PUSH(p.400: “위쪽 및 바깥쪽(Up-and-Out)” 팔꿈치 위치 — 팔꿈치와 볼(또는 플레인 라인)사이에 항상 손 유지 · 오른팔이 무거운 푸쉬(pushing) 액션으로 트리거 · 최대 파워 미만의 히팅 스트로크 · 힙 모션 및 쉬제와는 상당히 독립적 · “온 라인”→Vertical Hinging · “Cross Line”→Angled Hinging). 마이너 7타입 — 10-3-D PULL(p.401: 로프 핸들 절차 · DRAG LOADING(10-19-C)으로 항상 “스윙” · PITCH와 함께 풀 파워) · 10-3-E PUTT(p.401: 완전히 움직이지 않는 바디 — 특히 오른 어깨) · 10-3-F PECK(p.402: Angled·Vertical Hinging→STRONG DOUBLE ACTION(10-2-D) / Horizontal Hinging→STRONG SINGLE ACTION(10-2-B) · “손목 액션 전용(Wrist-Action-Only)” 타입) · 10-3-G PICK(p.402: 플레인에서 두 팔꿈치가 모두 구부러진 “곡괭이(pick-axe)” 모션 · 자유로운 팔 전용 스트로크) · 10-3-H PAW(p.403: 두 팔이 “Frozen” · 파워 패키지 “Zeroed Out” → 흔들리는(Rocking) “Body Only” 스트로크 · 숄더 모션 = Angled 또는 Vertical 힌지 액션) · 10-3-J PAUSE(p.403: 볼을 향한 왼손의 Pecking 모션 · 멈춰 있는 왼 손목 반전점을 향해 오른손이 강하게 구동 → 멈춘 왼손이 클럽헤드 임팩트 아크의 센터 · 팔로우-스로우가 거의 없음 · 바운스를 이용하는 벙커샷) · 10-3-K BAT(p.404: 오른팔에 의해 클럽을 가속 · 항상 엑슬(Axe) 핸들 절차 · 항상 “Hit” — 최대 파워 · 임팩트 픽스에서 벤트·레벨 오른 손목 “고정(Freeze)”(4장) · 왼 손목이 콕킹 될 때까지만 오른 팔꿈치를 밴닝 · 오른 팔꿈치 퍼짐 = 모든 릴리즈 타입 · 클럽이 각져(Angled) 오른 팔뚝의 견고한 연장 · 동시(Simultaneous) 릴리즈 모션). 원문에 10-3-I는 없음(10-3-H 다음 10-3-J). p.405부터 CHAPTER 10 ACCUMULATOR COMBINATIONS 디바이더(다음 단원).",
      "keys": [
        {
          "n": "10-3-0",
          "t": "GENERAL — 메이저는 팔꿈치 위치로 분류 · 모든 스트로크는 세 가지 중 하나 · 마이너는 팔 모션으로 분류",
          "d": "메이저 베이직 스트로크는 스트로크 중에 팔꿈치 위치에 따라 분류되며, 모든 스트로크는 세 가지 중 하나를 사용해야 한다. 마이너 베이직 스트로크는 일반적으로 풀스트로크보다 작으며, 팔 모션에 의해 분류된다. (p.396 디바이더: 모든 스트로크는 PUNCH, PITCH, PUSH 중 하나를 사용해야 한다.)"
        },
        {
          "n": "10-3-A",
          "t": "PUNCH — 몸의 아래 및 옆쪽(down-and-at-the-side) · 임팩트(6-E) 스트레이트 오른손 펀치 · 오른 팔목은 페닝(Fanning)",
          "d": "팔꿈치가 몸에 닿는지와 관계없이 팔꿈치 위치가 몸의 \"아래 및 옆쪽(down-and-at-the-side)\"에서 임팩트(6-E)에서 스트레이트 오른손 펀치가 전달된다. 오른 팔목은 \"직선형\" 푸시 스트로크 타입 모션(10-3-C)이 아니라 \"페닝(Fanning)\" 타입 모션이 있어야 한다. 오른 팔꿈치의 트리거 딜레이는 힙 슬라이드 또는 힙 턴을 통해서만 증가할 수 있다."
        },
        {
          "n": "10-3-B",
          "t": "PITCH(or Slap) — 몸의 아래 및 몸 앞쪽(down-and-in-the-front) · 오른 팔목 언더핸드 피치 · 강력한 손목 슬랩핑 · PUNCH보다 트리거 딜레이 증가",
          "d": "팔꿈치 위치가 몸의 \"아래 및 몸 앞쪽(down-and-in-the-front)\" 위치에서 오른 팔목 언더핸드 피치가 강력한 손목 슬랩핑(slapping) 모션에 의해 에이밍 포인트로 전달된다. PUNCH와 유일한 차이점은 오른 팔꿈치가 많은 양의 힙 이동에 의해 손을 훨씬 더 만리 뒤에서 릴리즈로 유도하기 때문에 스냅 릴리즈(10-24)의 경우 트리거 딜레이(10-20)가 증가한다는 것이다."
        },
        {
          "n": "10-3-C",
          "t": "PUSH — 위쪽 및 바깥쪽(Up-and-Out) · 무거운 푸쉬 · 최대 파워 미만의 히팅 · 온 라인→Vertical Hinging / Cross Line→Angled Hinging",
          "d": "팔꿈치와 볼(또는 플레인 라인)사이에 항상 손을 유지하는 \"위쪽 및 바깥쪽(Up-and-Out)\" 팔꿈치 위치에서 임팩트로 오른팔이 무거운 푸쉬(pushing) 액션으로 트리거 한다. 푸쉬를 사용할 때 적용된 파워가 크기와 상관없이 거리의 차이는 비교적 작다. 푸쉬는 본질적으로 최대 파워 미만의 히팅 스트로크이며, 힙 모션 및 쉬제와는 상당히 독립적이다. \"온 라인\"으로 이동하면 자동으로 Vertical Hinging 클럽페이스를 만든다. 이동된 \"Cross Line\"은 자동 Angled Hinging 클럽페이스를 만든다."
        },
        {
          "n": "10-3-D",
          "t": "PULL — 로프 핸들 절차 · DRAG LOADING(10-19-C)으로 항상 “스윙” · PITCH와 함께 풀 파워",
          "d": "\"Pull\"은 클럽이 팔에 의해 가속되지만, 항상 로프 핸들 절차와 같이 사용함을 나타낸다. DRAG LOADING(10-19-C)에 의해 항상 \"스윙\"한다. 메이저 베이직 스트로크(PITCH)와 함께 사용하면 풀 파워를 만들 수 있다."
        },
        {
          "n": "10-3-E",
          "t": "PUTT — 완전히 움직이지 않는 바디(특히, 오른 어깨)",
          "d": "완전히 움직이지 않는 바디(특히, 오른 어깨)를 명시한다."
        },
        {
          "n": "10-3-F",
          "t": "PECK — Angled·Vertical→10-2-D / Horizontal→10-2-B · “손목 액션 전용(Wrist-Action-Only)” 타입",
          "d": "Peck은 Angled 또는 Vertical Hinging의 경우 그립 타입 STRONG DOUBLE ACTION(10-2-D)을 사용하고 Horizontal Hinging의 경우 STRONG SINGLE ACTION(10-2-B)를 사용하는 \"손목 액션 전용(Wrist-Action-Only)\" 타입의 스트로크를 말한다."
        },
        {
          "n": "10-3-G",
          "t": "PICK — 플레인에서 두 팔꿈치 구부린 “곡괭이(pick-axe)” 모션 · 자유로운 팔 전용 스트로크",
          "d": "플레인에서 두 팔꿈치가 모두 구부러진 상태가 유지되는 \"곡괭이(pick-axe)\" 모션이다. 자유로운 팔 전용 스트로크를 제공한다."
        },
        {
          "n": "10-3-H",
          "t": "PAW — 두 팔 “Frozen” · 파워 패키지 “Zeroed Out” · 흔들리는(Rocking) “Body Only” · 숄더=Angled·Vertical 힌지",
          "d": "똑바로 또는 구부러진 두 팔이 \"Frozen\"된 상태로 만든 스트로크를 말한다. 파워 패키지는 흔들리는(Rocking) \"Body Only\" 스트로크를 만들기 위해 \"Zeroed Out\" 된다. 숄더 모션은 Angled 또는 Vertical 힌지 액션을 만든다."
        },
        {
          "n": "10-3-J",
          "t": "PAUSE — 볼을 향한 왼손 Pecking 모션 · 멈춘 왼손이 임팩트 아크의 센터 · 팔로우-스로우 거의 없음 · 바운스 벙커샷",
          "d": "볼을 향한 왼손의 Pecking 모션을 나타내며, 멈춰 있는 왼 손목 반전점을 향해 오른손이 강하게 구동하여 멈춘 왼손이 클럽헤드 임팩트 아크의 센터가 되어 팔로우-스로우가 거의 없는 상태를 만한다. 바운스를 이용하는 벙커샷에서 사용된다."
        },
        {
          "n": "10-3-K",
          "t": "BAT — 오른팔이 클럽 가속 · 엑슬(Axe) 핸들 · 항상 “Hit” · 오른 손목 “고정(Freeze)”(4장) · 동시(Simultaneous) 릴리즈",
          "d": "\"Bat\"은 오른팔에 의해 클럽을 가속하면서 항상 엑슬(Axe) 핸들 절차가 있음을 말한다-히닝. 항상 \"Hit\"이며, 메이저 베이직 스트로크와 함께 사용하면 최대 파워를 만들 수 있다. 이 절차의 \"베이직\" 실행을 위해 임팩트 픽스 위치에서 벤트 및 레벨 상태에 있는 오른 손목을 \"고정(Freeze)\" 해야 한다(4장). 그런 다음 체크레인 액션에 의해 왼 손목이 콕킹 될 때까지만 오른 팔꿈치를 밴닝한다. 릴리즈 액션을 위한 오른 팔꿈치 퍼짐은 모든 릴리즈 타입을 조성할 수 있다. 매우 간단한 방법이다. 클럽이 각져(Angled) 있어 오른 팔뚝의 견고한 연장이며 플레인에 유지하는 것이 왼팔 버전과 비슷하지만, 훨씬 더 명확하다. \"Bat\"은 동시(Simultaneous)의 릴리즈 모션을 해야 한다."
        }
      ],
      "formula": "10-3-0 GENERAL → 메이저 3 = 10-3-A PUNCH(아래·옆쪽 down-and-at-the-side) · 10-3-B PITCH(or Slap)(아래·몸 앞쪽 down-and-in-the-front) · 10-3-C PUSH(위쪽·바깥쪽 Up-and-Out) → 마이너 7 = 10-3-D PULL · 10-3-E PUTT · 10-3-F PECK · 10-3-G PICK · 10-3-H PAW · 10-3-J PAUSE · 10-3-K BAT (10-3-I 없음)",
      "extra": "Strokes — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · CH 10 앞부분 3번째 단원(p.396~404) · 10-3-I 없음(H 다음 J) · 다음 단원 CH 10 ACCUMULATOR COMBINATIONS(p.405~)",
      "line": "스트로크는 팔꿈치 위치로 이름이 정해져요 — 몸 옆·아래에 두고 오른손목을 부채처럼 펴면 펀치(PUNCH), 몸 앞·아래에 두고 손목으로 톡 치면 피치/슬랩(PITCH), 바깥·위로 벌려 팔꿈치와 볼 사이에 손을 두고 밀면 푸시(PUSH)예요 — 그 밖에 끌어당기는 풀, 몸을 얼리고 몸만 흔드는 포, 왼손을 멈춘 포즈, 오른팔로 가속해 최대로 치는 배트가 있어요."
    },
    {
      "id": "accumulator-combinations",
      "num": "㉙",
      "en": "Accumulator Combinations — 10-4 Stroke Types & Variations",
      "ko": "어큐뮬레이터 조합 · 10-4 · 15개 조합",
      "ref": "CH 10 · p.405~410",
      "label": "Accumulator Combinations",
      "summary": "CH 10 ACCUMULATOR COMBINATIONS(10-4 Stroke Types and Variations) — CH 10 앞부분 4번째 단원이다. p.405 CHAPTER 10 ACCUMULATOR COMBINATIONS 디바이더(사진 5컷 + 불릿 2): “스트로크 타입은 사용되는 어큐뮬레이터의 수에 따라 분류되며 싱글, 더블, 트리플 또는 4 배럴 스트로크라고 한다.” / “변형은 각 타입 내에서 가능한 조합에 따라 분류되어 15개의 조합(변형)을 만든다.” p.406 #01 10-4-0 GENERAL(같은 두 문장) + 사진 4장 라벨 10-4-A-1. Power Accumulator #1. · 10-4-A-2. Power Accumulator #2. · 10-4-A-3. Power Accumulator #3. · 10-4-A-4. Power Accumulator #4. 10-4-A SINGLE BARREL(p.407 #02): 모든 어큐뮬레이터를 고정하고 어느 하나만 사용하더라도 제한적인 파워의 스트로크가 만들어진다. 비교적 섬세하고 쉽게 컨트롤 할 수 있어 12-1 또는 12-2 베이직 패턴으로 그린 주변에서 사용하기에 이상적이다. 조합 4개 — 1. 1st Accumulator Only (right elbow) · 2. 2nd Accumulator Only (left wrist) · 3. 3rd Accumulator Only (left hand) · 4. 4th Accumulator Only (left arm). 10-4-B DOUBLE BARREL(p.408 #03, 파란 배너 ACCUMULATOR COMBINATIONS): 더블 배럴 조합은 2개의 어큐뮬레이터를 사용하여 다양한 포스(힘)를 생성하지만, 이론적으로는 모두 사용하는 것보다 적은 포스를 만든다. 더블 배럴 이상 파워 패키지를 사용하지 않고도 매우 만족스러운 게임을 할 수 있다. 변형 3, 4 및 6은 적용이 매우 제한적이다. 조합 6개 — 1st & 2nd · 1st & 3rd · 1st & 4th · 2nd & 3rd · 2nd & 4th · 3rd & 4th Accumulators. 10-4-C TRIPLE BARREL(p.409 #04): 파워 패키지에서 3개의 어큐뮬레이터를 컨트롤하여 사용하려면 기술 향상이 필요하지만 파워와 다양성 면에서 효율성이 매우 높다. 조합 4개 — 1st, 2nd & 3rd · 1st, 2nd & 4th · 1st, 3rd & 4th · 2nd, 3rd & 4th Accumulators. 10-4-D FOUR BARREL(p.410 #05): 고성능 4개의 어큐뮬레이터 조합은 플레이어가 숙달하는 동안 많은 문제를 일으킬 수 있다. 그러나 그것은 경쟁 게임에서 최고의 이로움을 만들 수 있다. 잘 제어된 더블 또는 트리플 배럴 조합은 완전히 숙달되지 않은 4 배럴 조합보다 부족하지 않다. 원문에 번호 목록은 없고 4개 모두 쓰는 조합 하나(남는 15번째 조합). 15조합 = 싱글 4 + 더블 6 + 트리플 4 + 4 배럴 1. p.411부터 CHAPTER 10 PLANE LINE 디바이더(다음 단원).",
      "keys": [
        {
          "n": "10-4-0",
          "t": "GENERAL — 스트로크 타입(어큐뮬레이터 수) · 변형은 가능한 조합 15개",
          "d": "스트로크 타입은 사용되는 어큐뮬레이터의 수에 따라 분류되며 싱글, 더블, 트리플 또는 4 배럴 스트로크라고 한다. 변형은 각 타입 내에서 가능한 조합에 따라 분류되어 15개의 조합(변형)을 만든다."
        },
        {
          "n": "10-4-A",
          "t": "SINGLE BARREL — 어느 하나만 사용 · 제한적인 파워 · 섬세하고 컨트롤 쉬움 · 12-1/12-2 베이직 패턴의 그린 주변에 이상적",
          "d": "모든 어큐뮬레이터를 고정하고 어느 하나만 사용하더라도 제한적인 파워의 스트로크가 만들어진다. 비교적 섬세하고 쉽게 컨트롤 할 수 있어 12-1 또는 12-2 베이직 패턴으로 그린 주변에서 사용하기에 이상적이다."
        },
        {
          "n": "10-4-A 조합 4",
          "t": "1st Accumulator Only (right elbow) · 2nd Only (left wrist) · 3rd Only (left hand) · 4th Only (left arm)",
          "d": "1. 1st Accumulator Only (right elbow) · 2. 2nd Accumulator Only (left wrist) · 3. 3rd Accumulator Only (left hand) · 4. 4th Accumulator Only (left arm) — 사진 라벨 10-4-A-1. Power Accumulator #1. ~ 10-4-A-4. Power Accumulator #4.(p.406)"
        },
        {
          "n": "10-4-B",
          "t": "DOUBLE BARREL — 2개의 어큐뮬레이터 · 다양한 포스(힘) · 이론적으로 모두 쓰는 것보다 적은 포스 · 더블 이상 없이도 매우 만족스러운 게임",
          "d": "더블 배럴 조합은 2개의 어큐뮬레이터를 사용하여 다양한 포스(힘)를 생성하지만, 이론적으로는 모두 사용하는 것보다 적은 포스를 만든다. 더블 배럴 이상 파워 패키지를 사용하지 않고도 매우 만족스러운 게임을 할 수 있다. 변형 3, 4 및 6은 적용이 매우 제한적이다."
        },
        {
          "n": "10-4-B 조합 6",
          "t": "1st & 2nd · 1st & 3rd · 1st & 4th · 2nd & 3rd · 2nd & 4th · 3rd & 4th — 변형 3·4·6은 적용이 매우 제한적",
          "d": "1. 1st & 2nd Accumulators · 2. 1st & 3rd Accumulators · 3. 1st & 4th Accumulators · 4. 2nd & 3rd Accumulators · 5. 2nd & 4th Accumulators · 6. 3rd & 4th Accumulators — 원문 “변형 3, 4 및 6은 적용이 매우 제한적이다.”"
        },
        {
          "n": "10-4-C",
          "t": "TRIPLE BARREL — 3개의 어큐뮬레이터 · 기술 향상 필요 · 파워와 다양성 면에서 효율성이 매우 높다",
          "d": "파워 패키지에서 3개의 어큐뮬레이터를 컨트롤하여 사용하려면 기술 향상이 필요하지만 파워와 다양성 면에서 효율성이 매우 높다. 조합 4개: 1. 1st, 2nd & 3rd Accumulators · 2. 1st, 2nd & 4th Accumulators · 3. 1st, 3rd & 4th Accumulators · 4. 2nd, 3rd & 4th Accumulators."
        },
        {
          "n": "10-4-D",
          "t": "FOUR BARREL — 4개의 어큐뮬레이터 · 숙달 중 많은 문제 · 경쟁 게임에서 최고의 이로움 · 잘 제어된 더블·트리플이 부족하지 않다",
          "d": "고성능 4개의 어큐뮬레이터 조합은 플레이어가 숙달하는 동안 많은 문제를 일으킬 수 있다. 그러나 그것은 경쟁 게임에서 최고의 이로움을 만들 수 있다. 잘 제어된 더블 또는 트리플 배럴 조합은 완전히 숙달되지 않은 4 배럴 조합보다 부족하지 않다. 원문에 번호 목록은 따로 없다(4개 모두 = 남는 15번째 조합)."
        }
      ],
      "formula": "10-4-0 GENERAL → 10-4-A SINGLE BARREL(1개·4조합) → 10-4-B DOUBLE BARREL(2개·6조합) → 10-4-C TRIPLE BARREL(3개·4조합) → 10-4-D FOUR BARREL(4개·1조합) = 15개 조합",
      "extra": "Accumulator Combinations — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · CH 10 앞부분 4번째 단원(p.405~410) · 10-4-D는 번호 목록 없음 · 다음 단원 CH 10 PLANE LINE(p.411~)",
      "line": "스트로크는 어큐뮬레이터를 몇 개 조합해서 쓰느냐로 나뉘어요 — 하나만 쓰면 싱글(오른 팔꿈치·왼 손목·왼 손·왼 팔 중 하나), 둘이면 더블, 셋이면 트리플, 넷이면 4 배럴; 다 합치면 15가지 조합이에요. 싱글은 섬세해서 그린 주변에 좋고, 더블만으로도 충분히 좋은 게임이 되고, 트리플은 어렵지만 효율이 아주 좋아요 — 어설픈 4 배럴보다 잘 다룬 더블·트리플이 낫습니다."
    },
    {
      "id": "plane-line",
      "num": "㉚",
      "en": "Plane Line — 10-5 The Guide Line (5 Combinations)",
      "ko": "플레인 라인 · 10-5 · 5개 조합",
      "ref": "CH 10 · p.411~415",
      "label": "Plane Line",
      "summary": "CH 10 PLANE LINE(10-5 The Plane Line — The Guide Line) — CH 10 앞부분 5번째 단원이다. p.411 CHAPTER 10 PLANE LINE 디바이더(스윙 사진 1컷 + 불릿 4): “플레인 라인 분류는 두 개의 용어로 설명된 위치 조합을 기반으로 한다.” / “각 조합의 첫 번째 용어는 플레인 라인을 나타내며 두 번째 용어는 스탠스 라인(발만 해당)을 나타내며 2개의 라인과 타겟 라인의 관계를 나타낸다.” / “하나를 변경하면 세 가지 및 일반적인 플레인 앵글도 모두 변경되지만, 반드시 페이스 앵글 정렬이 변경되는 건 아니다.” / “스트로크에서 샤프트가 \"지면에 평행\"이 될 때 \"라인에 클럽 샤프트를 배치\"(선택된 플레인 라인)를 시켜 모두 동기화할 수 있다.” p.412 #01 THE PLANE LINE – THE GUIDE LINE / 10-5-0 GENERAL: “이러한 분류는 두 개의 용어로 설명된 위치 조합을 기반으로 한다.” “각 조합의 첫 번째 용어는 플레인 라인을 나타내며, 두 번째 용어는 스탠스 라인(발만 해당)을 나타내며 2개의 라인과 타겟 라인의 관계를 나타낸다.” “세 개의 플레인 라인이 제시되지만 각각에 대한 세 개의 스탠스 라인은 각 위치 그룹의 기본 변동이기 때문에 스퀘어 플레인 라인과만 논의된다.” “타겟 라인(CCW)에 평행한 \"라인\"이 왼쪽으로 약간이라도 회전하면 \"오픈\" 위치고, 오른쪽으로 회전(CW)되면 \"클로즈\" 위치이다.” p.413 #02(코드·번호 헤딩 없음): “플레인 라인, 어프러치 앵글(Angle of Approach) 및 볼 위치 간의 관계는 일정하다.” + 디바이더 불릿 3·4 반복 + “추가 정보는 베이지 클럽페이스 액션의 경우 2-G, 베이직 클럽샤프트 액션의 경우 2-F, 베이지 클럽헤드 액션의 경우 2-N을 참조해야 한다.” p.414 #03(사진 라벨 10-5-A. Square-Square. · 10-5-B. Square-Open. · 10-5-C. Square-Closed.): 10-5-A SQUARE-SQUARE — 이 \"기본\"조합은 플레인 라인과 스탠스 라인을 서로 평행하게 그리고 타겟 라인과도 평행하게 설정한다(The Classic \"Square Stance\") · 10-5-B SQUARE-OPEN — 이 조합은 위의 10-5-A와 다른 점은, 스탠스 라인이 플레인 라인, 타겟 라인 모두에 오픈되어 있는 것이다(The Classic \"Open Stance\") · 10-5-C SQUARE-CLOSED — 이 조합은 스탠스 라인이 플레인 라인, 타겟 라인 모누에 클로즈 된다는 점에서만 위의 10-5-A와 다르다(The Classic \"Closed Stance\"). p.415 #04(사진 라벨 10-5-D. Open-Open. · 10-5-E. Closed-Closed.): 10-5-D OPEN-OPEN — 위의 \"Square-Square\" 플레인 라인 그룹에서와 같이 그룹을 완성하기 위해 세 가지 가능한 스탠스 라인 변형과 함께 타겟 라인에 대한 플레인 라인 \"오픈\"을 기반으로 하는 조합 그룹이다 · 10-5-E CLOSED-CLOSED — 위의 'Square-Square' 플레인 라인 그룹과 마찬가지로 그룹을 완성하기 위해 세 가지 가능한 스탠스 라인 변형과 함께 타겟 라인에 대한 플레인 라인 \"클로즈\"를 기반으로 하는 조합 그룹이다. 5개 조합 10-5-A~E. p.416부터 CHAPTER 10 BASIC PLANE ANGLES 디바이더(다음 단원).",
      "keys": [
        {
          "n": "10-5-0",
          "t": "GENERAL — 두 용어 위치 조합 · 첫째 플레인 라인 · 둘째 스탠스 라인(발만 해당) · 왼쪽(CCW)=오픈 · 오른쪽(CW)=클로즈",
          "d": "이러한 분류는 두 개의 용어로 설명된 위치 조합을 기반으로 한다. 각 조합의 첫 번째 용어는 플레인 라인을 나타내며, 두 번째 용어는 스탠스 라인(발만 해당)을 나타내며 2개의 라인과 타겟 라인의 관계를 나타낸다. 세 개의 플레인 라인이 제시되지만 각각에 대한 세 개의 스탠스 라인은 각 위치 그룹의 기본 변동이기 때문에 스퀘어 플레인 라인과만 논의된다. 타겟 라인(CCW)에 평행한 \"라인\"이 왼쪽으로 약간이라도 회전하면 \"오픈\" 위치고, 오른쪽으로 회전(CW)되면 \"클로즈\" 위치이다."
        },
        {
          "n": "10-5-A",
          "t": "SQUARE-SQUARE — “기본” 조합 · 플레인·스탠스 모두 타겟 라인과 평행 · The Classic \"Square Stance\"",
          "d": "이 \"기본\"조합은 플레인 라인과 스탠스 라인을 서로 평행하게 그리고 타겟 라인과도 평행하게 설정한다."
        },
        {
          "n": "10-5-B",
          "t": "SQUARE-OPEN — 스탠스 라인만 오픈(플레인 라인·타겟 라인 모두에) · The Classic \"Open Stance\"",
          "d": "이 조합은 위의 10-5-A와 다른 점은, 스탠스 라인이 플레인 라인, 타겟 라인 모두에 오픈되어 있는 것이다."
        },
        {
          "n": "10-5-C",
          "t": "SQUARE-CLOSED — 스탠스 라인만 클로즈(원문 “모누에”) · The Classic \"Closed Stance\"",
          "d": "이 조합은 스탠스 라인이 플레인 라인, 타겟 라인 모누에 클로즈 된다는 점에서만 위의 10-5-A와 다르다. (원문 “모누에” — 10-5-B의 “모두에”에 해당하는 오탈자로 보임.)"
        },
        {
          "n": "10-5-D",
          "t": "OPEN-OPEN — 플레인 라인 “오픈” 그룹 대표 · 세 가지 스탠스 변형과 그룹 완성",
          "d": "위의 \"Square-Square\" 플레인 라인 그룹에서와 같이 그룹을 완성하기 위해 세 가지 가능한 스탠스 라인 변형과 함께 타겟 라인에 대한 플레인 라인 \"오픈\"을 기반으로 하는 조합 그룹이다."
        },
        {
          "n": "10-5-E",
          "t": "CLOSED-CLOSED — 플레인 라인 “클로즈” 그룹 대표 · 세 가지 스탠스 변형과 그룹 완성",
          "d": "위의 'Square-Square' 플레인 라인 그룹과 마찬가지로 그룹을 완성하기 위해 세 가지 가능한 스탠스 라인 변형과 함께 타겟 라인에 대한 플레인 라인 \"클로즈\"를 기반으로 하는 조합 그룹이다."
        },
        {
          "n": "#02 · p.413",
          "t": "플레인 라인, 어프러치 앵글(Angle of Approach) 및 볼 위치 간의 관계는 일정하다 · 참조 2-G · 2-F · 2-N",
          "d": "하나를 변경하면 세 가지 및 일반적인 플레인 앵글도 모두 변경되지만, 반드시 페이스 앵글 정렬이 변경되는 건 아니다. 스트로크에서 샤프트가 \"지면에 평행\"이 될 때 \"라인에 클럽 샤프트를 배치\"(선택된 플레인 라인)를 시켜 모두 동기화할 수 있다. 추가 정보는 베이지 클럽페이스 액션의 경우 2-G, 베이직 클럽샤프트 액션의 경우 2-F, 베이지 클럽헤드 액션의 경우 2-N을 참조해야 한다."
        }
      ],
      "formula": "10-5-0 GENERAL → 10-5-A SQUARE-SQUARE(기본) → 10-5-B SQUARE-OPEN → 10-5-C SQUARE-CLOSED → 10-5-D OPEN-OPEN → 10-5-E CLOSED-CLOSED = 5개 조합",
      "extra": "Plane Line — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · CH 10 앞부분 5번째 단원(p.411~415) · p.414 원문 “모누에”(10-5-B는 “모두에”) · 다음 단원 CH 10 BASIC PLANE ANGLES(p.416~)",
      "line": "플레인 라인 이름은 두 단어로 붙여요 — 앞 단어가 클럽이 지나는 플레인 라인, 뒤 단어가 발이 서는 스탠스 라인이에요. 둘 다 타겟 라인 기준으로 스퀘어·오픈·클로즈를 붙이죠. 가장 기본은 스퀘어-스퀘어(플레인도 스탠스도 타겟 라인과 평행), 스탠스만 오픈이면 스퀘어-오픈, 스탠스만 클로즈면 스퀘어-클로즈예요. 플레인 라인 자체가 오픈인 그룹의 대표가 오픈-오픈, 클로즈인 그룹의 대표가 클로즈드-클로즈드예요. 그리고 이 중 하나를 바꾸면 플레인 앵글은 다 같이 바뀌지만, 페이스 앵글 정렬까지 반드시 바뀌는 건 아니에요."
    },
    {
      "id": "basic-plane-angles",
      "num": "㉛",
      "en": "Basic Plane Angles — 10-6 The Basic Plane Angles (5 Setups)",
      "ko": "베이직 플레인 앵글 · 10-6 · 5개 설정",
      "ref": "CH 10 · p.416~421",
      "label": "Basic Plane Angles",
      "summary": "CH 10 BASIC PLANE ANGLES(10-6 The Basic Plane Angles) — CH 10 앞부분 6번째 단원이다. p.416 CHAPTER 10 BASIC PLANE ANGLES 디바이더(컬러 플레인 사진 1컷 + 불릿 2): “베이직 플레인 앵글은 경사면을 설정할 수 있는 기준점에 의해 분류된다.” / “설정 5개(고정 3개, 이동 1개, 이동 가능 1개)가 각각 특정 기준점에 대해 명명된다.” — 사진 라벨 SQUARED SHOULDER PLANE · TURNED SHOULDER PLANE · ELBOW PLANE · HANDS ONLY PLANE. p.417 #01 BASIC PLANE ANGLES / CLUBSHAFT CONTROL · 10-6-0 GENERAL: “베이직 플레인 앵글은 경사면을 설정할 수 있는 기준점에 의해 분류된다.” “여기에서는 설정 5개(고정 3개, 이동 1개, 이동 가능 1개)가 각각 특정 기준점에 대해 명명된다.” p.418 #02 10-6-A ELBOW(사진 10-6-A. #1. At Address. · 10-6-A. #2. At Top.): “오른 팔꿈치가 히리에 닿는 곳이 이 플레인 앵글이 사용되는 기준점이다.” “임팩트 중에 오른 팔목이 여전히 플레인에 있도록 하는 것은 \"가장 플랫한\" 플레인이다.” “엘보 플레인 앵글은 백스핀이 감소 되면서 매우 플랫한 어택 앵글(2-B)이 생성되며 풀 스트로크 패턴의 일부가 아닌 짧은 샷에서는 피해야 한다.” “엘보 플레인은 이른(Earlier) 릴리즈가 필요한 최대 #3 어큐뮬레이터를 해야 한다.” p.419 #03 10-6-B TURNED SHOULDER(사진 10-6-B. #1. At Address. · 10-6-B. #2. At Top.): “평행한 백스트로크 숄더 턴 이후에 오른 어깨가 도달하는 지점이 기준점이 된다.” “따라서 플레인이 통과하는 바디 포지션 및 플레인 앵글 또는 숄더 턴과 상관없이, 손은 '탑'에서 항상 오른 어깨 높이에 있어야 한다.” “허용 가능한 다른 숄더 턴의 기준점을 제공할 수 있다(10-13-0 참조).” “다른 어떤 것보다 훨씬 우수한 성능 및 특성이 있어 플레인 앵글 이동이 매우 위험할 수 있다.” “이 플레인 앵글에 방해가 되는 숄더 턴 테이크어웨이는 참조되지 않는다.” “숄더 턴 테이크어웨이는 항상 너무 '플랫'하거나 너무 '낮음'이 있어서 플레인 앵글 이동이 필요하기 때문이다.” \"'TURNED SHOULDER 플레인 앵글은 이동하지 않고 필요하지도 않는다.\" p.420 #04 10-6-C SQUARED SHOULDER(사진 10-6-C. #1. Address. · 10-6-C. #2. Top.): “이 플레인 앵글 기준점은 어드레스에서 오른 어깨(또는 왼쪽어깨-퍼팅)가 위치하는 지점이다.” “이 가파른 플레인에서 Angled Hinge 액션은 거의 Vertical Hinge 액션이 된다. 또한 어큐뮬레이터 #3은 제로화될 수 있다.” p.421 #05 10-6-D TURNING SHOULDER(사진 10-6-D. #1. Address. · 10-6-D. #2. Half Way Up. · 10-6-D. #3. Top.): “기본 \"Turning Shoulder Plane\"절차는 의심한 여지 없이 가장 널리 사용되는 기본 플레인이다.” “클럽헤드를 \"볼에서 똑바로 뒤로\" 움직이는 플레이어는 이 플레인 앵글을 사용해야 한다.” “클럽헤드는 임팩트를 위해 \"볼을 향해 곧바로 아래로\" 내려와야 한다.” “이 방법은 클럽을 경사면이 아닌 수직 플레인(Vertical Plane)에서 로드 상태를 만든다.” “완전한 원 손목 코킹 스트로크를 위해 Single Wrist Action(10-18-C)이 필요하다.” “가장 명백한 특징은 수직적 포스(힘)을 가진 경사면에서 버티컬 라인에 대한 근육의 노력이다.” “매우 효과적이고 동적으로 정확할 수 있다.” 4개 타입 10-6-A~D — 빠진 알파벳 없음 · 디바이더 사진의 HANDS ONLY PLANE는 본문 코드·페이지 없음. p.422부터 CHAPTER 10 PLANE ANGLE VARIATIONS 디바이더(다음 단원).",
      "keys": [
        {
          "n": "10-6-0",
          "t": "GENERAL — 베이직 플레인 앵글은 경사면을 설정할 수 있는 기준점에 의해 분류 · 설정 5개(고정 3개, 이동 1개, 이동 가능 1개)가 각각 특정 기준점에 대해 명명",
          "d": "베이직 플레인 앵글은 경사면을 설정할 수 있는 기준점에 의해 분류된다. 여기에서는 설정 5개(고정 3개, 이동 1개, 이동 가능 1개)가 각각 특정 기준점에 대해 명명된다."
        },
        {
          "n": "10-6-A",
          "t": "ELBOW — 오른 팔꿈치가 히리에(허리에) 닿는 곳 · “가장 플랫한” 플레인 · 백스핀 감소 · 매우 플랫한 어택 앵글(2-B) · 짧은 샷에서는 피함",
          "d": "오른 팔꿈치가 히리에 닿는 곳이 이 플레인 앵글이 사용되는 기준점이다. 임팩트 중에 오른 팔목이 여전히 플레인에 있도록 하는 것은 \"가장 플랫한\" 플레인이다. 엘보 플레인 앵글은 백스핀이 감소 되면서 매우 플랫한 어택 앵글(2-B)이 생성되며 풀 스트로크 패턴의 일부가 아닌 짧은 샷에서는 피해야 한다. 엘보 플레인은 이른(Earlier) 릴리즈가 필요한 최대 #3 어큐뮬레이터를 해야 한다."
        },
        {
          "n": "10-6-B",
          "t": "TURNED SHOULDER — 평행한 백스트로크 숄더 턴 후 오른 어깨가 도달하는 지점 · 손은 '탑'에서 항상 오른 어깨 높이 · 10-13-0 참조 · 플레인 앵글 이동은 매우 위험 · 이동하지 않고 필요하지도 않다",
          "d": "평행한 백스트로크 숄더 턴 이후에 오른 어깨가 도달하는 지점이 기준점이 된다. 손은 '탑'에서 항상 오른 어깨 높이에 있어야 한다. 허용 가능한 다른 숄더 턴의 기준점을 제공할 수 있다(10-13-0 참조). 다른 어떤 것보다 훨씬 우수한 성능 및 특성이 있어 플레인 앵글 이동이 매우 위험할 수 있다. 'TURNED SHOULDER 플레인 앵글은 이동하지 않고 필요하지도 않는다."
        },
        {
          "n": "10-6-C",
          "t": "SQUARED SHOULDER — 어드레스의 오른 어깨(또는 왼쪽어깨-퍼팅) · 가파른 플레인 · Angled Hinge가 거의 Vertical Hinge · 어큐뮬레이터 #3 제로화 가능",
          "d": "이 플레인 앵글 기준점은 어드레스에서 오른 어깨(또는 왼쪽어깨-퍼팅)가 위치하는 지점이다. 이 가파른 플레인에서 Angled Hinge 액션은 거의 Vertical Hinge 액션이 된다. 또한 어큐뮬레이터 #3은 제로화될 수 있다."
        },
        {
          "n": "10-6-D",
          "t": "TURNING SHOULDER — 가장 널리 쓰이는 기본 플레인 · “볼에서 똑바로 뒤로” → “볼을 향해 곧바로 아래로” · 수직 플레인(Vertical Plane) 로드 · Single Wrist Action(10-18-C)",
          "d": "기본 \"Turning Shoulder Plane\"절차는 의심한 여지 없이 가장 널리 사용되는 기본 플레인이다. 클럽헤드를 \"볼에서 똑바로 뒤로\" 움직이는 플레이어는 이 플레인 앵글을 사용해야 한다. 클럽헤드는 임팩트를 위해 \"볼을 향해 곧바로 아래로\" 내려와야 한다. 이 방법은 클럽을 경사면이 아닌 수직 플레인(Vertical Plane)에서 로드 상태를 만든다. 완전한 원 손목 코킹 스트로크를 위해 Single Wrist Action(10-18-C)이 필요하다. 가장 명백한 특징은 수직적 포스(힘)을 가진 경사면에서 버티컬 라인에 대한 근육의 노력이다. 매우 효과적이고 동적으로 정확할 수 있다."
        },
        {
          "n": "HANDS ONLY PLANE",
          "t": "p.416 디바이더 사진에만 보이는 다섯 번째 이름 — 본문 코드·페이지 없음(10-6-E 없음)",
          "d": "p.416 CHAPTER 10 BASIC PLANE ANGLES 디바이더 컬러 사진 라벨: SQUARED SHOULDER PLANE · TURNED SHOULDER PLANE · ELBOW PLANE · HANDS ONLY PLANE. 설정 5개(고정 3개, 이동 1개, 이동 가능 1개)에 해당하는 다섯 번째 이름이지만 본문 코드는 없다."
        },
        {
          "n": "참조 10-13-0 · 10-18-C",
          "t": "10-13-0 = SHOULDER TURN(다른 숄더 턴의 기준점) · 10-18-C = LEFT WRIST ACTION Single(완전한 원 손목 코킹)",
          "d": "허용 가능한 다른 숄더 턴의 기준점을 제공할 수 있다(10-13-0 참조). 완전한 원 손목 코킹 스트로크를 위해 Single Wrist Action(10-18-C)이 필요하다."
        }
      ],
      "formula": "10-6-0 GENERAL → 10-6-A ELBOW(가장 플랫) → 10-6-B TURNED SHOULDER(이동 금지) → 10-6-C SQUARED SHOULDER(가파름) → 10-6-D TURNING SHOULDER(기본) = 4개 타입 + HANDS ONLY PLANE(사진)",
      "extra": "Basic Plane Angles — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · CH 10 앞부분 6번째 단원(p.416~421) · 디바이더 사진 HANDS ONLY PLANE는 본문 코드·페이지 없음(10-6-E 없음) · 다음 단원 CH 10 PLANE ANGLE VARIATIONS(p.422~)",
      "line": "플레인 앵글은 클럽이 지나가는 경사면을 어디에 기준을 두고 세우느냐로 나뉘어요. 오른 팔꿈치 허리 높이(엘보)면 가장 플랫하고, 탑에서 오른 어깨 높이(턴드 숄더)면 가장 좋다고 원문이 말해요. 어드레스 오른 어깨(스퀘어드 숄더)면 아주 가파라져서 Angled Hinge가 거의 Vertical Hinge가 되고, 볼에서 똑바로 뒤로 → 곧바로 아래로 움직이는 터닝 숄더가 가장 널리 쓰이는 기본이에요."
    },
    {
      "id": "plane-angle-variations",
      "num": "㉜",
      "en": "Plane Angle Variations — 10-7 Customized Planes (10-7-0 ~ 10-7-H)",
      "ko": "플레인 앵글 변화 · 10-7 · 8변형",
      "ref": "CH 10 · p.422~426",
      "label": "Plane Angle Variations",
      "summary": "CH 10 PLANE ANGLE VARIATIONS(10-7 Customized Planes) — CH 10 앞부분 7번째 단원이다. p.422 CHAPTER 10 PLANE ANGLE VARIATIONS 디바이더(스윙 사진 1컷 + 불릿): “플레인 앵글 변화는 스트로크 패스의 플레인 앵글 이동에 따라 분류된다.” / “(1) 백스트로크 중에, (2) 다운스트로크 중에 또는 (3) 스트로크의 탑에서 이동이 이루어질 수 있다.” p.423 #01 PLANE ANGLE VARIATIONS / CUSTOMIZED PLANES · 10-7-0 GENERAL: 같은 불릿 2문장. 10-7-A ZERO: “플레이어의 준비된 스트로크 패턴에 ‘변형’없이 하나의 베이직 플레인 앵글이 사용된다는 것을 의미한다.” “즉, 플레인 앵글의 이동이 없다.” “브라이슨 디셈보.” “TURNED SHOULDER PLANE ANGLE.” p.424 #02 10-7-B SINGLE SHIFT(사진 10-7-B. Single Shift.): “백 스트로크 중에 Elbow Plane Angle에서 Turned Shoulder Plane Angle로 이동된다.” “Turned Shoulder Plane Angle에서 다운 스트로크가 이루어진다.” “가장 많이 사용되는 플레인 앵글 이동.” 10-7-C DOUBLE SHIFT: “백 스트로크는 싱글 시프트로 한다.” “다시 다운 스트로크에서 Elbow Plane Angle로 복귀하여 임팩트가 이루어진다.” 10-7-D THE TRIPLE SHIFT: “백 스트로크는 위의 -B 및 -C와 같다.” “Elbow Plane Angle에서 시작하여 Turned Shoulder Plane Angle에서 끝난다.” “그런 다음 Turning Shoulder Plane Angle의 버티컬 다운 스트로크 모션으로 즉시 이동한다.” p.425 #03 10-7-E REVERSE SHIFT: “이름에서 알 수 있듯이 싱글 시프트의 정반대이다.” “Turned Shoulder Plane Angle 백 스트로크에서 Elbow Plane Angle 다운 스트로크로 이동이 이루어진다.” — 원문 p.425에 같은 제목·문장이 한 번 더 인쇄됨(원문 중복). 사진 라벨 10-7-F The Loop.만 있고 본문 헤딩·불릿 없음. p.426 #04 10-7-G THE REVERSE LOOP(사진 10-7-G. Reverse Loop Shift.): “Squared Shoulder Plane Angle에서 이동이 이루어 지지만 클럽헤드의 루핑(Looping) 모션으로 수행된다는 점을 제외하면 리버스 시프트와 유사하다.” “플레인 이동 테크닉을 습득하면 매우 효과적일 수 있다.” 10-7-H THE TWIST(사진 10-7-H. The Twist Shift.): “백 스트로크에서는 Turning Shoulder Plane Angle로 이루어진다.” “다운스트로크는 명백한 루핑(Looping)모션과 함께 즉각적인 플랫한 숄더 턴에 의해 Squared Shoulder Plane Angle로 직접 이동한다.” 본문 코드 7개 10-7-A·B·C·D·E·G·H — 10-7-F는 사진 라벨만. p.427부터 CHAPTER 10 THE FIX 디바이더(다음 단원).",
      "keys": [
        {
          "n": "10-7-0",
          "t": "GENERAL — 플레인 앵글 변화는 스트로크 패스의 플레인 앵글 이동에 따라 분류 · (1) 백스트로크 중에, (2) 다운스트로크 중에 또는 (3) 스트로크의 탑",
          "d": "플레인 앵글 변화는 스트로크 패스의 플레인 앵글 이동에 따라 분류된다. (1) 백스트로크 중에, (2) 다운스트로크 중에 또는 (3) 스트로크의 탑에서 이동이 이루어질 수 있다."
        },
        {
          "n": "10-7-A",
          "t": "ZERO — “변형”없이 하나의 베이직 플레인 앵글 · 플레인 앵글의 이동이 없다 · 브라이슨 디셈보 · TURNED SHOULDER PLANE ANGLE",
          "d": "플레이어의 준비된 스트로크 패턴에 “변형”없이 하나의 베이직 플레인 앵글이 사용된다는 것을 의미한다. 즉, 플레인 앵글의 이동이 없다. 브라이슨 디셈보. TURNED SHOULDER PLANE ANGLE."
        },
        {
          "n": "10-7-B",
          "t": "SINGLE SHIFT — 백 스트로크 중에 Elbow Plane Angle → Turned Shoulder Plane Angle · 가장 많이 사용되는 플레인 앵글 이동",
          "d": "백 스트로크 중에 Elbow Plane Angle에서 Turned Shoulder Plane Angle로 이동된다. Turned Shoulder Plane Angle에서 다운 스트로크가 이루어진다. 가장 많이 사용되는 플레인 앵글 이동."
        },
        {
          "n": "10-7-C",
          "t": "DOUBLE SHIFT — 백 스트로크는 싱글 시프트로 · 다운 스트로크에서 Elbow Plane Angle로 복귀하여 임팩트",
          "d": "백 스트로크는 싱글 시프트로 한다. 다시 다운 스트로크에서 Elbow Plane Angle로 복귀하여 임팩트가 이루어진다."
        },
        {
          "n": "10-7-D",
          "t": "THE TRIPLE SHIFT — 백 스트로크는 위의 -B 및 -C와 같다 · Turning Shoulder Plane Angle의 버티컬 다운 스트로크 모션으로 즉시 이동",
          "d": "백 스트로크는 위의 -B 및 -C와 같다. Elbow Plane Angle에서 시작하여 Turned Shoulder Plane Angle에서 끝난다. 그런 다음 Turning Shoulder Plane Angle의 버티컬 다운 스트로크 모션으로 즉시 이동한다."
        },
        {
          "n": "10-7-E",
          "t": "REVERSE SHIFT — 싱글 시프트의 정반대 · Turned Shoulder Plane Angle 백 스트로크 → Elbow Plane Angle 다운 스트로크 (원문 p.425에 같은 제목·문장 한 번 더 인쇄)",
          "d": "이름에서 알 수 있듯이 싱글 시프트의 정반대이다. Turned Shoulder Plane Angle 백 스트로크에서 Elbow Plane Angle 다운 스트로크로 이동이 이루어진다."
        },
        {
          "n": "10-7-F",
          "t": "The Loop. — p.425 사진 라벨만 있고 본문 헤딩·불릿 없음",
          "d": "p.425 사진 라벨 10-7-F. The Loop.만 있고 10-7-F 본문 헤딩·불릿은 없다. (A~H 8개 중 10-7-F만 본문 없음 · 두 번째 10-7-E 블록 자리가 원래 10-7-F였을 가능성이 있으나 원문 그대로 수록.)"
        },
        {
          "n": "10-7-G",
          "t": "THE REVERSE LOOP — Squared Shoulder Plane Angle로 이동 · 클럽헤드의 루핑(Looping) 모션 · 리버스 시프트와 유사",
          "d": "Squared Shoulder Plane Angle에서 이동이 이루어 지지만 클럽헤드의 루핑(Looping) 모션으로 수행된다는 점을 제외하면 리버스 시프트와 유사하다. 플레인 이동 테크닉을 습득하면 매우 효과적일 수 있다."
        },
        {
          "n": "10-7-H",
          "t": "THE TWIST — Turning Shoulder Plane Angle 백스트로크 → 명백한 루핑(Looping)모션 + 즉각적인 플랫한 숄더 턴 → Squared Shoulder Plane Angle",
          "d": "백 스트로크에서는 Turning Shoulder Plane Angle로 이루어진다. 다운스트로크는 명백한 루핑(Looping)모션과 함께 즉각적인 플랫한 숄더 턴에 의해 Squared Shoulder Plane Angle로 직접 이동한다."
        },
        {
          "n": "플레인 앵글 이동 시점 3분류",
          "t": "(1) 백스트로크 중에 · (2) 다운스트로크 중에 또는 (3) 스트로크의 탑에서 이동",
          "d": "플레인 앵글 변화는 스트로크 패스의 플레인 앵글 이동에 따라 분류된다 — (1) 백스트로크 중에, (2) 다운스트로크 중에 또는 (3) 스트로크의 탑에서 이동이 이루어질 수 있다."
        }
      ],
      "formula": "10-7-0 GENERAL → 10-7-A ZERO(이동 없음) → 10-7-B SINGLE SHIFT → 10-7-C DOUBLE SHIFT → 10-7-D THE TRIPLE SHIFT → 10-7-E REVERSE SHIFT → 10-7-F The Loop.(사진 라벨만) → 10-7-G THE REVERSE LOOP → 10-7-H THE TWIST = 8변형",
      "extra": "Plane Angle Variations — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · CH 10 앞부분 7번째 단원(p.422~426) · 10-7-F는 사진 라벨만 있고 본문 헤딩·불릿 없음(A~H 8개 중 10-7-F만 본문 없음) · 원문 p.425 “10-7-E. REVERSE SHIFT” 중복 인쇄 · 다음 단원 CH 10 THE FIX(p.427~)",
      "line": "플레인 앵글을 옮기는 건 '언제 옮기느냐'로 나눠요. 안 옮기면 ZERO(브라이슨 디셈보처럼 한 플레인으로 끝까지), 백스윙에서 엘보→턴드 숄더로 한 번 옮기면 싱글 시프트, 다운스윙에서 엘보로 돌아오면 더블 시프트, 다시 터닝 숄더의 수직 다운으로 넘어가면 트리플이에요. 반대로 턴드 숄더로 치다가 엘보로 내려오면 리버스, 헤드가 루핑(Looping)으로 돌면 리버스 루프, 탑에서 플랫한 숄더 턴으로 스퀘어드 숄더에 바로 옮기면 트위스트예요."
    },
    {
      "id": "the-fix",
      "num": "㉝",
      "en": "The Fix — 10-8 Address Engineering (10-8-0 ~ 10-8-C)",
      "ko": "더 픽스 · 10-8 · 임팩트 픽스 3가지",
      "ref": "CH 10 · p.427~431",
      "label": "The Fix",
      "summary": "CH 10 THE FIX(10-8 Address Engineering) — CH 10 앞부분 8번째 단원이다. p.427 CHAPTER 10 THE FIX 디바이더(골퍼 사진 1컷 + 불릿): “세 가지 임팩트 픽스 위치는 손과 바디에 대한 임팩트 및 어드레스 위치의 조합에 따라 분류된다.” p.428 #01 THE FIX / ADDRESS ENGINEERING · 10-8-0 GENERAL: “세 가지 임팩트 픽스 위치는 손과 바디에 대한 임팩트 및 이드레스 위치의 조합에 따라 분류된다.” “하나 또는 다른 하나 또는 둘 다 임팩트 픽스 위치에 있을 수 있다.” p.429 #02 10-8-A STANDARD(사진 10-8-A. Standard Fix.): “바디는 임팩트 픽스.” “손은 임팩트 위치 및 상태.” “EXTENSORACTION TAKEAWAY” p.430 #03 10-8-B SPECIAL(사진 10-8-B. Special Fix.): “바디는 임팩트 픽스.” “손은 어드레스 위치 및 상태.” “RIGHT FORE ARM TAKEAWAY” p.431 #04 10-8-C HALF AND HALF(사진 10-8-C. Half & Half Fix.): “바디는 스탠다드 어드레스 위치.” “손은 임팩트 픽스 위치 및 상태.” “짧은 칩샷.” 본문 코드 3개 10-8-A·B·C + 10-8-0 GENERAL. p.432부터 CHAPTER 10 ADDRESS 디바이더(다음 단원).",
      "keys": [
        {
          "n": "10-8-0",
          "t": "GENERAL — 세 가지 임팩트 픽스 위치는 손과 바디에 대한 임팩트 및 어드레스 위치의 조합으로 분류 · 하나 또는 다른 하나 또는 둘 다 임팩트 픽스 위치",
          "d": "세 가지 임팩트 픽스 위치는 손과 바디에 대한 임팩트 및 이드레스(원문) 위치의 조합에 따라 분류된다. 하나 또는 다른 하나 또는 둘 다 임팩트 픽스 위치에 있을 수 있다. 배너 THE FIX / ADDRESS ENGINEERING."
        },
        {
          "n": "10-8-A",
          "t": "STANDARD — 바디는 임팩트 픽스 · 손은 임팩트 위치 및 상태 · EXTENSORACTION TAKEAWAY",
          "d": "바디는 임팩트 픽스. 손은 임팩트 위치 및 상태. EXTENSORACTION TAKEAWAY. 사진 10-8-A. Standard Fix."
        },
        {
          "n": "10-8-B",
          "t": "SPECIAL — 바디는 임팩트 픽스 · 손은 어드레스 위치 및 상태 · RIGHT FORE ARM TAKEAWAY",
          "d": "바디는 임팩트 픽스. 손은 어드레스 위치 및 상태. RIGHT FORE ARM TAKEAWAY. 사진 10-8-B. Special Fix. (원문 헤딩 “10-8-B, SPECIAL”.)"
        },
        {
          "n": "10-8-C",
          "t": "HALF AND HALF — 바디는 스탠다드 어드레스 위치 · 손은 임팩트 픽스 위치 및 상태 · 짧은 칩샷",
          "d": "바디는 스탠다드 어드레스 위치. 손은 임팩트 픽스 위치 및 상태. 짧은 칩샷. 사진 10-8-C. Half & Half Fix."
        },
        {
          "n": "THE FIX",
          "t": "10-8 Address Engineering — 임팩트 픽스 3가지 · p.427 디바이더 · p.428 배너 THE FIX / ADDRESS ENGINEERING",
          "d": "p.427 CHAPTER 10 THE FIX 디바이더: “세 가지 임팩트 픽스 위치는 손과 바디에 대한 임팩트 및 어드레스 위치의 조합에 따라 분류된다.” p.428 배너 THE FIX / ADDRESS ENGINEERING."
        },
        {
          "n": "임팩트 픽스 위치",
          "t": "손과 바디에 대한 임팩트 및 어드레스 위치의 조합 — 세 가지 임팩트 픽스 위치의 분류 기준",
          "d": "세 가지 임팩트 픽스 위치는 손과 바디에 대한 임팩트 및 어드레스 위치의 조합에 따라 분류된다 — 하나 또는 다른 하나 또는 둘 다 임팩트 픽스 위치에 있을 수 있다."
        },
        {
          "n": "EXTENSORACTION TAKEAWAY",
          "t": "10-8-A STANDARD의 세 번째 불릿 · 원문은 EXTENSOR ACTION을 띄어쓰기 없이 EXTENSORACTION으로 인쇄",
          "d": "10-8-A STANDARD의 세 번째 불릿은 영문 대문자 “EXTENSORACTION TAKEAWAY”. 원문은 기법 이름만 있고 상세 설명은 이 단원 범위 밖."
        },
        {
          "n": "RIGHT FORE ARM TAKEAWAY",
          "t": "10-8-B SPECIAL의 세 번째 불릿 · 원문은 FORE ARM을 띄어 FORE ARM으로 인쇄",
          "d": "10-8-B SPECIAL의 세 번째 불릿은 영문 대문자 “RIGHT FORE ARM TAKEAWAY”. 원문은 기법 이름만 있고 상세 설명은 이 단원 범위 밖."
        },
        {
          "n": "위치 및 상태",
          "t": "Location & Condition — 10-8-A/B/C 손 불릿의 공통 표현 (“손은 임팩트 위치 및 상태.” / “손은 어드레스 위치 및 상태.” / “손은 임팩트 픽스 위치 및 상태.”)",
          "d": "10-8-A·10-8-B는 “손은 임팩트 위치 및 상태.” / “손은 어드레스 위치 및 상태.”, 10-8-C는 “손은 임팩트 픽스 위치 및 상태.” — 위치와 상태를 함께 적는다."
        },
        {
          "n": "원문 표기 주의",
          "t": "p.428 “이드레스” · p.430 “10-8-B, SPECIAL” · p.431 캡션 “Half & Half Fix.”",
          "d": "p.427·p.430·p.431은 “어드레스”로 인쇄되어 있으나 p.428 10-8-0 불릿만 “이드레스”로 인쇄. p.430 헤딩은 마침표 대신 쉼표 “10-8-B, SPECIAL”. p.431 본문 헤딩은 “HALF AND HALF”, 사진 캡션은 “10-8-C. Half & Half Fix.”."
        }
      ],
      "formula": "10-8-0 GENERAL → 10-8-A STANDARD(바디 임팩트 픽스 · 손 임팩트 위치 및 상태 · EXTENSORACTION TAKEAWAY) → 10-8-B SPECIAL(바디 임팩트 픽스 · 손 어드레스 위치 및 상태 · RIGHT FORE ARM TAKEAWAY) → 10-8-C HALF AND HALF(바디 스탠다드 어드레스 위치 · 손 임팩트 픽스 위치 및 상태 · 짧은 칩샷) = 임팩트 픽스 3가지",
      "extra": "The Fix — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · CH 10 앞부분 8번째 단원(p.427~431) · 10-8-A STANDARD · 10-8-B SPECIAL · 10-8-C HALF AND HALF 3가지 임팩트 픽스 위치 · 다음 단원 CH 10 ADDRESS(p.432~)",
      "line": "픽스는 바디와 손을 어디에 두느냐의 조합이에요. 둘 다 임팩트 자리면 스탠다드(10-8-A, 익스텐서 액션 테이크어웨이), 바디만 임팩트 자리이고 손은 어드레스 자리면 스페셜(10-8-B, 오른 팔뚝 테이크어웨이), 바디는 스탠다드 어드레스이고 손만 임팩트 자리면 하프 앤 하프(10-8-C, 짧은 칩샷)예요."
    },
    {
      "id": "address",
      "num": "㉞",
      "en": "Address — 10-9 Address Positioning (10-9-0 ~ 10-9-D)",
      "ko": "어드레스 · 10-9 · 어드레스 포지션 4가지",
      "ref": "CH 10 · p.432~437",
      "label": "Address",
      "summary": "CH 10 ADDRESS(10-9 Address Positioning) — CH 10 앞부분 9번째이자 마지막 단원이다. p.432 CHAPTER 10 ADDRESS 디바이더(골퍼 컬러 사진 1컷 + 불릿): “4개의 어드레스 포지션은 손과 바디의 임팩트와 이드레스의 조합에 따라 분류된다.” + 하위 불릿 4(둘 다 스탠다드 어드레스에서 / 둘 다 선택된 임팩트 / 손은 스탠다드 이드레스 유지하고, 바디는 선택한 임팩트 위치 / 하나의 조합 임팩트-이드레스 바디 위치). p.433 #01 ADDRESS POSITIONING · 10-9-0 GENERAL: 같은 문장 + 하위 불릿 4. p.434 #02 10-9-A STANDARD(사진 10-9-A. Standard Address.): “어드레스 위치에서 바디는 스탠다드” “손은 어드레스 위치 및 상태” “손목의 스탠다드 어드레스 위치 — 왼손 B/L/V, 오른손 F/L/V.” “래그 로딩을 위해 래깅 클럽헤드 테이크어웨이를 장려한다.” p.435 #03 10-9-B IMPACT(사진 10-9-B. Impact Address.): “바디는 스탠다드 임팩트 픽스 위치.” “손은 임팩트 픽스 위치 및 상태.” “래그 로딩을 위해 논-래깅(Non-Lagging) 클럽헤드 테이크어웨이를 장려한다.” p.436 #04 10-9-C HALF AND HALF(사진 10-9-C. Half & Half Address.): “바디는 스탠다드 임팩트 위치.” “손은 어드레스 위치 및 상태.” “짧은 샷 래그 로딩을 위해 익스텐서 액션(Extensor Action) 테이크어웨이를 장려한다.” p.437 #05 10-9-D SPECIAL(사진 10-9-D. Special Address.): “바디는 스탠스 라인을 포함하여 “오픈” 픽스 위치로 이동.” “손은 스탠다드 어드레스 위치 및 상태.” “제한적인 래그 로딩과 푸쉬 베이직 스트로크로 자유로운 팔로우-스로우를 장려한다.” “퍼팅.” 본문 코드 4개 10-9-A·B·C·D + 10-9-0 GENERAL. p.438부터 CHAPTER 10 HINGE ACTIONS (HINGING) 디바이더(CH 11 아님). CH 10 앞부분 p.383~437 9단원 완주.",
      "keys": [
        {
          "n": "10-9-0",
          "t": "GENERAL — 4개의 어드레스 포지션은 손과 바디의 임팩트와 이드레스(원문)의 조합으로 분류 · 하위 불릿 4",
          "d": "4개의 어드레스 포지션은 손과 바디의 임팩트와 이드레스의 조합에 따라 분류된다. 하위 불릿: 둘 다 스탠다드 어드레스에서 / 둘 다 선택된 임팩트 / 손은 스탠다드 이드레스 유지하고, 바디는 선택한 임팩트 위치 / 하나의 조합 임팩트-이드레스 바디 위치. 배너 ADDRESS POSITIONING."
        },
        {
          "n": "10-9-A",
          "t": "STANDARD — 어드레스 위치에서 바디는 스탠다드 · 손은 어드레스 위치 및 상태 · 손목 왼손 B/L/V, 오른손 F/L/V · 래깅 클럽헤드 테이크어웨이",
          "d": "어드레스 위치에서 바디는 스탠다드. 손은 어드레스 위치 및 상태. 손목의 스탠다드 어드레스 위치 — 왼손 B/L/V, 오른손 F/L/V. 래그 로딩을 위해 래깅 클럽헤드 테이크어웨이를 장려한다. 사진 10-9-A. Standard Address."
        },
        {
          "n": "10-9-B",
          "t": "IMPACT — 바디는 스탠다드 임팩트 픽스 위치 · 손은 임팩트 픽스 위치 및 상태 · 논-래깅(Non-Lagging) 클럽헤드 테이크어웨이",
          "d": "바디는 스탠다드 임팩트 픽스 위치. 손은 임팩트 픽스 위치 및 상태. 래그 로딩을 위해 논-래깅(Non-Lagging) 클럽헤드 테이크어웨이를 장려한다. 사진 10-9-B. Impact Address."
        },
        {
          "n": "10-9-C",
          "t": "HALF AND HALF — 바디는 스탠다드 임팩트 위치 · 손은 어드레스 위치 및 상태 · 익스텐서 액션(Extensor Action) 테이크어웨이",
          "d": "바디는 스탠다드 임팩트 위치. 손은 어드레스 위치 및 상태. 짧은 샷 래그 로딩을 위해 익스텐서 액션(Extensor Action) 테이크어웨이를 장려한다. 사진 10-9-C. Half & Half Address."
        },
        {
          "n": "10-9-D",
          "t": "SPECIAL — 바디는 스탠스 라인 포함 “오픈” 픽스 위치로 이동 · 손은 스탠다드 어드레스 위치 및 상태 · 퍼팅",
          "d": "바디는 스탠스 라인을 포함하여 “오픈” 픽스 위치로 이동. 손은 스탠다드 어드레스 위치 및 상태. 제한적인 래그 로딩과 푸쉬 베이직 스트로크로 자유로운 팔로우-스로우를 장려한다. 퍼팅. 사진 10-9-D. Special Address."
        },
        {
          "n": "ADDRESS",
          "t": "10-9 Address Positioning — 어드레스 포지션 4가지 · p.432 디바이더 · p.433 배너 ADDRESS POSITIONING",
          "d": "p.432 CHAPTER 10 ADDRESS 디바이더: “4개의 어드레스 포지션은 손과 바디의 임팩트와 이드레스의 조합에 따라 분류된다.” p.433 배너 ADDRESS POSITIONING."
        },
        {
          "n": "어드레스 포지션 4가지",
          "t": "손과 바디의 임팩트·이드레스 위치 조합 — 둘 다 스탠다드 어드레스 / 둘 다 선택된 임팩트 / 손은 스탠다드 이드레스 유지 + 바디는 선택한 임팩트 위치 / 하나의 조합 임팩트-이드레스 바디 위치",
          "d": "둘 다 스탠다드 어드레스에서 / 둘 다 선택된 임팩트 / 손은 스탠다드 이드레스 유지하고, 바디는 선택한 임팩트 위치 / 하나의 조합 임팩트-이드레스 바디 위치."
        },
        {
          "n": "왼손 B/L/V · 오른손 F/L/V",
          "t": "10-9-A STANDARD 손목의 스탠다드 어드레스 위치 · 원문 표기 그대로",
          "d": "10-9-A STANDARD 하위 불릿: “손목의 스탠다드 어드레스 위치 — 왼손 B/L/V, 오른손 F/L/V.”"
        },
        {
          "n": "익스텐서 액션",
          "t": "Extensor Action — 10-9-C HALF AND HALF 짧은 샷 래그 로딩 테이크어웨이 · 원문은 익스텐션이 아니라 익스텐서 액션",
          "d": "10-9-C의 세 번째 불릿: “짧은 샷 래그 로딩을 위해 익스텐서 액션(Extensor Action) 테이크어웨이를 장려한다.”"
        },
        {
          "n": "원문 표기 주의",
          "t": "p.432·p.433 “이드레스” · p.434 “래깅 클럽헤드” · p.435 “논-래깅(Non-Lagging)” · p.436 “익스텐서 액션(Extensor Action)” · 캡션 “Half & Half Address.”",
          "d": "p.432 디바이더·p.433 10-9-0 불릿만 “이드레스”(p.434~437은 “어드레스”). p.434 “래깅 클럽헤드”, p.435 “논-래깅(Non-Lagging)”, p.436 “익스텐서 액션(Extensor Action)”, p.436 캡션 “10-9-C. Half & Half Address.”. 원본 스캔이 410×512로 작아 코드 뒤 구두점은 마침표로 통일."
        }
      ],
      "formula": "10-9-0 GENERAL → 10-9-A STANDARD(바디 스탠다드 · 손 어드레스 위치 및 상태 · 왼손 B/L/V, 오른손 F/L/V · 래깅 클럽헤드 테이크어웨이) → 10-9-B IMPACT(바디 스탠다드 임팩트 픽스 위치 · 손 임팩트 픽스 위치 및 상태 · 논-래깅(Non-Lagging) 클럽헤드 테이크어웨이) → 10-9-C HALF AND HALF(바디 스탠다드 임팩트 위치 · 손 어드레스 위치 및 상태 · 익스텐서 액션(Extensor Action) 테이크어웨이) → 10-9-D SPECIAL(바디 스탠스 라인 포함 “오픈” 픽스 위치로 이동 · 손 스탠다드 어드레스 위치 및 상태 · 제한적 래그 로딩 + 푸쉬 베이직 스트로크 · 퍼팅) = 어드레스 포지션 4가지",
      "extra": "Address — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · CH 10 앞부분 9번째(마지막) 단원(p.432~437) · 10-9-A STANDARD · 10-9-B IMPACT · 10-9-C HALF AND HALF · 10-9-D SPECIAL 4가지 어드레스 포지션 · 다음 디바이더 CH 10 HINGE ACTIONS (HINGING) p.438(CH 11 아님)",
      "line": "어드레스 자리는 바디와 손을 어드레스에 두느냐 임팩트에 두느냐의 조합이에요. 둘 다 스탠다드 어드레스면 스탠다드(10-9-A, 래깅 클럽헤드 테이크어웨이), 둘 다 임팩트 픽스면 임팩트(10-9-B, 논-래깅 클럽헤드 테이크어웨이), 손은 스탠다드 어드레스에 두고 바디만 임팩트 위치면 하프 앤 하프(10-9-C, 익스텐서 액션 테이크어웨이 — 짧은 샷), 바디를 스탠스 라인까지 포함해 오픈 픽스 위치로 돌리고 손은 스탠다드 어드레스에 두면 스페셜(10-9-D, 퍼팅)이에요."
    },
    {
      "id": "hinge-actions-full",
      "num": "㉟",
      "en": "Hinge Actions — 10-10-0 ~ 10-10-E (10-10 Hinge Actions)",
      "ko": "힌지 액션 전체 · 10-10 · 10-10-0~10-10-E",
      "ref": "CH 10 · p.438~444",
      "label": "Hinge Actions (Full)",
      "summary": "CH 10 HINGE ACTIONS (HINGING) 전체 보완(10-10 Hinge Actions) — CH 10 빈 구멍 보완 ①. 12-24에 먼저 만든 3단원(Hinge Actions 3종, p.438~442)에 없던 10-10-0 GENERAL(p.439)·10-10-D DUAL HORIZONTAL(p.443)·10-10-E DUAL VERTICAL(p.444)까지 원문 p.438~444 전체를 코드 그대로 채운 단원이다. p.438 Appearance vs Feel 표(Horizontal “Full Roll”/“Roll” · Vertical “No Roll”/“Reverse Roll” · Angled “Half Roll”/“No Roll”) + CHAPTER 10 HINGE ACTIONS (HINGING) 디바이더: “힌지 액션은 힌지 액션이 전달하는 모션(MOTION)의 플레인에 따라 분류된다.” “일반 도어는 HORIZONTAL HINGE ACTION의 예.” “진자는 VERTICAL HINGE ACTION의 예.” “카누의 패들의 액션은 ANGLED HINGE ACTION의 예.” p.439 #01 10-10-0 GENERAL: 같은 불릿 4개. p.440 #02 10-10-A HORIZONTAL (ONLY) HINGE ACTION(사진 10-10-A. Horizontal Hinge.): “이 “Closing Only” 접자는 수직 플레인 또는 경사면의 플레인 라인을 향해 약간 기울어진 연필 주위로 클럽헤드가 이동해야만 가능하다.” “플랫한 왼 손목은 항상 저면에 머무르며 수평면(지면)에 평행한 모션을 전달한다.” p.441 #03 10-10-B VERTICAL (ONLY) HINGE ACTION(사진 10-10-B. Vertical Hinge.): ““laying back only” 접자는 일반적으로 짧은 샷으로 제한된다.” “수직 플레인 앵글은 더 나은 “라인”을 제어하고 로우 포인트를 지향하면서 DUAL VERTICAL의 기초이다.” “왼손은 로우 포인트 이전에 “palm up”(특히 Impact Fix에서) 로우 포인트 이후에는 “palm down”이 돼야 한다.” “항상 버티컬 베이직 플레인(면)에 버티컬을 유지해야 한다.” p.442 #04 10-10-C ANGLED HINGE ACTION(사진 10-10-C. Angle Hinge.): “동시에 “Closing and Layback”을 하는 접자는 경사면(2-D, 2-G)에 플랫한 왼 손목을 버티컬로 유지해야 한다.” “Angled Hinge Action은 곧게 펴는 오른팔 페닝-휠 모션과 같으며, 우수한 방법이다.” “Hitting(10-19-A)을 크게 단순화한다.” “숄더 턴은 싱글 왼 손목 액션의 모양을 변경하지만 느낌은 변경은 변경하지 않는다.” “슬라이스 성향은 클럽페이스 클로즈하여 보상해야 한다.” “탄도 제어를 위한 “Laying Back” 에션은 공 위치에 의해 이루어진다.” p.443 #05 10-10-D DUAL HORIZONTAL(사진 10-10-D. Dual Horizontal.): “Angle Mounted Hinge는 경사면에서 클럽샤프트를 유지하는 반면,” “Horizontally Mounted Hinge는 왼 손목을 지면에 버티컬로 유지하여 임팩트 및 팔로우-스로우 동안 클럽페이스가 회전(Closing)하게 한다.” p.444 #06 10-10-E DUAL VERTICAL(사진 10-10-E. Dual Vertical.): “Angle Mounted Hinge가 경사면에서 클럽샤프트를 유지하고” “Vertically Mounted Hinge가 임팩트 및 팔로우-스로우 동안 클럽페이스를 LAYING BACK한다.” 본문 코드 6개 10-10-0·A·B·C·D·E(빠진 알파벳 없음). p.445부터 #01 PRESSURE POINT COMBINATIONS 디바이더(다음 단원).",
      "keys": [
        {
          "n": "10-10-0",
          "t": "GENERAL — 힌지 액션은 힌지 액션이 전달하는 모션(MOTION)의 플레인에 따라 분류 · 일반 도어=HORIZONTAL HINGE ACTION · 진자=VERTICAL HINGE ACTION · 카누의 패들=ANGLED HINGE ACTION",
          "d": "힌지 액션은 힌지 액션이 전달하는 모션(MOTION)의 플레인에 따라 분류된다. 일반 도어는 HORIZONTAL HINGE ACTION의 예. 진자는 VERTICAL HINGE ACTION의 예. 카누의 패들의 액션은 ANGLED HINGE ACTION의 예. 배너 HINGE ACTIONS (HINGING) / BALL CONTROL."
        },
        {
          "n": "10-10-A",
          "t": "HORIZONTAL (ONLY) HINGE ACTION — “Closing Only” · 수직 플레인 또는 경사면의 플레인 라인을 향해 약간 기울어진 연필 주위로 클럽헤드가 이동 · 플랫한 왼 손목은 저면에 머물며 수평면(지면)에 평행한 모션 전달",
          "d": "이 “Closing Only” 접자는 수직 플레인 또는 경사면의 플레인 라인을 향해 약간 기울어진 연필 주위로 클럽헤드가 이동해야만 가능하다. 플랫한 왼 손목은 항상 저면에 머무르며 수평면(지면)에 평행한 모션을 전달한다. 사진 10-10-A. Horizontal Hinge."
        },
        {
          "n": "10-10-B",
          "t": "VERTICAL (ONLY) HINGE ACTION — “laying back only” · 짧은 샷 제한 · 로우 포인트 이전 “palm up”(특히 Impact Fix에서) / 이후 “palm down” · 수직 플레인 앵글은 DUAL VERTICAL의 기초",
          "d": "“laying back only” 접자는 일반적으로 짧은 샷으로 제한된다. 수직 플레인 앵글은 더 나은 “라인”을 제어하고 로우 포인트를 지향하면서 DUAL VERTICAL의 기초이다. 왼손은 로우 포인트 이전에 “palm up”(특히 Impact Fix에서) 로우 포인트 이후에는 “palm down”이 돼야 한다. 항상 버티컬 베이직 플레인(면)에 버티컬을 유지해야 한다. 사진 10-10-B. Vertical Hinge."
        },
        {
          "n": "10-10-C",
          "t": "ANGLED HINGE ACTION — 동시에 “Closing and Layback” · 경사면(2-D, 2-G)에 플랫한 왼 손목을 버티컬로 · Hitting(10-19-A)을 크게 단순화 · 슬라이스 성향은 클럽페이스 클로즈하여 보상",
          "d": "동시에 “Closing and Layback”을 하는 접자는 경사면(2-D, 2-G)에 플랫한 왼 손목을 버티컬로 유지해야 한다. Angled Hinge Action은 곧게 펴는 오른팔 페닝-휠 모션과 같으며, 우수한 방법이다. Hitting(10-19-A)을 크게 단순화한다. 숄더 턴은 싱글 왼 손목 액션의 모양을 변경하지만 느낌은 변경은 변경하지 않는다. 슬라이스 성향은 클럽페이스 클로즈하여 보상해야 한다. 탄도 제어를 위한 “Laying Back” 에션은 공 위치에 의해 이루어진다. 사진 10-10-C. Angle Hinge."
        },
        {
          "n": "10-10-D",
          "t": "DUAL HORIZONTAL — Angle Mounted Hinge가 경사면에서 클럽샤프트를 유지하는 반면, Horizontally Mounted Hinge가 왼 손목을 지면에 버티컬로 유지하여 임팩트 및 팔로우-스로우 동안 클럽페이스가 회전(Closing)",
          "d": "Angle Mounted Hinge는 경사면에서 클럽샤프트를 유지하는 반면, Horizontally Mounted Hinge는 왼 손목을 지면에 버티컬로 유지하여 임팩트 및 팔로우-스로우 동안 클럽페이스가 회전(Closing)하게 한다. 사진 10-10-D. Dual Horizontal."
        },
        {
          "n": "10-10-E",
          "t": "DUAL VERTICAL — Angle Mounted Hinge가 경사면에서 클럽샤프트를 유지하고, Vertically Mounted Hinge가 임팩트 및 팔로우-스로우 동안 클럽페이스를 LAYING BACK",
          "d": "Angle Mounted Hinge가 경사면에서 클럽샤프트를 유지하고 Vertically Mounted Hinge가 임팩트 및 팔로우-스로우 동안 클럽페이스를 LAYING BACK한다. 사진 10-10-E. Dual Vertical."
        },
        {
          "n": "Appearance vs Feel",
          "t": "p.438 표 — Horizontal “Full Roll”/“Roll” · Vertical “No Roll”/“Reverse Roll” · Angled “Half Roll”/“No Roll”",
          "d": "p.438 위쪽 표(3행 × 2열): Horizontal = Appearance “Full Roll” / Feel “Roll” · Vertical = Appearance “No Roll” / Feel “Reverse Roll” · Angled = Appearance “Half Roll” / Feel “No Roll”. 표에는 표 제목·열 제목이 없다."
        },
        {
          "n": "HINGE ACTIONS",
          "t": "10-10 Hinge Actions — CH 10 빈 구멍 보완 ① · p.438 CHAPTER 10 HINGE ACTIONS (HINGING) 디바이더 · p.439 배너 HINGE ACTIONS (HINGING) / BALL CONTROL",
          "d": "p.438 CHAPTER 10 HINGE ACTIONS (HINGING) 디바이더: “힌지 액션은 힌지 액션이 전달하는 모션(MOTION)의 플레인에 따라 분류된다.” 12-24 옛 3단원에 없던 10-10-0 GENERAL(p.439)·10-10-D(p.443)·10-10-E(p.444)까지 원문 전체 수록."
        },
        {
          "n": "원문 표기 주의",
          "t": "p.440·p.441·p.442 “접자”(힌지 대신) · p.442 “페닝-휠” · “느낌은 변경은 변경하지 않는다” · “에션”(액션 대신) · 캡션 “10-10-C. Angle Hinge.”",
          "d": "원문은 힌지를 “접자”로 인쇄(p.440·p.441·p.442). p.442 “페닝-휠” · “느낌은 변경은 변경하지 않는다”(중복) · “에션”. 본문 헤딩 “ANGLED HINGE ACTION” vs 사진 라벨 “10-10-C. Angle Hinge.”. 원본 스캔이 410×512로 작아 코드 뒤 구두점은 마침표로 통일."
        }
      ],
      "formula": "10-10-0 GENERAL → 10-10-A HORIZONTAL (ONLY)(Closing Only · 겉 Full Roll/느낌 Roll) → 10-10-B VERTICAL (ONLY)(laying back only · 겉 No Roll/느낌 Reverse Roll · DUAL VERTICAL의 기초) → 10-10-C ANGLED(Closing and Layback · 겉 Half Roll/느낌 No Roll · Hitting 10-19-A 단순화 · 슬라이스 성향은 클럽페이스 클로즈) → 10-10-D DUAL HORIZONTAL → 10-10-E DUAL VERTICAL = 힌지 5가지",
      "extra": "Hinge Actions (Full) — p.442 10-10-C “슬라이스 성향은 클럽페이스 클로즈하여 보상해야 한다.” → 슬라이스 증상 연결 · CH 10 빈 구멍 보완 ①(p.438~444) · 12-24 옛 3단원(Hinge Actions 3종)에 없던 10-10-0 GENERAL·10-10-D·10-10-E 포함 원문 전체 · 다음 디바이더 p.445 #01 PRESSURE POINT COMBINATIONS",
      "line": "힌지는 클럽페이스가 임팩트 뒤로 어떻게 움직이느냐예요. 문짝처럼 닫히기만 하면 수평(10-10-A), 시계추처럼 눕기만 하면 수직(10-10-B), 카누 패들처럼 닫히면서 동시에 눕으면 앵글드(10-10-C — 아이언 기본)예요. 경사면 힌지에 수평 힌지를 얹으면 듀얼 호리즌탈(10-10-D), 수직 힌지를 얹으면 듀얼 버티컬(10-10-E)이에요."
    },
    {
      "id": "pressure-points-full",
      "num": "㊱",
      "en": "Pressure Point Combinations — 10-11-0 ~ 10-11-D (10-11 Pressure Point Combinations)",
      "ko": "프레슈어 포인트 조합 전체 · 10-11 · 10-11-0~10-11-D",
      "ref": "CH 10 · p.445~454",
      "label": "Pressure Point Combinations (Full)",
      "summary": "CH 10 PRESSURE POINT COMBINATIONS 전체 보완(10-11 Pressure Point Combinations) — CH 10 빈 구멍 보완 ② · CH 10 보완 완료. 12-24에 먼저 만든 5단원(Pressure Point Locations & Combinations, p.445~451, 표 중심)에 없던 p.452 #07 10-11-0-4 PRESSURE POINT #4 · p.453 #08 10-11-0-5 INTERCHANGEABILITY · p.454 #09 THRUST REGULATION(10-11-A ~ 10-11-D)까지 원문 p.445~454 전체를 코드 그대로 채운 단원이다. p.445 CHAPTER 10 PRESSURE POINT COMBINATIONS 디바이더(PRESSURE POINT LOCATIONS 사진 4컷 캡션: 10-11-0-1 & 2. Pressure Point #1 – Black Arrow. / Pressure Point #2 – White Arrow. · 10-11-0-3 & 4. Pressure Point #3 – White Arrow. / Pressure Point #4 – Black Arrow.) — 불릿 3: “프레슈어 포인트 조합은 사용되는 프레슈어 포인트의 수와 가능한 조합에 따라 분류된다.” / “The Pressure Points are Clubhead Control(1-L-B)에 따라 클럽헤드 제어를 한다.” / “각 포인트, 포인트 조합 또는 변형은 동일한 스트로크에 사용되는 어큐뮬레이터 조합과 조정돼야 한다.” p.446 #01 THRUST 10-11-0 GENERAL(불릿 7개: 같은 불릿 3 + “어큐뮬레이터 #1과 프레슈어 포인트 #3만 사용하는 경우 프레슈어 포인트 #3은 지렛대와 클럽헤드 래그 모두를 구동하여 오른팔 트러스트를 클럽헤드에 전달한다.” “이것은 액슬(Axle) 핸들 특성이 있는 Hitting 절차이다.” “어큐뮬레이터 #2 및 #3(손)이 사용에 있어서, 프레슈어 포인트 #1 및/또는 #4(팔)만이 첫 번째 지렛대를 작동시키며, 원심력이 두 번째 지렛대를 작동시킨다.” “이것은 \"로프(Rope) 핸들\" 특성이 있는 Swinging 절차이다.”) p.447 #02 10-11-0-1 PRESSURE POINT #1: “프레슈어 포인트 #1(사진)은 익스텐서 액션(6-B-1-D)뿐만 아니라 Hitting을 위한 첫 번째 지렛대를 작동하기 위한 어큐뮬레이터 #1의 능동적 파워 패키지 \"직접 드라이브\"이다.” “어큐뮬레이터 #1 및 드라이브 로딩에 의해 로드된다.” “진정한 Swinging 절차에서 오른팔 또는 어큐뮬레이터 #3은 수동적 \"직접 드라이브\"를 한다.” p.448 #03 10-11-0-2 PRESSURE POINT #2: “프레슈어 포인트 #2(흰색 화살표)는 일반적으로 '수동적 클럽헤드 래그'로만 두번째 지렛대를 작동시킨다.” “어큐뮬레이터 #2 및 드래그 로딩에 따라 로드되며 Swinger의 로프 핸들의 절차 적용이다.” p.449 #04 10-11-0-3 PRESSURE POINT #3: “프레슈어 포인트 #3(흰색 화살표)은 두 번째 지렛대를 작동시키는 능동적 또는 수동적(6-C-2-A) 어큐뮬레이터 #1의 간접 구동일 수 있다.” “Hitting에 대한 어큐뮬레이터 #2 및 #3(액슬 핸들)의 적용이며 능동적으로 어큐뮬레이터 #3 및 드래그 로딩에 의해 적용하거나, 또는 능동적인 오른팔(어큐뮬레이터 #1)에 의해 적용된다.” “프레슈어 포인트 #3은 모든 스윙 절차에 대한 감지 및 안내에 사용되며, 그립 타입, 래그 로딩 및 딜리버리 라인 요구 사항에 따라 위치 지정 및 조작이 이루어진다.” “사용되는 래그 로딩(7-19)에 의해 로드된다.” p.450 #05(계속): “Swinging에서는 Standard Wrist Action (10-18-A)을 사용하여 프레슈어 포인트 #3이 탑에서 1/4 바퀴 회선하는 느낌이 들어야 한다.” “단지 로딩 액션(Loading Action)방향 때문에 회전 느낌이 있지만, 실제 움직임은 없다.” “따라서 탑에서 릴리스까지 로딩은 집게 손가락의 첫 번째 너클에 대해 클럽샤프트의 윗면(Top Side)을 맞추어진다.” “Hitting에는 어떤 변화도 없다.” p.451 #06(계속): “어큐뮬레이터 #3에 따라 Standard Wrist Action(10-18-A) 동안에 손목이 버티컬 위치로 다시 \"회전(Swivel)\"하면 프레슈어 포인트 #3가 클럽 샤프트의 옆면(Alt side)에 남아 있으면 \"스트롱\" 위치이다.” “\"클럽 샤프트 윗면(Top)\" 위치에 남겨 두면 Weak Single Action(10-2-A)이 되며 Swinger의 경우 WEAK DOUBLE ACTION(10-2-C)으로 변형이 가능하다.” “두 경우 모두 Single Wrist Action(10-18-C)을 사용하는 Hitter에는 부적절하다.” p.452 #07 10-11-0-4 PRESSURE POINT #4: “프레슈어 포인트 #4(검은색 화살표)는 일반적으로 어큐뮬레이터 #3(6-B-3-0)에 따라 Swinging을 위한 첫 번째 지렛대를 작동하기 위한 어큐뮬레이터 #4의 능동적 직접 구동이다.” “Hitting에서는 드라이브를 사용할 때만 사용되며, 어큐뮬레이터 #4 및 드래그 로딩에 따라 로드된다.” p.453 #08 10-11-0-5 INTERCHANGEABILITY: “어큐뮬레이터는 로딩 절차에서 제대로 분리할 수 없다. 예를 들어 프레슈어 포인트 #3이 프레슈어 포인트 #2 대신 #2 어큐뮬레이터를 구동할 수 있음을 의미한다.” “그러나 어큐뮬레이터 #2의 모션, 구성, 정체성 및 적용은 변경되지 않는다.” “#2 프레슈어 포인트 대신 #3 프레슈어 포인트가 사용되어 작동되는 것만 변경된다.” p.454 #09 THRUST REGULATION: 10-11-A ONE POINT VARIATIONS(“단일 포인트 적용은 4개만 있을 수 있다.” 1. #1 · 2. #2 · 3. #3 · 4. #4) · 10-11-B TWO POINT COMBINATIONS(“다음과 같은 두 가지 포인트 조합이 가능하다.” 6개: #1-#2 · #1-#3 · #1-#4 · #2-#3 · #2-#4 · #3-#4) · 10-11-C THREE POINT COMBINATIONS(“세 가지 포인트 조합이 가능하다.” 4개: #1 #2 #3 · #1 #2 #4 · #1 #3 #4 · #2 #3 #4) · 10-11-D FOUR POINT COMBINATION(“4가지 포인트가 모두 사용되며 일반적인 적용에 사용된다.”) p.455부터 CHAPTER 10 PIVOT 디바이더(7단원 Pivot으로 이미 커버) — CH 10 빈 구멍 보완 ① HINGE ACTIONS(35단원) + ② PRESSURE POINT COMBINATIONS(36단원) 완료.",
      "keys": [
        {
          "n": "10-11-0",
          "t": "GENERAL — 프레슈어 포인트 조합은 사용되는 프레슈어 포인트의 수와 가능한 조합에 따라 분류 · The Pressure Points are Clubhead Control(1-L-B) · 같은 스트로크의 어큐뮬레이터 조합과 조정",
          "d": "프레슈어 포인트 조합은 사용되는 프레슈어 포인트의 수와 가능한 조합에 따라 분류된다. The Pressure Points are Clubhead Control(1-L-B)에 따라 클럽헤드 제어를 한다. 각 포인트, 포인트 조합 또는 변형은 동일한 스트로크에 사용되는 어큐뮬레이터 조합과 조정돼야 한다. 배너 THRUST / 10-11-0. GENERAL."
        },
        {
          "n": "액슬 핸들 (Hitting)",
          "t": "액슬(Axle) 핸들 — 어큐뮬레이터 #1 + PP#3 → PP#3이 지렛대와 클럽헤드 래그 모두를 구동 → 오른팔 트러스트를 클럽헤드에 전달",
          "d": "어큐뮬레이터 #1과 프레슈어 포인트 #3만 사용하는 경우 프레슈어 포인트 #3은 지렛대와 클럽헤드 래그 모두를 구동하여 오른팔 트러스트를 클럽헤드에 전달한다. 이것은 액슬(Axle) 핸들 특성이 있는 Hitting 절차이다."
        },
        {
          "n": "로프 핸들 (Swinging)",
          "t": "\"로프(Rope) 핸들\" — 어큐뮬레이터 #2 및 #3(손) → PP#1 및/또는 #4(팔)만 첫 번째 지렛대 작동 → 원심력이 두 번째 지렛대 작동",
          "d": "어큐뮬레이터 #2 및 #3(손)이 사용에 있어서, 프레슈어 포인트 #1 및/또는 #4(팔)만이 첫 번째 지렛대를 작동시키며, 원심력이 두 번째 지렛대를 작동시킨다. 이것은 \"로프(Rope) 핸들\" 특성이 있는 Swinging 절차이다."
        },
        {
          "n": "10-11-0-1",
          "t": "PRESSURE POINT #1 — 익스텐서 액션(6-B-1-D)뿐 아니라 어큐뮬레이터 #1의 능동적 파워 패키지 \"직접 드라이브\" · 어큐뮬레이터 #1·드라이브 로딩으로 로드 · 진정한 Swinging은 오른팔·#3이 수동적",
          "d": "프레슈어 포인트 #1(사진)은 익스텐서 액션(6-B-1-D)뿐만 아니라 Hitting을 위한 첫 번째 지렛대를 작동하기 위한 어큐뮬레이터 #1의 능동적 파워 패키지 \"직접 드라이브\"이다. 어큐뮬레이터 #1 및 드라이브 로딩에 의해 로드된다. 진정한 Swinging 절차에서 오른팔 또는 어큐뮬레이터 #3은 수동적 \"직접 드라이브\"를 한다. 사진 캡션 10-11-0-1 & 2. Pressure Point #1 – Black Arrow."
        },
        {
          "n": "10-11-0-2",
          "t": "PRESSURE POINT #2 — '수동적 클럽헤드 래그'로만 두번째 지렛대를 작동 · 어큐뮬레이터 #2 및 드래그 로딩 · Swinger의 로프 핸들 절차 적용",
          "d": "프레슈어 포인트 #2(흰색 화살표)는 일반적으로 '수동적 클럽헤드 래그'로만 두번째 지렛대를 작동시킨다. 어큐뮬레이터 #2 및 드래그 로딩에 따라 로드되며 Swinger의 로프 핸들의 절차 적용이다."
        },
        {
          "n": "10-11-0-3",
          "t": "PRESSURE POINT #3 — 두 번째 지렛대를 작동시키는 어큐뮬레이터 #1의 간접 구동(능동 또는 수동 · 6-C-2-A) · 모든 스윙 절차의 감지 및 안내 · 래그 로딩(7-19)으로 로드",
          "d": "프레슈어 포인트 #3(흰색 화살표)은 두 번째 지렛대를 작동시키는 능동적 또는 수동적(6-C-2-A) 어큐뮬레이터 #1의 간접 구동일 수 있다. Hitting에 대한 어큐뮬레이터 #2 및 #3(액슬 핸들)의 적용이며 능동적으로 어큐뮬레이터 #3 및 드래그 로딩에 의해 적용하거나, 또는 능동적인 오른팔(어큐뮬레이터 #1)에 의해 적용된다. 프레슈어 포인트 #3은 모든 스윙 절차에 대한 감지 및 안내에 사용되며, 그립 타입, 래그 로딩 및 딜리버리 라인 요구 사항에 따라 위치 지정 및 조작이 이루어진다. 사용되는 래그 로딩(7-19)에 의해 로드된다."
        },
        {
          "n": "PP#3 스트롱 · 1/4 바퀴",
          "t": "PP#3 1/4 바퀴 “회선하는”(원문) 느낌 · “스트롱” 위치 — Swinging Standard Wrist Action (10-18-A) · 실제 움직임은 없음 · 옆면(Alt side)=“스트롱” / 윗면(Top)=Weak Single Action(10-2-A) · Swinger WEAK DOUBLE ACTION(10-2-C) · Hitter엔 부적절",
          "d": "Swinging에서는 Standard Wrist Action (10-18-A)을 사용하여 프레슈어 포인트 #3이 탑에서 1/4 바퀴 회선하는 느낌이 들어야 한다. 단지 로딩 액션(Loading Action)방향 때문에 회전 느낌이 있지만, 실제 움직임은 없다. 따라서 탑에서 릴리스까지 로딩은 집게 손가락의 첫 번째 너클에 대해 클럽샤프트의 윗면(Top Side)을 맞추어진다. Hitting에는 어떤 변화도 없다. 어큐뮬레이터 #3에 따라 Standard Wrist Action(10-18-A) 동안에 손목이 버티컬 위치로 다시 \"회전(Swivel)\"하면 프레슈어 포인트 #3가 클럽 샤프트의 옆면(Alt side)에 남아 있으면 \"스트롱\" 위치이다. \"클럽 샤프트 윗면(Top)\" 위치에 남겨 두면 Weak Single Action(10-2-A)이 되며 Swinger의 경우 WEAK DOUBLE ACTION(10-2-C)으로 변형이 가능하다. 두 경우 모두 Single Wrist Action(10-18-C)을 사용하는 Hitter에는 부적절하다."
        },
        {
          "n": "10-11-0-4",
          "t": "PRESSURE POINT #4 — 어큐뮬레이터 #3(6-B-3-0)에 따라 Swinging을 위한 첫 번째 지렛대를 작동하기 위한 어큐뮬레이터 #4의 능동적 직접 구동 · Hitting에서는 드라이브를 사용할 때만 · 어큐뮬레이터 #4 + 드래그 로딩",
          "d": "프레슈어 포인트 #4(검은색 화살표)는 일반적으로 어큐뮬레이터 #3(6-B-3-0)에 따라 Swinging을 위한 첫 번째 지렛대를 작동하기 위한 어큐뮬레이터 #4의 능동적 직접 구동이다. Hitting에서는 드라이브를 사용할 때만 사용되며, 어큐뮬레이터 #4 및 드래그 로딩에 따라 로드된다."
        },
        {
          "n": "10-11-0-5",
          "t": "INTERCHANGEABILITY — 어큐뮬레이터는 로딩 절차에서 제대로 분리할 수 없다 · PP#3이 PP#2 대신 #2 어큐뮬레이터를 구동할 수 있다 · 어큐뮬레이터 #2의 모션·구성·정체성·적용은 변경되지 않는다",
          "d": "어큐뮬레이터는 로딩 절차에서 제대로 분리할 수 없다. 예를 들어 프레슈어 포인트 #3이 프레슈어 포인트 #2 대신 #2 어큐뮬레이터를 구동할 수 있음을 의미한다. 그러나 어큐뮬레이터 #2의 모션, 구성, 정체성 및 적용은 변경되지 않는다. #2 프레슈어 포인트 대신 #3 프레슈어 포인트가 사용되어 작동되는 것만 변경된다."
        },
        {
          "n": "10-11-A ~ D",
          "t": "THRUST REGULATION — 10-11-A ONE POINT VARIATIONS 4개 · 10-11-B TWO POINT COMBINATIONS 6개 · 10-11-C THREE POINT COMBINATIONS 4개 · 10-11-D FOUR POINT COMBINATION 1개",
          "d": "10-11-A: 단일 포인트 적용은 4개만 있을 수 있다 — 1. #1 · 2. #2 · 3. #3 · 4. #4. 10-11-B: 다음과 같은 두 가지 포인트 조합이 가능하다 — 1. #1-#2 · 2. #1-#3 · 3. #1-#4 · 4. #2-#3 · 5. #2-#4 · 6. #3-#4. 10-11-C: 세 가지 포인트 조합이 가능하다 — 1. #1 #2 #3 · 2. #1 #2 #4 · 3. #1 #3 #4 · 4. #2 #3 #4. 10-11-D: 4가지 포인트가 모두 사용되며 일반적인 적용에 사용된다."
        },
        {
          "n": "원문 표기 주의",
          "t": "p.450 “회선하는” · p.448 “두번째” · p.450 “집게 손가락” · p.451 “클럽 샤프트” · p.454 “두 가지 포인트 조합”·“세 가지 포인트 조합” · 사진 캡션 10-11-0-1 & 2 / 10-11-0-3 & 4",
          "d": "원문은 p.450 “회선하는”(회전 대신), p.448 “두번째”, p.450 “집게 손가락”, p.451 “클럽 샤프트”, p.454 10-11-B “두 가지 포인트 조합”·10-11-C “세 가지 포인트 조합”으로 인쇄. 사진 캡션: 10-11-0-1 & 2. Pressure Point #1 – Black Arrow. / Pressure Point #2 – White Arrow. · 10-11-0-3 & 4. Pressure Point #3 – White Arrow. / Pressure Point #4 – Black Arrow. 원본 스캔 410×512라 코드 뒤 구두점은 마침표로 통일."
        }
      ],
      "formula": "10-11-0 GENERAL → 10-11-0-1 PP#1(익스텐서 액션 6-B-1-D · 어큐뮬레이터 #1 \"직접 드라이브\" · Hitting) → 10-11-0-2 PP#2('수동적 클럽헤드 래그' · 어큐뮬레이터 #2 · Swinging) → 10-11-0-3 PP#3(간접 구동 6-C-2-A · 감지·안내 · 1/4 바퀴 회선 · 스트롱/Weak Single 10-2-A · WEAK DOUBLE 10-2-C · 래그 로딩 7-19) → 10-11-0-4 PP#4(어큐뮬레이터 #3 6-B-3-0 · Swinging 첫 지렛대 · Hitting은 드라이브 때만) → 10-11-0-5 INTERCHANGEABILITY → 10-11-A 4 · 10-11-B 6 · 10-11-C 4 · 10-11-D 1",
      "extra": "Pressure Point Combinations (Full) — CH 10 빈 구멍 보완 ② · CH 10 보완 완료(p.445~454) · 12-24 5단원(Pressure Point Locations & Combinations, p.445~451, 표 중심)에 없던 p.452 #07 10-11-0-4 PRESSURE POINT #4 · p.453 #08 10-11-0-5 INTERCHANGEABILITY · p.454 #09 10-11-A~D THRUST REGULATION 포함 원문 전체 · 원문에 특정 미스샷 직접 언급 문장 없어 증상 연결 없음 · 다음 p.455 CHAPTER 10 PIVOT 디바이더(7단원 Pivot으로 이미 커버)",
      "line": "프레슈어 포인트는 클럽헤드를 느끼고 조종하는 4개 압력점이에요. 오른손바닥으로 직접 밀면 PP#1(히팅), 왼손 마지막 세 손가락으로 끌면 PP#2(스윙), 오른손 검지 첫마디로 래그를 느끼면 PP#3(모든 스윙의 센서), 왼팔 상단이 몸통과 이어지면 PP#4(스윙의 첫 지렛대)예요."
    },
    {
      "id": "preface",
      "num": "㊲",
      "en": "Preface — Star System Triad (#01 ~ #08 전체)",
      "ko": "PREFACE 전체 · #01~#08 · 옮긴이 머리말·표지 포함",
      "ref": "PREFACE · p.1~12",
      "label": "Preface",
      "summary": "TGM 7판 PREFACE 전체(p.1~12 · #01~#08 · 앞 36단원이 다루지 않았던 p.1~2 옮긴이 머리말·p.3 스터디 표지까지 포함). p.4 PREFACE 표지: “골핑머신은 Star System Triad를 통해 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전을 추구한다”. p.5 #01: “문이나 우주에서 온 외계인은 다른 절차가 필요할 수 있지만 사람 모양의 골퍼에게는 \"하나의 스윙\"만 있다.” “골핑머신의 골프 스트로크는 기하학과 물리학을 기반으로 한다.” “골프 스트로크는 기하학으로만 과학적으로 설명될 수 있다.” p.6 #02: “Feel에서 Mechanics보다는 Mechanics에서 Feel을 배워야 한다.” “\"Alignment Golf\"는 Mechanics의 Feel이다.” “느낌이 느껴야 할 관계를 알지 못한다면, 부정확한 느낌은 스윙을 쉽게 하게 할 수 있지만 아무것도 보장하지 않는다.” “기하학을 기반으로 한 \"정렬 활용\"은 “필수적 절대값”을 제공하며 골프 스트로크에서 \"응용 절차\"는 \"선택적 유연성\"을 제공한다.” p.7 #03: “Alignment Golf는 Position Golf를 압도한다.” “따라서 가능한 한 빨리 \"포지션 절차\"를 \"정렬 절차\"로 전환해야 한다.” “퍼펙트한 골프 스트로크에 대해서는 걱정하지 않아도 된다.” “무수히 많은 정밀 패턴이 있으며 선호하는 스트로크에 적합한 정확한 정렬 및 관계가 있다.” p.8 #04: “첫 번째 정렬은 The Flat Left Wrist이다.” “플랫한 왼 손목은 골프의 필수 요소이다(2-0).” “플랫한 왼 손목의 이해 없는 많은 정보는 더 많은 혼란을 의미한다.” “이 책에는 많은 정보가 있으며 누군가에게 필요하지 않은 정보는 없다.” “골핑머신은 \"MY Way\" 절차는 지원할 수 있지만 \"THE Way\" 이론은 지원하지 않는다.” p.9 #05: “골프 스트로크는 원의 기하학과 회전 물리학의 두 가지로 구성되어 있다.” “골프 스트로크는 Hitting과 Swinging 두 개뿐이다.” “기하학은 둘 다 동일하며 모든 클럽과 패턴에 대해서도 동일하다.” p.10 #06: “Hitting의 물리학은 근육 트러스트(Thrust)이고 Swinging의 물리학은 원심력이다.” “여기서 \"Motion\"은 기하학이고 \"Action\"은 물리학이다.” “Hitting과 Swinging은 똑같이 효율적이다. 강하면-Hit, 빠르면-Swing.” “둘 중 하나를 수행하거나 둘 다 수행할 수 있다.” p.11 #07: “원의 기하학에 대한 정의에는 사실과 착시, 시각 및 감각이라는 두 가지 측면이 있다.” “사실을 이해하면 착시의 오해를 범출 뿐만 아니라 활용할 수도 있다.” “회전 물리학 정의는 \"골프 법칙\"을 명시하지 않는다.” “단지 매일 사용하는 단순하고 보편적인 포스(힘)의 법칙과 모션의 법칙을 따르는 것이다.” “물리학은 단지 사물을 \"마치\"인 것처럼 관찰하는 것이다.” p.12 #08: “골핑머신은 STAR SYSTEM TRIAD을 통해 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전을 추구한다.” + 노란 형광펜 3줄 — “Three Stations를 통해 (어드레스, 탑, 피니시)” “Three Function을 적용하는 (클럽헤드, 클럽샤프트, 클럽페이스 제어)” “Three Imperatives를 갖아야 한다. (클럽헤드는 프레슈어 포인트가 제어하고 클럽 샤프트는 경사면이 제어하고, 클럽페이스는 플랫한 왼 손목이 제어한다)” “이 시스템이 골프 스트로크에 적용되면 당신이 항상 해야 한다고 생각했던 것을 실제로 하고 있다는 것을 깨닫게 될 것이다.” p.1~3: 옮긴이 머리말(김태헌 · TGMer) — “골프를 감이 아닌 과학적인 근거(기하학, 물리학)에 설명” · “타이레놀처럼 골프에 문제가 있을 때 옆에 두고 평생을 봐야 할 바이블” · “Alignments are Forever!!” · p.3 표지 「골핑머신 스터디 — STAR SYSTEM TRIAD」. p.13은 CHAPTER 1 THE MACHINE CONCEPT 디바이더(다음 단원).",
      "keys": [
        {
          "n": "#01 하나의 스윙",
          "t": "하나의 스윙 — 사람 모양의 골퍼에게는 \"하나의 스윙\"만 있다 · 골프 스트로크는 기하학과 물리학을 기반 · 기하학으로만 과학적으로 설명",
          "d": "문이나 우주에서 온 외계인은 다른 절차가 필요할 수 있지만 사람 모양의 골퍼에게는 \"하나의 스윙\"만 있다. 골핑머신의 골프 스트로크는 기하학과 물리학을 기반으로 한다. 골프 스트로크는 기하학으로만 과학적으로 설명될 수 있다."
        },
        {
          "n": "#02 Mechanics→Feel",
          "t": "Mechanics에서 Feel을 배워야 한다 — \"Alignment Golf\"는 Mechanics의 Feel · \"정렬 활용\"=“필수적 절대값” · \"응용 절차\"=\"선택적 유연성\"",
          "d": "Feel에서 Mechanics보다는 Mechanics에서 Feel을 배워야 한다. \"Alignment Golf\"는 Mechanics의 Feel이다. 느낌이 느껴야 할 관계를 알지 못한다면, 부정확한 느낌은 스윙을 쉽게 하게 할 수 있지만 아무것도 보장하지 않는다. 기하학을 기반으로 한 \"정렬 활용\"은 “필수적 절대값”을 제공하며 골프 스트로크에서 \"응용 절차\"는 \"선택적 유연성\"을 제공한다."
        },
        {
          "n": "#03 Alignment Golf",
          "t": "Alignment Golf는 Position Golf를 압도한다 — \"포지션 절차\"→\"정렬 절차\" · 퍼펙트한 스트로크 · 정밀 패턴과 정확한 정렬 및 관계",
          "d": "Alignment Golf는 Position Golf를 압도한다. 따라서 가능한 한 빨리 \"포지션 절차\"를 \"정렬 절차\"로 전환해야 한다. 퍼펙트한 골프 스트로크에 대해서는 걱정하지 않아도 된다. 무수히 많은 정밀 패턴이 있으며 선호하는 스트로크에 적합한 정확한 정렬 및 관계가 있다."
        },
        {
          "n": "#04 The Flat Left Wrist",
          "t": "The Flat Left Wrist — 첫 번째 정렬 · 골프의 필수 요소(2-0) · \"MY Way\" 절차는 지원 · \"THE Way\" 이론은 지원하지 않는다",
          "d": "첫 번째 정렬은 The Flat Left Wrist이다. 플랫한 왼 손목은 골프의 필수 요소이다(2-0). 플랫한 왼 손목의 이해 없는 많은 정보는 더 많은 혼란을 의미한다. 이 책에는 많은 정보가 있으며 누군가에게 필요하지 않은 정보는 없다. 골핑머신은 \"MY Way\" 절차는 지원할 수 있지만 \"THE Way\" 이론은 지원하지 않는다."
        },
        {
          "n": "#05 기하학+회전 물리학",
          "t": "원의 기하학과 회전 물리학 — 골프 스트로크는 Hitting과 Swinging 두 개뿐 · 기하학은 둘 다 동일",
          "d": "골프 스트로크는 원의 기하학과 회전 물리학의 두 가지로 구성되어 있다. 골프 스트로크는 Hitting과 Swinging 두 개뿐이다. 기하학은 둘 다 동일하며 모든 클럽과 패턴에 대해서도 동일하다."
        },
        {
          "n": "#06 Thrust · 원심력",
          "t": "Hitting=근육 트러스트(Thrust) · Swinging=원심력 — \"Motion\"=기하학 · \"Action\"=물리학 · 강하면-Hit, 빠르면-Swing",
          "d": "Hitting의 물리학은 근육 트러스트(Thrust)이고 Swinging의 물리학은 원심력이다. 여기서 \"Motion\"은 기하학이고 \"Action\"은 물리학이다. Hitting과 Swinging은 똑같이 효율적이다. 강하면-Hit, 빠르면-Swing. 둘 중 하나를 수행하거나 둘 다 수행할 수 있다."
        },
        {
          "n": "#07 사실과 착시",
          "t": "사실과 착시 — \"골프 법칙\"을 명시하지 않는다 · 포스(힘)의 법칙과 모션의 법칙 · 물리학은 \"마치\"인 것처럼 관찰 · 원문 “범출”",
          "d": "원의 기하학에 대한 정의에는 사실과 착시, 시각 및 감각이라는 두 가지 측면이 있다. 사실을 이해하면 착시의 오해를 범출 뿐만 아니라 활용할 수도 있다. 회전 물리학 정의는 \"골프 법칙\"을 명시하지 않는다. 단지 매일 사용하는 단순하고 보편적인 포스(힘)의 법칙과 모션의 법칙을 따르는 것이다. 물리학은 단지 사물을 \"마치\"인 것처럼 관찰하는 것이다."
        },
        {
          "n": "#08 STAR SYSTEM TRIAD",
          "t": "STAR SYSTEM TRIAD — 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전 · Three Stations · Three Function · Three Imperatives",
          "d": "골핑머신은 STAR SYSTEM TRIAD을 통해 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전을 추구한다. Three Stations를 통해 (어드레스, 탑, 피니시) · Three Function을 적용하는 (클럽헤드, 클럽샤프트, 클럽페이스 제어) · Three Imperatives를 갖아야 한다. (클럽헤드는 프레슈어 포인트가 제어하고 클럽 샤프트는 경사면이 제어하고, 클럽페이스는 플랫한 왼 손목이 제어한다) 이 시스템이 골프 스트로크에 적용되면 당신이 항상 해야 한다고 생각했던 것을 실제로 하고 있다는 것을 깨닫게 될 것이다."
        },
        {
          "n": "Three Stations · Function · Imperatives",
          "t": "STAR SYSTEM TRIAD 3요소 — Three Stations(어드레스·탑·피니시) · Three Function(클럽헤드·클럽샤프트·클럽페이스 제어) · Three Imperatives(클럽헤드는 프레슈어 포인트 · 클럽 샤프트는 경사면 · 클럽페이스는 플랫한 왼 손목)",
          "d": "Three Stations를 통해 (어드레스, 탑, 피니시). Three Function을 적용하는 (클럽헤드, 클럽샤프트, 클럽페이스 제어) — 원문 단수 “Function”. Three Imperatives를 갖아야 한다. (클럽헤드는 프레슈어 포인트가 제어하고 클럽 샤프트는 경사면이 제어하고, 클럽페이스는 플랫한 왼 손목이 제어한다)"
        },
        {
          "n": "옮긴이 머리말 (김태헌)",
          "t": "옮긴이 머리말 (김태헌 · TGMer) — 골프를 감이 아닌 과학적인 근거(기하학, 물리학)에 설명 · 타이레놀처럼 골프에 문제가 있을 때 옆에 두고 평생을 봐야 할 바이블 · Alignments are Forever!!",
          "d": "제가 골핑머신을 처음 접한 시기는 2000년대 초반인 거 같습니다. 원발로 백 스트로크를 했던 저에게 원발은 단지 그네처럼 스윙하고 오른팔이 파워를 공급한다는 내용이 너무나 충격적이었고(1-F) 힌지 모션(액션)에 의해 클럽페이스가 제어된다는 사실 또한 너무나 충격적이었습니다. … 골프를 감이 아닌 과학적인 근거(기하학, 물리학)에 설명하고 있다는 것에 매료됐습니다. … 골핑머신은 마치 타이레놀처럼 골프에 문제가 있을 때 옆에 두고 평생을 봐야 할 바이블입니다. … Alignments are Forever!! 시골 흔구석에서 골핑머신에 미쳐있는 엄원한 TGMer 김태헌 올림."
        },
        {
          "n": "원문 표기 주의",
          "t": "p.12 “Three Function” · “Three Imperatives를 갖아야 한다” · “클럽 샤프트” · p.11 “범출” · p.2 “흔구석(오창)”·“엄원한 TGMer” · p.4 소문자 vs p.12 대문자",
          "d": "원문 표기 그대로: p.12 “Three Function”(단수) · “Three Imperatives를 갖아야 한다” · 작은 글씨 “클럽 샤프트”(띄어쓰기) · p.11 “범출” · p.2 “흔구석(오창)”·“엄원한 TGMer” · p.1 “2000년대 초반” · p.4 “Star System Triad”(소문자) vs p.12 “STAR SYSTEM TRIAD” · p.3 “발전” vs p.4 “진전”."
        }
      ],
      "formula": "#01 하나의 스윙 → #02 Mechanics에서 Feel → #03 Alignment Golf > Position Golf → #04 The Flat Left Wrist → #05 원의 기하학+회전 물리학(Hitting·Swinging) → #06 Thrust vs 원심력 → #07 사실과 착시 → #08 STAR SYSTEM TRIAD(Three Stations · Three Function · Three Imperatives)",
      "extra": "Preface — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · TGM 7판 PREFACE 전체(p.1~12 · #01~#08) · 표지·옮긴이 머리말 p.1~3 포함(앞 36단원이 다루지 않았던 페이지) · p.13 CHAPTER 1 THE MACHINE CONCEPT 디바이더(다음 단원 CH 1 p.13~59)",
      "line": "골프는 느낌이 아니라 기하학(정렬)과 물리학(힘)이에요. 어드레스·탑·피니시 세 지점(Three Stations)을 지나며 클럽헤드·샤프트·페이스를 제어하고(Three Function), 클럽헤드는 프레슈어 포인트·샤프트는 경사면·페이스는 평평한 왼손목이 맡아요(Three Imperatives). 힘 있게 치면 Hit, 빠르게 채면 Swing이에요."
    },
    {
      "id": "ch1-part1",
      "num": "㊳",
      "en": "The Machine Concept (1) — #01 ~ #09 (p.13~22)",
      "ko": "CH 1 첫 묶음 · #01~#09 · 머신 개념·세 가지 기능",
      "ref": "CH 1 · p.13~22",
      "label": "Machine Concept (1)",
      "summary": "TGM 7판 CH 1 THE MACHINE CONCEPT (1) 첫 묶음(p.13~22 · #01~#09) — 골프 스트로크는 경사면에서 작동하는 앵귤러 모션(2-K)의 힌지 액션(2-G)에 의해 만들어져야 한다(p.13 디바이더 · p.22 #09). p.14 #01: “기술에 대해 아무리 무지해도 선수들이 티에서 홀컵까지 플레이를 마치는 것을 막을 수 없다는 점에서 골프는 쉬운 게임이다.” “하지만 골프 스트로크는 상당히 복잡한 정밀도를 요구하기 때문에 완벽함을 얻을 수 없다는 점에서는 매우 어려운 게임이다.” “골프 스트로크에 필요한 원리를 이해한다면 골프는 시간이 지남에 따라 쉬운 단계로 이루어질 수 있다.” p.15 #02: “골프 스트로크의 모든 법칙(포스와 모션, 기하학 및 물리학 등)은 Isaac Newton 시대부터 알려져 왔다.” “하지만 다수의 많은 교습가, 플레이어들은 이러한 법칙을 적용하지 않는다.” “법칙은 원칙의 방식(Modus Operandi)이라 변경할 수 없으며 명확한 원리에 대한 이해만이 정확한 적용을 만들 수 있다.” “복잡한 것을 정확성 없이 단순화하면 정보에 대한 누락이 생겨 체계화하기 어려워 복잡성이 증가한다.” p.16 #03: “무지한 골프의 단순화는 단순하게 만드는 것이 아니라 불완전하고 비효율적으로 만들어 골프를 어렵고 실망스럽고 화가 나게 할 수 있다.” “플레인 기하학의 모양과 선은 플레인, 평행, 수평, 수직, 직선, 온 플레인 또는 중심에 있는 선과의 관계이다.” “기하학을 통해 정밀도를 확인할 수 있으며 시각적으로 확인할 수 있어서 정렬에 활용하면 많은 이점을 얻을 수 있다.” p.17 #04: “과학적으로 골프에 접근하면 골프 게임의 미스테리는 사라지며 교육받은 손의 이해 없이 중간 어딘가에서 골프에 접근하게 되면 골프 스트로크에 더 많은 혼란을 만들 수 있다.” “플레이어의 기술 향상을 위한 오차를 줄이는 기하학, 구조, 포스, 모션 등의 법칙을 올바르게 적용하는 것이 매우 중요하다.” “단지 볼을 치는 것은 골프에서 가장 쉬운 부분이며 효과적으로 볼을 치는 것이 어려운 것이다.” p.18 #05 FIRST STEPS / RIGHT ARM OR LEFT: “오른팔의 움직임이 이해되면 골프 메카닉의 “미스터리”가 사라진다.” “능동적이든 수동적이든 왼팔은 항상 스윙(SWINGING)하고 오른 팔뚝은 항상 능력 공급(DRIVING) 하는 것을 이해하면서 “Hitters”와 “Swingers”의 차이점은 구분해야 한다.” “양팔로 클럽을 “Swing” 할 수 있지만 실제로는 오른팔만 “Hit” 할 수 있다.” “오른팔과 오른 어깨만이 “Push” 위치에 있으며 스트로크의 다른 모든 것은 “Pulls”이다.” p.19 #06 SAMENESSES / BASICS: “제어할 스트로크의 24개 구성요소를 스트로크 패턴에 정확하고 동일하게 적용하기 힘들다는 점에서 엄청난 어려움을 있을 수 있지만 '엔지니어링' 시스템이 없는 '느낌' 시스템은 정확하지 않다.” “'엔지니어링' 시스템은 구성요소를 분리 및 조정하고 '느낌' 시스템은 식별 가능한 감각으로 변환 시킨다.” “기하학적으로 지향된 선형 포스의 스타 시스템 (The Star System of Geometrically Oriented Linear Force.)” p.20 #07 THE MACHINE / THE MACHINE CONCEPT: “우리 몸은 기계(머신)처럼 움직일 수 있다.” “왼 어깨를 어깨가 아닌 힌지로 배열해야 하며 오른팔은 능력을 공급하는 피스톤으로 생각해야 한다. 손은 수직 및 회전 모션을 위한 양방향 파워를 작동하는 조정 가능한 클램프이다.” “왼 손목은 힌지 핀으로 고정되어 있어 손목 콕(Wrist Cock)은 허용되지만 벤드(Bend)는 허용되지 않는다.” p.21 #08: “머신에는 세 가지 기능(Function)은 A. 클럽 샤프트 B. 클럽헤드 및 C. 클럽페이스를 제어하는 것이다.” “A. The Inclined Plane is Clubshaft Control. B. The Pressure Points are Clubhead Control. C. The Left Wrist is Clubface Control.” p.22 #09: “가장 긴 드라이브에서 가장 짧은 피트까지 모든 기계적, 기하학적인 올바른 골프 스트로크 특성을 이해하려면 스케치1-L을 사용해야 한다.” “골프 스트로크에 필요한 모든 것을 쉽게 이해할 수 있는 세 가지 기본 개념을 기반으로 이 시스템이 만들어졌다.” “경사면에서 작동하는 앵귤러 모션(2-K)의 힌지 액션(2-G).” p.23은 다음 섹션 THE MACHINE CONCEPT 디바이더 — 다음 단원은 CH 1 (2) p.23~30.",
      "keys": [
        {
          "n": "p.13 디바이더 · 앵귤러 모션(2-K)·힌지 액션(2-G)",
          "t": "앵귤러 모션(2-K)의 힌지 액션(2-G) — 경사면에서 작동하는 앵귤러 모션(2-K)의 힌지 액션(2-G)에 의해 골프 스트로크가 만들어져야 한다 (p.13 디바이더 · p.22 #09)",
          "d": "골프 스트로크는 경사면에서 작동하는 앵귤러 모션(2-K)의 힌지 액션(2-G)에 의해 만들어져야 한다. — p.13 CHAPTER 1 THE MACHINE CONCEPT 디바이더 첫 문장(도해 라벨 INCLINED PLANE · ANGLED HINGE PIN · HORIZONTAL HINGE PIN · FLIGHT LINE · PLANE LINE · STANCE LINE · CLUBFACE-SEPARATION ALIGNMENT). p.22 #09 끝 문장: “경사면에서 작동하는 앵귤러 모션(2-K)의 힌지 액션(2-G).”"
        },
        {
          "n": "#01 쉬운 게임·어려운 게임",
          "t": "#01 골프는 쉬운 게임이자 매우 어려운 게임 — 기술에 무지해도 티→홀컵 플레이를 막을 수 없다 · 복잡한 정밀도 요구로 완벽함을 얻을 수 없다 · 원리를 이해하면 시간이 지남에 따라 쉬운 단계로",
          "d": "기술에 대해 아무리 무지해도 선수들이 티에서 홀컵까지 플레이를 마치는 것을 막을 수 없다는 점에서 골프는 쉬운 게임이다. 하지만 골프 스트로크는 상당히 복잡한 정밀도를 요구하기 때문에 완벽함을 얻을 수 없다는 점에서는 매우 어려운 게임이다. 골프 스트로크에 필요한 원리를 이해한다면 골프는 시간이 지남에 따라 쉬운 단계로 이루어질 수 있다."
        },
        {
          "n": "#02 법칙은 Isaac Newton 시대부터",
          "t": "#02 법칙은 Isaac Newton 시대부터 알려져 왔다 — 포스와 모션·기하학·물리학 · 법칙은 원칙의 방식(Modus Operandi)이라 변경할 수 없다 · 정확성 없이 단순화하면 누락→복잡성 증가",
          "d": "골프 스트로크의 모든 법칙(포스와 모션, 기하학 및 물리학 등)은 Isaac Newton 시대부터 알려져 왔다. 하지만 다수의 많은 교습가, 플레이어들은 이러한 법칙을 적용하지 않는다. 하지만 누구도 이 법칙에서 면제될 수 없다. 법칙은 원칙의 방식(Modus Operandi)이라 변경할 수 없으며 명확한 원리에 대한 이해만이 정확한 적용을 만들 수 있다. 복잡한 것을 정확성 없이 단순화하면 정보에 대한 누락이 생겨 체계화하기 어려워 복잡성이 증가한다."
        },
        {
          "n": "#03 무지한 골프의 단순화",
          "t": "#03 무지한 골프의 단순화 — 불완전하고 비효율적으로 만들어 골프를 어렵고 실망스럽고 화가 나게 · 플레인 기하학의 모양과 선 · 기하학으로 정밀도 확인 → 정렬에 활용",
          "d": "무지한 골프의 단순화는 단순하게 만드는 것이 아니라 불완전하고 비효율적으로 만들어 골프를 어렵고 실망스럽고 화가 나게 할 수 있다. 플레인 기하학의 모양과 선은 플레인, 평행, 수평, 수직, 직선, 온 플레인 또는 중심에 있는 선과의 관계이다. 기하학을 통해 정밀도를 확인할 수 있으며 시각적으로 확인할 수 있어서 정렬에 활용하면 많은 이점을 얻을 수 있다."
        },
        {
          "n": "#04 과학적으로 접근",
          "t": "#04 과학적으로 접근하면 미스테리는 사라진다 — 교육받은 손의 이해 없이 중간 어딘가에서 접근하면 더 많은 혼란 · 오차를 줄이는 기하학·구조·포스·모션 법칙 · 볼을 치는 건 가장 쉬운 부분, 효과적으로 치는 것이 어렵다",
          "d": "과학적으로 골프에 접근하면 골프 게임의 미스테리는 사라지며 교육받은 손의 이해 없이 중간 어딘가에서 골프에 접근하게 되면 골프 스트로크에 더 많은 혼란을 만들 수 있다. 플레이어의 기술 향상을 위한 오차를 줄이는 기하학, 구조, 포스, 모션 등의 법칙을 올바르게 적용하는 것이 매우 중요하다. 단지 볼을 치는 것은 골프에서 가장 쉬운 부분이며 효과적으로 볼을 치는 것이 어려운 것이다."
        },
        {
          "n": "#05 RIGHT ARM OR LEFT",
          "t": "#05 FIRST STEPS / RIGHT ARM OR LEFT — 왼팔은 항상 스윙(SWINGING)하고 오른 팔뚝은 항상 능력 공급(DRIVING) · Hitters vs Swingers · 오른손=가속도, 왼손=정렬 · 오른팔과 오른 어깨만 “Push”, 나머지는 “Pulls”",
          "d": "오른팔의 움직임이 이해되면 골프 메카닉의 “미스터리”가 사라진다. 능동적이든 수동적이든 왼팔은 항상 스윙(SWINGING)하고 오른 팔뚝은 항상 능력 공급(DRIVING) 하는 것을 이해하면서 “Hitters”와 “Swingers”의 차이점은 구분해야 한다. 양팔로 클럽을 “Swing” 할 수 있지만 실제로는 오른팔만 “Hit” 할 수 있다. 가속도를 감지하고 제어하기 위해 오른손을 사용하고 정렬을 감지하고 제어하기 위해 왼손을 사용하면 많은 고통을 덜 수 있다. 오른팔과 오른 어깨만이 “Push” 위치에 있으며 스트로크의 다른 모든 것은 “Pulls”이다."
        },
        {
          "n": "#06 SAMENESSES · BASICS",
          "t": "#06 SAMENESSES / BASICS — '엔지니어링' 시스템 없는 '느낌' 시스템은 정확하지 않다 · '엔지니어링'=구성요소 분리·조정 / '느낌'=식별 가능한 감각으로 변환 · The Star System of Geometrically Oriented Linear Force.",
          "d": "제어할 스트로크의 24개 구성요소를 스트로크 패턴에 정확하고 동일하게 적용하기 힘들다는 점에서 엄청난 어려움을 있을 수 있지만 '엔지니어링' 시스템이 없는 '느낌' 시스템은 정확하지 않다. 하지만 '느낌' 시스템은 골프 스트로크에 없어서는 안 된다. '엔지니어링' 시스템은 구성요소를 분리 및 조정하고 '느낌' 시스템은 식별 가능한 감각으로 변환 시킨다. “기하학적으로 지향된 선형 포스의 스타 시스템 (The Star System of Geometrically Oriented Linear Force.)” 메카닉이 골프 스윙을 만들고 느낌이 골프 스윙을 재현하게 해야 한다."
        },
        {
          "n": "#07 THE MACHINE",
          "t": "#07 THE MACHINE / THE MACHINE CONCEPT — 우리 몸은 기계(머신)처럼 · “Machine Feel” · 왼 어깨=힌지 · 오른팔=능력을 공급하는 피스톤 · 손=양방향 파워를 작동하는 조정 가능한 클램프 · 왼 손목은 힌지 핀 고정: 손목 콕(Wrist Cock) 허용, 벤드(Bend) 불허",
          "d": "우리 몸은 기계(머신)처럼 움직일 수 있다. “Machine Feel”을 자유롭게 사용할 수 있는 신뢰할 수 있는 것으로 개발해야 한다. 왼 어깨를 어깨가 아닌 힌지로 배열해야 하며 오른팔은 능력을 공급하는 피스톤으로 생각해야 한다. 손은 수직 및 회전 모션을 위한 양방향 파워를 작동하는 조정 가능한 클램프이다. 왼 손목은 힌지 핀으로 고정되어 있어 손목 콕(Wrist Cock)은 허용되지만 벤드(Bend)는 허용되지 않는다. 이 내용을 더 많이 이해할수록 골프 스트로크를 더 잘 이해하게 된다."
        },
        {
          "n": "#08 세 가지 기능(Function)",
          "t": "#08 머신의 세 가지 기능(Function) — A. 클럽 샤프트 = The Inclined Plane is Clubshaft Control. · B. 클럽헤드 = The Pressure Points are Clubhead Control. · C. 클럽페이스 = The Left Wrist is Clubface Control.",
          "d": "머신에는 세 가지 기능(Function)은 A. 클럽 샤프트 B. 클럽헤드 및 C. 클럽페이스를 제어하는 것이다. 골프 스트로크는 이 세 가지 제어를 촉진하고 구현하는 것과 관련이 있다. 그러나 이러한 요소들이 의도치 않게 누락 되거나 변경되면 느낌이 변경되고 스트로크는 “제어할 수 없는” 상태가 되어 혼동이 발생한다. A. The Inclined Plane is Clubshaft Control. B. The Pressure Points are Clubhead Control. C. The Left Wrist is Clubface Control."
        },
        {
          "n": "#09 스케치1-L",
          "t": "#09 스케치1-L · 세 가지 기본 개념 — 가장 긴 드라이브에서 가장 짧은 피트까지 올바른 골프 스트로크 특성을 이해하려면 스케치1-L을 사용 · 세 가지 기본 개념을 기반으로 이 시스템이 만들어졌다 · 앵귤러 모션(2-K)의 힌지 액션(2-G).",
          "d": "가장 긴 드라이브에서 가장 짧은 피트까지 모든 기계적, 기하학적인 올바른 골프 스트로크 특성을 이해하려면 스케치1-L을 사용해야 한다. 골프 스트로크에 필요한 모든 것을 쉽게 이해할 수 있는 세 가지 기본 개념을 기반으로 이 시스템이 만들어졌다. 경사면에서 작동하는 앵귤러 모션(2-K)의 힌지 액션(2-G)."
        }
      ],
      "formula": "p.13 디바이더(앵귤러 모션 2-K · 힌지 액션 2-G) → #01 쉬운 게임·어려운 게임 → #02 법칙(Modus Operandi) → #03 무지한 골프의 단순화 → #04 과학적 접근 → #05 RIGHT ARM OR LEFT → #06 SAMENESSES·BASICS → #07 THE MACHINE → #08 머신의 세 가지 기능 → #09 스케치1-L",
      "extra": "CH 1 (1) — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · TGM 7판 CH 1 THE MACHINE CONCEPT (1) p.13~22(#01~#09) · p.13 CHAPTER 1 디바이더(도해 + 첫 문장) · p.23은 다음 섹션 THE MACHINE CONCEPT 디바이더(다음 단원 CH 1 (2) p.23~30)",
      "line": "골프 스트로크는 경사면에서 도는 앵귤러 모션(2-K)을 힌지 액션(2-G)으로 채워 만들어요. 머신에 세 가지 기능이 있어요 — 클럽 샤프트는 경사면(Inclined Plane), 클럽헤드는 프레슈어 포인트(Pressure Points), 클럽페이스는 왼 손목(Left Wrist)이 제어해요. 왼 어깨는 힌지, 오른팔은 피스톤, 손은 클램프, 왼 손목은 힌지 핀 고정이라 손목 콕은 되지만 벤드는 안 돼요. 왼팔은 항상 스윙, 오른 팔뚝은 항상 힘 공급이에요."
    },
    {
      "id": "ch1-part2",
      "num": "㊴",
      "en": "The Machine Concept (2) — #01 ~ #07 (p.23~30)",
      "ko": "CH 1 두 번째 묶음 · #01~#07 · 머신 원리 21가지",
      "ref": "CH 1 · p.23~30",
      "label": "Machine Concept (2)",
      "summary": "TGM 7판 CH 1 THE MACHINE CONCEPT (2) 두 번째 묶음(p.23~30 · #01~#07) — “골핑머신은 단지 모양이나 느낌을 변경하는 것이 아니라 최대 효율성을 위해 모든 스트로크 패턴에서 포스와 모션의 물리학과 기하학을 조정하는 것이다.”(p.23 디바이더) p.24 #01: “우리 몸은 기계(머신)처럼 움직일 수 있다.” “Machine Feel”을 자유롭게 사용할 수 있는 신뢰할 수 있는 것으로 개발해야 한다. “왼 어깨를 어깨가 아닌 힌지로 배열해야 하며 오른팔은 동력을 공급하는 피스톤으로 생각해야 한다. 손은 수직 및 회전 모션을 위한 양방향 파워를 작동하는 조정 가능한 클램프이다.” “왼 손목은 힌지 핀으로 고정되어 있어 손목 콕(수직 모션)은 허용되지만 벤드(수평 모션)는 허용되지 않는다.” “이 내용을 더 많이 이해할수록 골프 스트로크는 발전하게 된다.” p.25 #02: “골핑 머신의 세 가지 기능은 A. 클럽 샤프트 B. 클럽헤드 및 C. 클럽페이스를 제어하는 것이다.” “골프 스트로크는 이 세 가지 제어를 촉진하고 구현하는 것과 관련이 있다.” “그러나 이러한 요소들이 의도치 않게 누락 되거나 변경되면 느낌이 변경되고 스트로크는 “제어할 수 없는” 상태가 되어 혼동이 발생한다.” “A. The Inclined Plane is Clubshaft Control. B. The Pressure Points are Clubhead Control. C. The Left Wrist is Clubface Control.” p.26 #03: “그림에 있는 머신은 간단하고 움직이는 부분이 거의 없지만 사람의 몸은 움직이는 부분이 너무 많다(24개 구성요소).” “파워와 제어를 위한 기하학과 물리학은 과학적이고 기하학적이며 점진적으로 신뢰할 수 있다.” “무지한 결정이나 근육의 노력은 오히려 불행을 가져올 수 있다.” “좋은 골프를 위한 균형감과 포스(힘)는 조화를 이루어야 한다.” “균형이 맞지 않는 포스(힘)는 불규칙하다.” p.27 #04: “가장 긴 드라이브에서 가장 짧은 퍼트까지 모든 기계적, 기하학적인 올바른 골프 스트로크 특성을 이해하려면 1-L을 활용해야 한다.” “골프 스트로크에 필요한 모든 것을 쉽게 이해할 수 있는 세 가지 기본 개념을 기반으로 이 시스템이 만들어졌다.” “경사면에서 작동하는 앵귤러 모션(2-K)의 힌지 액션(2-G). 이것은 골프 스트로크로 만들어져야 한다.” p.28~30 #05~#07 머신 원리 21가지: 1) 고정 포스트(플레이어 헤드)는 볼을 통과할 때 클럽헤드를 정확하게 제자리에 가져다 놓는다(센터 아크). 2) 포스트(머리)는 회전할 수 있지만 “sway” 또는 “bob” 되지 않는다. 3) 클럽샤프트는 손에 흔들림이 없어야 한다(그립). 4) 힌지 어셈블리는 클럽페이스 정렬을 제어한다. 5) 클럽샤프트는 기울어진 플랫한 플레인에 완전히 놓여야 한다. 6) 클럽샤프트는 평행한 경우를 제외하고 항상 플레인 라인을 가리킨다. 7) 지렛대는 압력에 의해 작동된다. 8) 지렛대의 어떤 부분도 독립적으로 앞으로 회전할 수 없다. 9) 지렛대는 작동 방식과 관계없이 원 모양으로 움직인다. 10) 지렛대는 플레인 포스에 의해 임팩트를 통과해야 한다(플레인 라인 방향으로 이동). 11) 클럽헤드 포스와 모션은 수직 무게중심(모션의 방향)에 직각으로 플레인에 있으며 스피드, 진량, 스위 반지름에 따라 변화한다. 12) 볼 스피드는 임팩트 전후 클럽헤드 스피드에 의해 좌우된다. 13) 클럽헤드는 “로우 포인트”에 도달할 때까지 단지 Down이 아니라 Down-and-Out으로 이동한다. 14) 디봇은 단순히 “Down”이 아니라 “Down-and-Out”이다. 15) “로우 포인트” 이후 클럽은 Up-and-In으로 움직이지만 팔로우-스로우 중에서도 트러스트(Thrust)는 계속돼야 한다. 16) 플레인 라인은 ClubHead-of-Flight(클럽페스)를 제어한다. 클럽페이스 정렬은 Ball Line-of-Flight(페이스 앵글)을 제어한다. 17) 클럽페이스는 분리 시점에서만 Line-of-Flight(타겟라인)에 직각이 돼야 한다. 18) 플레인 앵글을 변경해도 플레인 라인에는 영향이 없다. 19) 스탠스 라인, 플레인 라인, 플라이드 라인은 일반적으로 평행하다. 20) 지정된 압축 라인(공을 통과)에 대해 모든 머신은 동일한 임팩트 정렬을 만들어야 한다. 21) 모든 머신 포지션과 모션의 관계는 기하학적 도형으로 설명할 수 있어야 한다. p.31은 다음 섹션 The Inclined Plane is Clubshaft Control 디바이더 — 다음 단원은 CH 1 (3) p.31~.",
      "keys": [
        {
          "n": "p.23 디바이더 · 포스와 모션의 물리학과 기하학",
          "t": "p.23 디바이더 — 골핑머신은 단지 모양이나 느낌을 변경하는 것이 아니라 최대 효율성을 위해 모든 스트로크 패턴에서 포스와 모션의 물리학과 기하학을 조정하는 것이다 (p.23 CHAPTER 1 THE MACHINE CONCEPT)",
          "d": "골핑머신은 단지 모양이나 느낌을 변경하는 것이 아니라 최대 효율성을 위해 모든 스트로크 패턴에서 포스와 모션의 물리학과 기하학을 조정하는 것이다. — p.23 CHAPTER 1 THE MACHINE CONCEPT 디바이더. 그림은 Star System 원(Line A · The Club / Line B · Left Arm / Line C / Low Point 라벨)."
        },
        {
          "n": "#01 우리 몸은 기계(머신)처럼",
          "t": "#01 우리 몸은 기계(머신)처럼 움직일 수 있다 — “Machine Feel” · 왼 어깨=힌지 · 오른팔=동력을 공급하는 피스톤 · 손=양방향 파워를 작동하는 조정 가능한 클램프 · 왼 손목은 힌지 핀 고정: 손목 콕(수직 모션) 허용, 벤드(수평 모션) 불허 · 골프 스트로크는 발전하게 된다",
          "d": "우리 몸은 기계(머신)처럼 움직일 수 있다. “Machine Feel”을 자유롭게 사용할 수 있는 신뢰할 수 있는 것으로 개발해야 한다. 왼 어깨를 어깨가 아닌 힌지로 배열해야 하며 오른팔은 동력을 공급하는 피스톤으로 생각해야 한다. 손은 수직 및 회전 모션을 위한 양방향 파워를 작동하는 조정 가능한 클램프이다. 왼 손목은 힌지 핀으로 고정되어 있어 손목 콕(수직 모션)은 허용되지만 벤드(수평 모션)는 허용되지 않는다. 이 내용을 더 많이 이해할수록 골프 스트로크는 발전하게 된다."
        },
        {
          "n": "#02 골핑 머신의 세 가지 기능",
          "t": "#02 골핑 머신의 세 가지 기능 — A. 클럽 샤프트 · B. 클럽헤드 · C. 클럽페이스 제어 · 이 세 가지 제어를 촉진하고 구현 · 누락·변경되면 느낌이 변하고 “제어할 수 없는” 상태 → 혼동 · A. The Inclined Plane is Clubshaft Control. · B. The Pressure Points are Clubhead Control. · C. The Left Wrist is Clubface Control.",
          "d": "골핑 머신의 세 가지 기능은 A. 클럽 샤프트 B. 클럽헤드 및 C. 클럽페이스를 제어하는 것이다. 골프 스트로크는 이 세 가지 제어를 촉진하고 구현하는 것과 관련이 있다. 그러나 이러한 요소들이 의도치 않게 누락 되거나 변경되면 느낌이 변경되고 스트로크는 “제어할 수 없는” 상태가 되어 혼동이 발생한다. A. The Inclined Plane is Clubshaft Control. B. The Pressure Points are Clubhead Control. C. The Left Wrist is Clubface Control."
        },
        {
          "n": "#03 머신 vs 사람 몸(24개 구성요소) · 균형",
          "t": "#03 머신 vs 사람 몸(24개 구성요소) · 균형 — 그림의 머신은 간단하고 움직이는 부분이 거의 없지만 사람의 몸은 움직이는 부분이 너무 많다(24개 구성요소) · 사전 선택된 절차로 제어 · 파워와 제어를 위한 기하학과 물리학은 과학적이고 기하학적이며 점진적으로 신뢰할 수 있다 · 무지한 결정·근육의 노력 → 불행 · 좋은 골프를 위한 균형감과 포스(힘)는 조화 · 균형이 맞지 않는 포스(힘)는 불규칙",
          "d": "그림에 있는 머신은 간단하고 움직이는 부분이 거의 없지만 사람의 몸은 움직이는 부분이 너무 많다(24개 구성요소). 이러한 모든 부분은 사전 선택된 절차에 의해 제어되어야 한다. 파워와 제어를 위한 기하학과 물리학은 과학적이고 기하학적이며 점진적으로 신뢰할 수 있다. 무지한 결정이나 근육의 노력은 오히려 불행을 가져올 수 있다. 좋은 골프를 위한 균형감과 포스(힘)는 조화를 이루어야 한다. 균형이 맞지 않는 포스(힘)는 불규칙하다. 머신은 균형에 문제가 없지만 사람은 균형을 유지하는 데에 어려움이 있다."
        },
        {
          "n": "#04 1-L · 세 가지 기본 개념",
          "t": "#04 1-L · 세 가지 기본 개념 — 가장 긴 드라이브에서 가장 짧은 퍼트까지 모든 기계적, 기하학적인 올바른 골프 스트로크 특성을 이해하려면 1-L을 활용 · 세 가지 기본 개념을 기반으로 이 시스템이 만들어졌다 · 경사면에서 작동하는 앵귤러 모션(2-K)의 힌지 액션(2-G). 이것은 골프 스트로크로 만들어져야 한다.",
          "d": "가장 긴 드라이브에서 가장 짧은 퍼트까지 모든 기계적, 기하학적인 올바른 골프 스트로크 특성을 이해하려면 1-L을 활용해야 한다. 골프 스트로크에 필요한 모든 것을 쉽게 이해할 수 있는 세 가지 기본 개념을 기반으로 이 시스템이 만들어졌다. 경사면에서 작동하는 앵귤러 모션(2-K)의 힌지 액션(2-G). 이것은 골프 스트로크로 만들어져야 한다."
        },
        {
          "n": "#05 머신 원리 1~10",
          "t": "#05 머신 원리 1)~10) — 고정 포스트(플레이어 헤드)는 볼을 통과할 때 클럽헤드를 정확하게 제자리에 가져다 놓는다(센터 아크) · 머리는 회전하되 \"sway\"·\"bob\" 금지 · 클럽샤프트는 손에 흔들림이 없어야(그립) · 힌지 어셈블리는 클럽페이스 정렬을 제어 · 기울어진 플랫한 플레인에 완전히 · 평행한 경우를 제외하고 항상 플레인 라인을 가리킴 · 지렛대는 압력에 의해 작동 · 독립적으로 앞으로 회전 불가 · 원 모양으로 움직임 · 플레인 포스로 임팩트 통과",
          "d": "1) 고정 포스트(플레이어 헤드)는 볼을 통과할 때 클럽헤드를 정확하게 제자리에 가져다 놓는다(센터 아크). 2) 포스트(머리)는 회전할 수 있지만 “sway” 또는 “bob” 되지 않는다. 3) 클럽샤프트는 손에 흔들림이 없어야 한다(그립). 4) 힌지 어셈블리는 클럽페이스 정렬을 제어한다. 5) 클럽샤프트는 기울어진 플랫한 플레인에 완전히 놓여야 한다. 6) 클럽샤프트는 평행한 경우를 제외하고 항상 플레인 라인을 가리킨다. 7) 지렛대는 압력에 의해 작동된다. 8) 지렛대의 어떤 부분도 독립적으로 앞으로 회전할 수 없다. 9) 지렛대는 작동 방식과 관계없이 원 모양으로 움직인다. 10) 지렛대는 플레인 포스에 의해 임팩트를 통과해야 한다(플레인 라인 방향으로 이동)."
        },
        {
          "n": "#06 머신 원리 11~17",
          "t": "#06 머신 원리 11)~17) — 클럽헤드 포스와 모션은 수직 무게중심(모션의 방향)에 직각으로 플레인에 있으며 스피드·진량·스위 반지름에 따라 변화 · 볼 스피드는 임팩트 전후 클럽헤드 스피드에 의해 좌우 · “로우 포인트”까지 Down-and-Out · 디봇은 “Down-and-Out” · 이후 Up-and-In, 팔로우-스로우 중에도 트러스트(Thrust)는 계속 · 플레인 라인=ClubHead-of-Flight(클럽페스) · 클럽페이스 정렬=Ball Line-of-Flight(페이스 앵글) · 클럽페이스는 분리 시점에서만 Line-of-Flight(타겟라인)에 직각",
          "d": "11) 클럽헤드 포스와 모션은 수직 무게중심(모션의 방향)에 직각으로 플레인에 있으며 스피드, 진량, 스위 반지름에 따라 변화한다. 12) 볼 스피드는 임팩트 전후 클럽헤드 스피드에 의해 좌우된다. 13) 클럽헤드는 “로우 포인트”에 도달할 때까지 단지 Down이 아니라 Down-and-Out으로 이동한다. 14) 디봇은 단순히 “Down”이 아니라 “Down-and-Out”이다. 15) “로우 포인트” 이후 클럽은 Up-and-In으로 움직이지만 팔로우-스로우 중에서도 트러스트(Thrust)는 계속돼야 한다. 16) 플레인 라인은 ClubHead-of-Flight(클럽페스)를 제어한다. 클럽페이스 정렬은 Ball Line-of-Flight(페이스 앵글)을 제어한다. 17) 클럽페이스는 분리 시점에서만 Line-of-Flight(타겟라인)에 직각이 돼야 한다."
        },
        {
          "n": "#07 머신 원리 18~21",
          "t": "#07 머신 원리 18)~21) — 플레인 앵글을 변경해도 플레인 라인에는 영향이 없다 · 스탠스 라인·플레인 라인·플라이드 라인은 일반적으로 평행 · 지정된 압축 라인(공을 통과)에 대해 모든 머신은 동일한 임팩트 정렬 · 모든 머신 포지션과 모션의 관계는 기하학적 도형으로 설명",
          "d": "18) 플레인 앵글을 변경해도 플레인 라인에는 영향이 없다. 19) 스탠스 라인, 플레인 라인, 플라이드 라인은 일반적으로 평행하다. 20) 지정된 압축 라인(공을 통과)에 대해 모든 머신은 동일한 임팩트 정렬을 만들어야 한다. 21) 모든 머신 포지션과 모션의 관계는 기하학적 도형으로 설명할 수 있어야 한다."
        },
        {
          "n": "Down-and-Out · Up-and-In",
          "t": "Down-and-Out · Up-and-In — 클럽헤드는 “로우 포인트”에 도달할 때까지 단지 Down이 아니라 Down-and-Out으로 이동 · “로우 포인트” 이후 클럽은 Up-and-In으로 움직이지만 팔로우-스로우 중에서도 트러스트(Thrust)는 계속돼야 한다 (p.29 #06 13~15))",
          "d": "클럽헤드는 “로우 포인트”에 도달할 때까지 단지 Down이 아니라 Down-and-Out으로 이동한다. 디봇은 단순히 “Down”이 아니라 “Down-and-Out”이다. “로우 포인트” 이후 클럽은 Up-and-In으로 움직이지만 팔로우-스로우 중에서도 트러스트(Thrust)는 계속돼야 한다."
        },
        {
          "n": "ClubHead-of-Flight vs Ball Line-of-Flight",
          "t": "ClubHead-of-Flight vs Ball Line-of-Flight — 플레인 라인은 ClubHead-of-Flight(클럽페스)를 제어한다 · 클럽페이스 정렬은 Ball Line-of-Flight(페이스 앵글)을 제어한다 · 클럽페이스는 분리 시점에서만 Line-of-Flight(타겟라인)에 직각 (p.29 #06 16~17))",
          "d": "플레인 라인은 ClubHead-of-Flight(클럽페스)를 제어한다. 클럽페이스 정렬은 Ball Line-of-Flight(페이스 앵글)을 제어한다. 클럽페이스는 분리 시점에서만 Line-of-Flight(타겟라인)에 직각이 돼야 한다."
        }
      ],
      "formula": "p.23 디바이더(포스와 모션의 물리학과 기하학) → #01 THE MACHINE CONCEPT(기계처럼) → #02 세 가지 기능 → #03 24개 구성요소·균형 → #04 1-L → #05 머신 원리 1~10 → #06 11~17 → #07 18~21",
      "extra": "CH 1 (2) — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · TGM 7판 CH 1 THE MACHINE CONCEPT (2) p.23~30(#01~#07 · 머신 원리 21가지) · p.23 CHAPTER 1 디바이더(Star System 원 그림 + 첫 문장) · p.31은 다음 섹션 The Inclined Plane is Clubshaft Control 디바이더(다음 단원 CH 1 (3) p.31~)",
      "line": "우리 몸을 기계처럼 써요. 왼 어깨는 힌지, 오른팔은 힘을 넣는 피스톤, 손은 클램프, 왼 손목은 힌지 핀이라 손목 콕은 되지만 옆으로 꺾는 벤드는 안 돼요. 머신의 세 가지 기능은 클럽 샤프트=경사면, 클럽헤드=프레슈어 포인트, 클럽페이스=왼 손목이 맡아요. 클럽은 로우 포인트까지 아래·바깥(Down-and-Out)으로 내려가고 그 뒤엔 위·안(Up-and-In)으로 올라가요 — 방향은 플레인 라인이 클럽페스(ClubHead-of-Flight)를, 클럽페이스 정렬이 볼의 출발선(Ball Line-of-Flight)을 정하고, 클럽페이스가 타겟라인에 직각인 건 볼이 떨어지는 순간뿐이에요."
    },
    {
      "id": "ch1-inclined-plane",
      "num": "㊵",
      "en": "The Inclined Plane is Clubshaft Control — #01 ~ #08 (p.31~39)",
      "ko": "CH 1 세 번째 묶음 · #01~#08 · 경사면·클럽샤프트 제어",
      "ref": "CH 1 · p.31~39",
      "label": "Inclined Plane",
      "summary": "TGM 7판 CH 1 THE INCLINED PLANE IS CLUBSHAFT CONTROL (p.31~39 · #01~#08) — “골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다.”(p.31 디바이더 · “Turned Shoulder Plane” 도해) p.32 #01: “골핑 머신의 세 가지 기능은 A. 클럽 샤프트 B. 클럽헤드 및 C. 클럽페이스를 제어하는 것이다.” “골프 스트로크는 이 세 가지 제어를 촉진하고 구현하는 것과 관련이 있다.” “그러나 이러한 요소들이 의도치 않게 누락 되거나 변경되면 느낌이 변경되고 스트로크는 “제어할 수 없는” 상태가 되어 혼동이 발생한다.” “A. The Inclined Plane is Clubshaft Control. B. The Pressure Points are Clubhead Control. C. The Left Wrist is Clubface Control.” p.33 #02: “클럽샤프트는 이 경사면에서 흔들리지 않고 왜글에서 팔로우-스로우까지 그대로 유지돼야 한다.” “스트로크에서 오른 팔뚝은 클럽샤프트와 인-라인(오른 팔뚝 플라잉 웨지)으로 플레인에 유지해야 한다.” “다운 스트로크에서 오른 팔꿈치와 오른 팔뚝이 타겟(딜리버리 라인)을 향하도록 손을 유도하는 작살 던지기와 비슷하다.” p.34 #03: “클럽사프트와 클럽헤드는 원심력에 의해 결합되는 느낌이 있어야 한다.” “클럽사프트는 “플레인 앵글” 및 “플레인 라인”이 있으며 스윗 스팟 주위를 회전하면서 클럽샤프트는 두 플레인을 오가며 이동할 수 있다.” “클럽헤드 “느낌”은 프레슈어 포인트 #3(오른손 검지 첫 번째 마디)의 스윗 스팟 느낌이다.” “임팩트에서 래그 프레슈어(프레슈어 포인트 #3)가 손실되면 클럽사프트의 회전을 상실되어 손이 스윗 스팟 대신 호젤을 볼로 보내 미스테리한 “생크”를 만든다.” p.35 #04: “두 플레인은 항상 래그 프레슈어 포인트를 통과한다.” “플레인은 클럽 샤프트가 플랫하게 놓인 직사각형으로 볼 수 있다.” “진정한 기하학 플레인 라인은 플레인에 있는 직선 베이스 라인이다.” “이 직사각형은 어드레스 위치에서 클럽사프트와 동일한 앵글로 기울어져 있으므로 플레인 앵글을 결정하는 것은 클럽사프트의 앵글이다.” “직사각형인 플레인은 플레인 앵글 변화에 따라 위아래로 움직이면서 플레인의 베이스 라인과 항상 동일하게 유지된다.” p.36 #05: “플레이어는 클럽헤드를 임팩트로 보내기(딜리버리) 위해 프레슈어 포인트 #3과 오른 팔뚝으로 이 베이스 라인을 추적해야 한다.” “임팩트를 제외하고 클럽페이스가 “온 플레인”으로 설정되면” “클럽사프트의 플레인 앵글과 플레인 라인은 어프러치 아크(곡선)와 어프러치 앵글(직선)으로 표시될 수 있으며” “이 두가지는 시각적 동등물이다. (어프러치 아크 =어프러치 앵글)” p.37 #06: “1. ARC OF APPROACH” “어프러치 아크(Arc of Approach)는 임팩트를 통한 클럽헤드(Blur) 움직임의 곡선이다. 임팩트 플레인 라인에서 로우 포인트 플레인 라인으로 이동할 때 볼과 만나게 된다.” “어프러치 아크는 기하학적 플레인 라인과 시각적으로 동일하다. 플레이어는 어프러치 아크로 클럽헤드는 곡선으로 임팩트로 전달하지만 오른 팔뚝과 프레슈어 포인트 #3으로 직선으로 움직이는 것처럼 느껴야 한다(어프러치 앵글).” p.38 #07: “2. ANGLE OF APPROACH” “어프러치 앵글(Angle of Approach)은 임팩트 포인트와 로우 포인트를 지나는 직선이다. 기하학적 플레인 라인과 시각적으로 동일하다. 경사면이 기울어져 있어서 이 딜리버리 라인은 “오른쪽으로” 향한다.” “클럽헤드는 곡선으로 움직이지만(어프러치 아크) 플레이어는 오른 팔뚝과 프레슈어 포인트 #3으로 플레인 라인을 추적하여 직선으로 보내는 느낌이 들어야 한다.” “클럽헤드는 경사면에서 직선의 플라이트 라인을 가지며 임팩트에서 로우 포인트로 인사이드-이웃 다운 플레인을 통과한다.” p.39 #08: ““온 플레인”에 대한 매우 간단한 정확한 검사는 클럽샤프트가 지면과 평행할 때마다 경사면의 베이스 라인과 평행하게 유지하는 것이다. 베이스 라인은 일반적으로 타겟 라인이기도 하다.” “평행에서 벗어나면 샤프트 끝은 지면에 가장 가까운 곳을 가리켜야 하며 기울어진 플레인의 베이스 라인 또는 해당 라인의 연장선을 가리켜야 한다.” “스타드 업에서 클럽헤드는 플레인에서 3차원 임팩트와 평행(Up, In, Back)으로 움직이지 않으면 정확성이 사라진다.” “오른 팔뚝 테이크어웨이로 인해 클럽헤드는 위로, 안으로, 뒤쪽으로 즉시 동시에 움직여야 한다.” p.40은 다음 섹션 The Pressure Points are Clubhead Control 디바이더 — “파워 어큐뮬레이터의 “온 플레인” 프레슈어 포인트 트러스트는 잠재적(Potential) 에너지를 클럽헤드 “온 플레인” 운동(Kinetic) 에너지로 변환한다”. 다음 단원은 CH 1 (4) p.40~.",
      "keys": [
        {
          "n": "p.31 디바이더 · 경사면(Inclined Plane)",
          "t": "p.31 디바이더 — 골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다 (CH 1 The Inclined Plane is Clubshaft Control)",
          "d": "골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다. — p.31 CHAPTER 1 The Inclined Plane is Clubshaft Control 디바이더. 그림은 골퍼·클럽·경사면 도해 “Turned Shoulder Plane”."
        },
        {
          "n": "#01 세 가지 기능 재확인",
          "t": "#01 세 가지 기능 재확인 — A. 클럽 샤프트 · B. 클럽헤드 · C. 클럽페이스 제어 · 이 세 가지 제어를 촉진하고 구현 · 누락·변경되면 “제어할 수 없는” 상태 → 혼동 · A. The Inclined Plane is Clubshaft Control. · B. The Pressure Points are Clubhead Control. · C. The Left Wrist is Clubface Control.",
          "d": "골핑 머신의 세 가지 기능은 A. 클럽 샤프트 B. 클럽헤드 및 C. 클럽페이스를 제어하는 것이다. 골프 스트로크는 이 세 가지 제어를 촉진하고 구현하는 것과 관련이 있다. 그러나 이러한 요소들이 의도치 않게 누락 되거나 변경되면 느낌이 변경되고 스트로크는 “제어할 수 없는” 상태가 되어 혼동이 발생한다. A. The Inclined Plane is Clubshaft Control. B. The Pressure Points are Clubhead Control. C. The Left Wrist is Clubface Control."
        },
        {
          "n": "#02 클럽샤프트는 경사면에 그대로",
          "t": "#02 클럽샤프트는 이 경사면에서 흔들리지 않고 왜글에서 팔로우-스로우까지 그대로 유지돼야 한다 — 오른 팔뚝은 클럽샤프트와 인-라인(오른 팔뚝 플라잉 웨지)으로 플레인에 · 다운 스트로크에서 오른 팔꿈치와 오른 팔뚝이 타겟(딜리버리 라인)을 향하도록 손을 유도하는 작살 던지기",
          "d": "골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다. 클럽샤프트는 이 경사면에서 흔들리지 않고 왜글에서 팔로우-스로우까지 그대로 유지돼야 한다. 스트로크에서 오른 팔뚝은 클럽샤프트와 인-라인(오른 팔뚝 플라잉 웨지)으로 플레인에 유지해야 한다. 다운 스트로크에서 오른 팔꿈치와 오른 팔뚝이 타겟(딜리버리 라인)을 향하도록 손을 유도하는 작살 던지기와 비슷하다."
        },
        {
          "n": "#03 원심력 결합 · 스윗 스팟 · 호젤 생크",
          "t": "#03 클럽사프트와 클럽헤드는 원심력에 의해 결합되는 느낌 · 스윗 스팟 주위를 회전 · “플레인 앵글” 및 “플레인 라인” · 클럽헤드 “느낌”=프레슈어 포인트 #3(오른손 검지 첫 번째 마디)의 스윗 스팟 느낌 · 래그 프레슈어(#3) 상실 → 호젤 → 미스테리한 “생크”",
          "d": "클럽사프트와 클럽헤드는 원심력에 의해 결합되는 느낌이 있어야 한다. 클럽사프트는 “플레인 앵글” 및 “플레인 라인”이 있으며 스윗 스팟 주위를 회전하면서 클럽샤프트는 두 플레인을 오가며 이동할 수 있다. 클럽헤드 “느낌”은 프레슈어 포인트 #3(오른손 검지 첫 번째 마디)의 스윗 스팟 느낌이다. 임팩트에서 래그 프레슈어(프레슈어 포인트 #3)가 손실되면 클럽사프트의 회전을 상실되어 손이 스윗 스팟 대신 호젤을 볼로 보내 미스테리한 “생크”를 만든다."
        },
        {
          "n": "#04 플레인 = 직사각형 · 플레인 라인 = 베이스 라인",
          "t": "#04 플레인 = 클럽 샤프트가 플랫하게 놓인 직사각형 · 두 플레인은 항상 래그 프레슈어 포인트를 통과 · 진정한 기하학 플레인 라인은 플레인에 있는 직선 베이스 라인 · 플레인 앵글을 결정하는 것은 클럽사프트의 앵글 · 플레인 앵글 변화에 따라 위아래로 움직여도 베이스 라인과 항상 동일",
          "d": "두 플레인은 항상 래그 프레슈어 포인트를 통과한다. 플레인은 클럽 샤프트가 플랫하게 놓인 직사각형으로 볼 수 있다. 진정한 기하학 플레인 라인은 플레인에 있는 직선 베이스 라인이다. 이 직사각형은 어드레스 위치에서 클럽사프트와 동일한 앵글로 기울어져 있으므로 플레인 앵글을 결정하는 것은 클럽사프트의 앵글이다. 직사각형인 플레인은 플레인 앵글 변화에 따라 위아래로 움직이면서 플레인의 베이스 라인과 항상 동일하게 유지된다."
        },
        {
          "n": "#05 베이스 라인 추적 · 어프러치 아크 = 앵글",
          "t": "#05 플레이어는 클럽헤드를 임팩트로 보내기(딜리버리) 위해 프레슈어 포인트 #3과 오른 팔뚝으로 이 베이스 라인을 추적해야 한다 — 임팩트를 제외하고 클럽페이스가 “온 플레인”으로 설정되면 · 어프러치 아크(곡선)와 어프러치 앵글(직선) · 이 두가지는 시각적 동등물(어프러치 아크 =어프러치 앵글)",
          "d": "플레이어는 클럽헤드를 임팩트로 보내기(딜리버리) 위해 프레슈어 포인트 #3과 오른 팔뚝으로 이 베이스 라인을 추적해야 한다. 임팩트를 제외하고 클럽페이스가 “온 플레인”으로 설정되면 클럽사프트의 플레인 앵글과 플레인 라인은 어프러치 아크(곡선)와 어프러치 앵글(직선)으로 표시될 수 있으며 이 두가지는 시각적 동등물이다. (어프러치 아크 =어프러치 앵글)"
        },
        {
          "n": "#06 1. ARC OF APPROACH",
          "t": "#06 1. ARC OF APPROACH — 어프러치 아크(Arc of Approach)는 임팩트를 통한 클럽헤드(Blur) 움직임의 곡선 · 임팩트 플레인 라인에서 로우 포인트 플레인 라인으로 이동할 때 볼과 만남 · 기하학적 플레인 라인과 시각적으로 동일 · 곡선으로 전달하지만 오른 팔뚝과 프레슈어 포인트 #3으로 직선으로 움직이는 것처럼 느껴야(어프러치 앵글)",
          "d": "어프러치 아크(Arc of Approach)는 임팩트를 통한 클럽헤드(Blur) 움직임의 곡선이다. 임팩트 플레인 라인에서 로우 포인트 플레인 라인으로 이동할 때 볼과 만나게 된다. 어프러치 아크는 기하학적 플레인 라인과 시각적으로 동일하다. 플레이어는 어프러치 아크로 클럽헤드는 곡선으로 임팩트로 전달하지만 오른 팔뚝과 프레슈어 포인트 #3으로 직선으로 움직이는 것처럼 느껴야 한다(어프러치 앵글)."
        },
        {
          "n": "#07 2. ANGLE OF APPROACH",
          "t": "#07 2. ANGLE OF APPROACH — 어프러치 앵글(Angle of Approach)은 임팩트 포인트와 로우 포인트를 지나는 직선 · 기하학적 플레인 라인과 시각적으로 동일 · 이 딜리버리 라인은 “오른쪽으로” 향함 · 임팩트에서 로우 포인트로 인사이드-이웃(원문) 다운 플레인 통과",
          "d": "어프러치 앵글(Angle of Approach)은 임팩트 포인트와 로우 포인트를 지나는 직선이다. 기하학적 플레인 라인과 시각적으로 동일하다. 경사면이 기울어져 있어서 이 딜리버리 라인은 “오른쪽으로” 향한다. 클럽헤드는 곡선으로 움직이지만(어프러치 아크) 플레이어는 오른 팔뚝과 프레슈어 포인트 #3으로 플레인 라인을 추적하여 직선으로 보내는 느낌이 들어야 한다. 클럽헤드는 경사면에서 직선의 플라이트 라인을 가지며 임팩트에서 로우 포인트로 인사이드-이웃 다운 플레인을 통과한다."
        },
        {
          "n": "#08 “온 플레인” 정확한 검사 · Up, In, Back",
          "t": "#08 “온 플레인”에 대한 매우 간단한 정확한 검사는 클럽샤프트가 지면과 평행할 때마다 경사면의 베이스 라인과 평행하게 유지하는 것이다 · 베이스 라인은 일반적으로 타겟 라인 · 샤프트 끝은 지면에 가장 가까운 곳·기울어진 플레인의 베이스 라인(또는 연장선)을 가리켜야 · 3차원 임팩트와 평행(Up, In, Back) · 오른 팔뚝 테이크어웨이 → 위로, 안으로, 뒤쪽으로 즉시 동시에",
          "d": "“온 플레인”에 대한 매우 간단한 정확한 검사는 클럽샤프트가 지면과 평행할 때마다 경사면의 베이스 라인과 평행하게 유지하는 것이다. 베이스 라인은 일반적으로 타겟 라인이기도 하다. 평행에서 벗어나면 샤프트 끝은 지면에 가장 가까운 곳을 가리켜야 하며 기울어진 플레인의 베이스 라인 또는 해당 라인의 연장선을 가리켜야 한다. 스타드 업에서 클럽헤드는 플레인에서 3차원 임팩트와 평행(Up, In, Back)으로 움직이지 않으면 정확성이 사라진다. 오른 팔뚝 테이크어웨이로 인해 클럽헤드는 위로, 안으로, 뒤쪽으로 즉시 동시에 움직여야 한다."
        },
        {
          "n": "CH 1 (3) 원문 표기 주의",
          "t": "CH 1 (3) 원문 표기 주의 — “골핑 머신의” · “누락 되거나” · “클럽사프트와”·“클럽사프트는” · “인-라인(오른 팔뚝 플라잉 웨지)” · “왜글” · “스윗 스팟” · “호젤” · “상실되어” · “인사이드-이웃” · “스타드 업” · “이 두가지는” · “(어프러치 아크 =어프러치 앵글)”",
          "d": "원문 표기 그대로: p.32 “골핑 머신의”·“누락 되거나” · p.33 “왜글”·“인-라인(오른 팔뚝 플라잉 웨지)” · p.34 “클럽사프트와”·“클럽사프트는”·“스윗 스팟”·“호젤”·“회전을 상실되어” · p.35 “클럽사프트와”·“클럽사프트의” · p.36 “이 두가지는”·“(어프러치 아크 =어프러치 앵글)” · p.38 “인사이드-이웃”(“인사이드-아웃”의 오탈자로 추정) · p.39 “스타드 업”(Stand up)."
        }
      ],
      "formula": "p.31 디바이더(골프 클럽의 모든 모션은 플랫한 경사면에서) → #01 세 가지 기능(A. Inclined Plane = Clubshaft Control) → #02 클럽샤프트·오른 팔뚝 인-라인 → #03 원심력 결합·스윗 스팟·호젤 생크 → #04 플레인=직사각형·베이스 라인 → #05 베이스 라인 추적·아크=앵글 → #06 ARC OF APPROACH → #07 ANGLE OF APPROACH → #08 온 플레인 검사(Up, In, Back)",
      "extra": "CH 1 (3) — p.34 #03 “임팩트에서 래그 프레슈어(프레슈어 포인트 #3)가 손실되면 클럽사프트의 회전을 상실되어 손이 스윗 스팟 대신 호젤을 볼로 보내 미스테리한 “생크”를 만든다.” → 생크 증상에만 연결 · TGM 7판 CH 1 THE INCLINED PLANE IS CLUBSHAFT CONTROL p.31~39(#01~#08) · p.31 CHAPTER 1 디바이더(“Turned Shoulder Plane” 도해) · p.40은 The Pressure Points are Clubhead Control 디바이더(다음 단원 CH 1 (4) p.40~)",
      "line": "클럽은 경사면 위에서만 움직여요. 클럽샤프트는 왜글부터 팔로우-스로우까지 경사면에 그대로 붙어 있고, 오른 팔뚝은 클럽샤프트와 한 LINE(인-라인)으로 플레인에 둬요. 클럽헤드 느낌은 오른 검지 첫 마디(#3)의 스윗 스팟 느낌 — 임팩트에서 그 래그 프레슈어를 놓치면 호젤이 볼에 맞아 생크가 나요. 플레인은 샤프트가 평평하게 놓인 직사각형이고, 플레인 라인은 그 밑변이에요. 클럽헤드는 곡선(어프러치 아크)으로 오지만, 오른 팔뚝과 #3으로 직선(어프러치 앵글)으로 밀어내는 느낌을 가져요. 점검법: 샤프트가 지면과 평행할 때마다 경사면의 베이스 라인과 평행한지 보면 돼요."
    },
    {
      "id": "ch1-pressure-points",
      "num": "㊶",
      "en": "The Pressure Points are Clubhead Control — #01 ~ #09 (p.40~49)",
      "ko": "CH 1 네 번째 묶음 · #01~#09 · 프레슈어 포인트·클럽헤드 제어",
      "ref": "CH 1 · p.40~49",
      "label": "Pressure Points",
      "summary": "TGM 7판 CH 1 THE PRESSURE POINTS ARE CLUBHEAD CONTROL (p.40~49 · #01~#09) — “파워 어큐뮬레이터의 \"온 플레인\" 프레슈어 포인트 트러스트는 잠재적(Potential) 에너지를 클럽헤드 \"온 플레인\" 운동(Kinetic) 에너지로 변환한다.”(p.40 디바이더 · 2-K 도해 두 컷 · ENDLESS BELT EFFECT) p.41 #01 PRESSURE POINT LOCATIONS: “지렛대(Lever Assemblies) 움직임에 적용되는 포스(양방향 반대힘 6-B-1-D)은 프레슈어 포인트를 통해 관절(7-11)에 가해지는 포스(힘)이다. 다음 네 가지가 있다.” “#1. 왼손 엄지손가락이나 클럽샤프트(그립)와 접촉하는 오른손의 힐 부위(사용하는 그립에서 필요함).” “#2. 왼손의 마지막 세 손가락.” “#3. 오른손 집게손가락이 클럽 그립에 닿는 첫 번째 관절.” “#4. 직선 왼팔이 좌측에 닿는 곳이면 어디든지 가능.” “파워는 어큐뮬레이터(소스)에서 나와야 하며 프레슈어 포인트에 의해 클럽을 직접 또는 간접적으로 구동하는 임팩트로 작동돼야 한다. \"클럽헤드 래그\"이다.” “따라서 모든 스트로크에서 클럽헤드 래그는 프레슈어 포인트에 할당돼야 한다.” p.42 #02: “그러나, 클럽헤드 래그 프레슈어(PP #2 및 PP #3)를 통해 딜리버리 라인(클럽헤드, 오른팔뚝) 및 딜리버리 패스(손) 요구 사항을 준수해야 한다.” “클럽헤드 래그(프레슈어 포인트)는 스윗 스팟 플레인만을 다루며 볼의 내부 후방 사분면에 있는 지점을 통해 항상 임팩트로 직접 구동된다.” p.43 #03: “프레슈어 포인트 조합은 사용되는 프레슈어 포인트의 수와 가능한 조합에 따라 분류되며, 클럽헤드 제어를 담당한다.” “4개의 프레슈어 포인트가 있으며 1개, 2개, 3개 또는 4개 포인트 모두를 사용하여 원하는 조합으로 사용할 수 있다.” “파워 어큐뮬레이터와 마찬가지로 15가지 조합을 만들며 일반적으로 \"같은 번호\"의 프레슈어 포인트에 의해 각 파워 어큐뮬레이터가 작동한다.” p.44 #04 ENDLESS BELT vs. THE FLAIL: “앵귤러 모션(Angular Motion)은 적어도 두 가지 움직임에 관한 결과이다.” “예를 들어 A) 직선 포스(오른 팔 트러스트)을 원심력(지렛대)이 회전 모션으로 변환 시키거나(Hitting) B) 원심력에 의한 피벗이 몸통, 팔 및 또는 손목을 중심으로 잡아당겨 지렛대에 의해 형성된 스윙 구조(파워 패키지)를 임팩트로 보낸다(Swinging)” p.45 #05: “원의 기하학은 플레인 기하학(2차원)이며 Radius(반지름), Radians(평면각), Diameter(지름), Tangents(접선), Chords(현(弦)), Plane(플레인), and Plane Line(플레인 라인)으로 구성된다.” “원주(Circumference)만 직선이 아니며 회전 물리학의 기초가 되는 원심력에 의해 만들어진 반경으로 클럽헤드의 궤도를 만든다.” p.46 #06: “회전(Rotation)은 Throw-Out Action을 유도하여 이동 가능한 모든 스트로크 구성 요소를 중심으로 당긴다.” “짧은 반경이 되면 쉽게 가속할 수 있으며 상당한 빠른 각속도를 얻을 수 있다.” “이 Throw-Out Action은 원심력이 두 번째 지렛대(골프 클럽)를 임팩트로 보내는 \"원심 가속도\"이며 엔드리스 벨트 효과에 적용받는다.” “Swinger는 원심력을 사용하는 기술에 전적으로 의존하는 반면 Hitter는 그렇지 않다” “※Throw-Our Action — 원심력에 의해 끌려오는 헤드가 바깥으로 가려는 것.” p.47 #07: “첫 번째 지렛대를 일반적인 도리깨(Flail)와 비교할 수 있다.” “왼팔과 클럽 샤프트를 첫 번째 지렛대로 간주한다.” “원 이께는 받침점(F)이고 두 번째 지렛대(클럽)는 Cocked되거나 안되거나 무게(W)가 된다.” “이 지렛대는 어큐뮬레이터와 프레슈어 포인트 #1 및/또는 #4에 의해 팔에 의해 추진된다.” “[도리깨 첫 번째 법칙] \"스윙금(클럽)\"이 \"핸들(왼팔)\"과 \"In line\"인 완전 확장이 되면 \"원심 가속\"이 발생한다.” “[도리깨 두 번째 법칙] \"In-Line\"이 되었을 때(따라 잡음) \"원심 가속\"은 안정화가 된다.” “[도리깨 세 번째 법칙] \"In-Line\" 통과하면 다시 \"In line\" 맥입 관계를 갖고 \"원심 감속\"이 엄청난 파워 손실로 시작된다.” p.48 #08: “앵귤러 모션(Angular Motion)에서 또 다른 중요한 요소는 딜리버리 패스(손)의 놀리파인(흐림) 엔드리스 벨트 효과 (그림 2-K # 6)이다.” “엔드리스 벨트의 직선 부분에서 선형 모션(Linear Motion)에 의해 벨트와 클럽헤드는 동일한 MPH 속도를 갖는다.” “벨트가 풀리(노브레)에 도달하면(릴리스) 속도(MPH)의 변화 없이(일정한 핸드 스피드) 클럽헤드는 앵귤러 모션으로 표면 속도가 다음에 비례하여 증가한다.” “1). 반지름, 2). 벨트 스피드 그리고 3). 도르래 크기.” “도르래 크기 및/또는 벨트 스피드를 늘리면 클럽헤드 속도(MPH)가 증가한다. 그것은 모두 엔드리스 벨트 액션의 기하학인 딜리버리 패스를 준수해야 한다.” p.49 #09: “트러스트(히터의 근력 및/또는 스윙어의 원심력)가 왼팔(핸들)에만 적용되는 경우(원심력), 클럽샤프트(스윙금)는 로프 핸들(상승하는 클럽헤드)과 비슷하지만(Swinging)” “클럽헤드 래그 프레슈어에 인해 샤프트가 프리스트레스(힘)를 받게 되면 액슬 핸들(안정적인 클럽헤드 관성)에 가까워진다(Hitting).” “그러나 첫 번째 지렛대는 다소 도리깨와 비슷하여 끈으로 묶는 것이 아니라 힌지 핀과 같은 볼트로 조여서 \"Cocked\" 및/또는 \"Rotated\"만 할 수 있으며 전체 확장 쪽으로 이동하는 동안 \"핸들\"을 통과할 수 없다. 이것은 의무적인 플랫한 원 손목을 보장한다.” p.50은 다음 섹션 The Left Wrist is Clubface Control 디바이더 — “모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다. 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션에 맞아야 한다.” 다음 단원은 CH 1 (5) p.50~.",
      "keys": [
        {
          "n": "p.40 디바이더 · 프레슈어 포인트 = 클럽헤드 제어",
          "t": "p.40 디바이더 — 파워 어큐뮬레이터의 \"온 플레인\" 프레슈어 포인트 트러스트는 잠재적(Potential) 에너지를 클럽헤드 \"온 플레인\" 운동(Kinetic) 에너지로 변환한다 (CH 1 The Pressure Points are Clubhead Control)",
          "d": "파워 어큐뮬레이터의 \"온 플레인\" 프레슈어 포인트 트러스트는 잠재적(Potential) 에너지를 클럽헤드 \"온 플레인\" 운동(Kinetic) 에너지로 변환한다. — p.40 CHAPTER 1 The Pressure Points are Clubhead Control 디바이더. 그림은 2-K 도해 두 컷(2-K #1 ANGULAR ACCELERATION · 2-K #2 (RADIAL) ACCELERATION · 2-K #3 ANGULAR DECELERATION / 2-K #4 ON PLANE WRIST MOTION · 2-K #5 VERTICAL WRIST MOTION · 2-K #6 CLUBHEAD TRAVEL - LINEAR VS. RADIAL · ENDLESS BELT EFFECT · 작은 라벨 일부 흐림)."
        },
        {
          "n": "#01 PRESSURE POINT LOCATIONS · #1~#4 + “클럽헤드 래그”",
          "t": "#01 PRESSURE POINT LOCATIONS — 지렛대(Lever Assemblies) 움직임에 적용되는 포스(양방향 반대힘 6-B-1-D)은 프레슈어 포인트를 통해 관절(7-11)에 가해지는 포스(힘) · #1 왼손 엄지손가락이나 클럽샤프트(그립)와 접촉하는 오른손의 힐 부위(사용하는 그립에서 필요함) · #2 왼손의 마지막 세 손가락 · #3 오른손 집게손가락이 클럽 그립에 닿는 첫 번째 관절 · #4 직선 왼팔이 좌측에 닿는 곳이면 어디든지 가능 · \"클럽헤드 래그\"는 프레슈어 포인트에 할당",
          "d": "지렛대(Lever Assemblies) 움직임에 적용되는 포스(양방향 반대힘 6-B-1-D)은 프레슈어 포인트를 통해 관절(7-11)에 가해지는 포스(힘)이다. 다음 네 가지가 있다. #1. 왼손 엄지손가락이나 클럽샤프트(그립)와 접촉하는 오른손의 힐 부위(사용하는 그립에서 필요함). #2. 왼손의 마지막 세 손가락. #3. 오른손 집게손가락이 클럽 그립에 닿는 첫 번째 관절. #4. 직선 왼팔이 좌측에 닿는 곳이면 어디든지 가능. 파워는 어큐뮬레이터(소스)에서 나와야 하며 프레슈어 포인트에 의해 클럽을 직접 또는 간접적으로 구동하는 임팩트로 작동돼야 한다. \"클럽헤드 래그\"이다. 따라서 모든 스트로크에서 클럽헤드 래그는 프레슈어 포인트에 할당돼야 한다."
        },
        {
          "n": "#02 래그 프레슈어 PP#2·#3 · 딜리버리 라인·패스",
          "t": "#02 클럽헤드 래그 프레슈어(PP #2 및 PP #3)를 통해 딜리버리 라인(클럽헤드, 오른팔뚝) 및 딜리버리 패스(손) 요구 사항을 준수 · 클럽헤드 래그(프레슈어 포인트)는 스윗 스팟 플레인만을 다루며 볼의 내부 후방 사분면에 있는 지점을 통해 항상 임팩트로 직접 구동된다",
          "d": "파워 어큐뮬레이터의 \"온 플레인\" 프레슈어 포인트 트러스트는 잠재적(Potential) 에너지를 클럽헤드 \"온 플레인\" 운동(Kinetic) 에너지로 변환한다. 그러나, 클럽헤드 래그 프레슈어(PP #2 및 PP #3)를 통해 딜리버리 라인(클럽헤드, 오른팔뚝) 및 딜리버리 패스(손) 요구 사항을 준수해야 한다. 클럽헤드 래그(프레슈어 포인트)는 스윗 스팟 플레인만을 다루며 볼의 내부 후방 사분면에 있는 지점을 통해 항상 임팩트로 직접 구동된다."
        },
        {
          "n": "#03 프레슈어 포인트 조합 15가지 · “같은 번호”",
          "t": "#03 프레슈어 포인트 조합은 사용되는 프레슈어 포인트의 수와 가능한 조합에 따라 분류되며, 클럽헤드 제어를 담당한다 · 4개의 포인트를 1개·2개·3개·4개 모두 원하는 조합으로 · 파워 어큐뮬레이터와 마찬가지로 15가지 조합 · \"같은 번호\"의 프레슈어 포인트에 의해 각 파워 어큐뮬레이터가 작동",
          "d": "프레슈어 포인트 조합은 사용되는 프레슈어 포인트의 수와 가능한 조합에 따라 분류되며, 클럽헤드 제어를 담당한다. 4개의 프레슈어 포인트가 있으며 1개, 2개, 3개 또는 4개 포인트 모두를 사용하여 원하는 조합으로 사용할 수 있다. 파워 어큐뮬레이터와 마찬가지로 15가지 조합을 만들며 일반적으로 \"같은 번호\"의 프레슈어 포인트에 의해 각 파워 어큐뮬레이터가 작동한다. 사진 캡션: 6-C-1. Pressure Point #1. Black Arrow. / #2. White Arrow. / #3. Striped Arrow. / #4. Edged Arrow."
        },
        {
          "n": "#04 ENDLESS BELT vs. THE FLAIL · 앵귤러 모션의 두 원인",
          "t": "#04 ENDLESS BELT vs. THE FLAIL — 앵귤러 모션(Angular Motion)은 적어도 두 가지 움직임에 관한 결과 · A) 직선 포스(오른 팔 트러스트)을 원심력(지렛대)이 회전 모션으로 변환 시키거나(Hitting) · B) 원심력에 의한 피벗이 몸통, 팔 및 또는 손목을 중심으로 잡아당겨 지렛대에 의해 형성된 스윙 구조(파워 패키지)를 임팩트로 보낸다(Swinging)",
          "d": "ENDLESS BELT vs. THE FLAIL. 앵귤러 모션(Angular Motion)은 적어도 두 가지 움직임에 관한 결과이다. 예를 들어 A) 직선 포스(오른 팔 트러스트)을 원심력(지렛대)이 회전 모션으로 변환 시키거나(Hitting) B) 원심력에 의한 피벗이 몸통, 팔 및 또는 손목을 중심으로 잡아당겨 지렛대에 의해 형성된 스윙 구조(파워 패키지)를 임팩트로 보낸다(Swinging)."
        },
        {
          "n": "#05 원의 기하학 = 플레인 기하학(2차원)",
          "t": "#05 원의 기하학은 플레인 기하학(2차원) — Radius(반지름), Radians(평면각), Diameter(지름), Tangents(접선), Chords(현(弦)), Plane(플레인), and Plane Line(플레인 라인) · 원주(Circumference)만 직선이 아니며 회전 물리학의 기초가 되는 원심력에 의해 만들어진 반경으로 클럽헤드의 궤도를 만든다",
          "d": "원의 기하학은 플레인 기하학(2차원)이며 Radius(반지름), Radians(평면각), Diameter(지름), Tangents(접선), Chords(현(弦)), Plane(플레인), and Plane Line(플레인 라인)으로 구성된다. 원주(Circumference)만 직선이 아니며 회전 물리학의 기초가 되는 원심력에 의해 만들어진 반경으로 클럽헤드의 궤도를 만든다."
        },
        {
          "n": "#06 회전 Rotation · Throw-Out Action · “원심 가속도”",
          "t": "#06 회전(Rotation)은 Throw-Out Action을 유도하여 이동 가능한 모든 스트로크 구성 요소를 중심으로 당긴다 · 짧은 반경 → 쉽게 가속·상당한 빠른 각속도 · 원심력이 두 번째 지렛대(골프 클럽)를 임팩트로 보내는 \"원심 가속도\"·엔드리스 벨트 효과 · Swinger는 원심력 기술에 전적으로 의존 / Hitter는 그렇지 않다 · ※Throw-Our Action(원문) = 원심력에 의해 끌려오는 헤드가 바깥으로 가려는 것",
          "d": "회전(Rotation)은 Throw-Out Action을 유도하여 이동 가능한 모든 스트로크 구성 요소를 중심으로 당긴다. 짧은 반경이 되면 쉽게 가속할 수 있으며 상당한 빠른 각속도를 얻을 수 있다. 이 Throw-Out Action은 원심력이 두 번째 지렛대(골프 클럽)를 임팩트로 보내는 \"원심 가속도\"이며 엔드리스 벨트 효과에 적용받는다. Swinger는 원심력을 사용하는 기술에 전적으로 의존하는 반면 Hitter는 그렇지 않다. ※Throw-Our Action — 원심력에 의해 끌려오는 헤드가 바깥으로 가려는 것."
        },
        {
          "n": "#07 도리깨(Flail) · 받침점 F · 도리깨의 법칙 3단계",
          "t": "#07 첫 번째 지렛대를 일반적인 도리깨(Flail)와 비교 · 왼팔과 클럽 샤프트 = 첫 번째 지렛대 · 원 이께(원문)는 받침점(F) · 두 번째 지렛대(클럽)는 Cocked되거나 안되거나 무게(W) · 어큐뮬레이터와 PP #1 및/또는 #4에 의해 팔에 의해 추진 · \"도리깨(Flail)의 법칙\" 3단계",
          "d": "첫 번째 지렛대를 일반적인 도리깨(Flail)와 비교할 수 있다. 왼팔과 클럽 샤프트를 첫 번째 지렛대로 간주한다. 원 이께는 받침점(F)이고 두 번째 지렛대(클럽)는 Cocked되거나 안되거나 무게(W)가 된다. 이 지렛대는 어큐뮬레이터와 프레슈어 포인트 #1 및/또는 #4에 의해 팔에 의해 추진된다. 아래의 세 단계는 Swinger의 주요 관심사인 \"도리깨(Flail)의 법칙\"이다. [도리깨 첫 번째 법칙] \"스윙금(클럽)\"이 \"핸들(왼팔)\"과 \"In line\"인 완전 확장이 되면 \"원심 가속\"이 발생한다. [도리깨 두 번째 법칙] \"In-Line\"이 되었을 때(따라 잡음) \"원심 가속\"은 안정화가 된다. [도리깨 세 번째 법칙] \"In-Line\" 통과하면 다시 \"In line\" 맥입 관계를 갖고 \"원심 감속\"이 엄청난 파워 손실로 시작된다."
        },
        {
          "n": "#08 엔드리스 벨트 효과 (그림 2-K # 6) · MPH 속도",
          "t": "#08 엔드리스 벨트 효과 (그림 2-K # 6) — 벨트 직선 부분은 선형 모션(Linear Motion)으로 벨트와 클럽헤드가 동일한 MPH 속도 · 풀리(노브레)에 도달하면(릴리스) 속도 변화 없이(일정한 핸드 스피드) 클럽헤드는 앵귤러 모션으로 표면 속도가 다음에 비례하여 증가 · 1) 반지름 2) 벨트 스피드 3) 도르래 크기 · 도르래 크기 및/또는 벨트 스피드를 늘리면 클럽헤드 속도(MPH) 증가",
          "d": "앵귤러 모션(Angular Motion)에서 또 다른 중요한 요소는 딜리버리 패스(손)의 놀리파인(흐림) 엔드리스 벨트 효과 (그림 2-K # 6)이다. 엔드리스 벨트의 직선 부분에서 선형 모션(Linear Motion)에 의해 벨트와 클럽헤드는 동일한 MPH 속도를 갖는다. 벨트가 풀리(노브레)에 도달하면(릴리스) 속도(MPH)의 변화 없이(일정한 핸드 스피드) 클럽헤드는 앵귤러 모션으로 표면 속도가 다음에 비례하여 증가한다. 1). 반지름, 2). 벨트 스피드 그리고 3). 도르래 크기. 도르래 크기 및/또는 벨트 스피드를 늘리면 클럽헤드 속도(MPH)가 증가한다. 그것은 모두 엔드리스 벨트 액션의 기하학인 딜리버리 패스를 준수해야 한다."
        },
        {
          "n": "#09 로프 핸들 vs 액슬 핸들 · 의무적인 플랫한 원 손목",
          "t": "#09 로프 핸들(Swinging) vs 액슬 핸들(Hitting) — 왼팔(핸들)에만 힘이 가해지는 경우(원심력) 클럽샤프트(스윙금)는 로프 핸들(상승하는 클럽헤드)과 비슷 · 클럽헤드 래그 프레슈어에 인해 샤프트가 프리스트레스(힘)를 받으면 액슬 핸들(안정적인 클럽헤드 관성)에 가까워진다 · 첫 번째 지렛대는 힌지 핀과 같은 볼트로 조여 \"Cocked\" 및/또는 \"Rotated\"만 · 이것은 의무적인 플랫한 원 손목을 보장",
          "d": "트러스트(히터의 근력 및/또는 스윙어의 원심력)가 왼팔(핸들)에만 적용되는 경우(원심력), 클럽샤프트(스윙금)는 로프 핸들(상승하는 클럽헤드)과 비슷하지만(Swinging) 클럽헤드 래그 프레슈어에 인해 샤프트가 프리스트레스(힘)를 받게 되면 액슬 핸들(안정적인 클럽헤드 관성)에 가까워진다(Hitting). 그러나 첫 번째 지렛대는 다소 도리깨와 비슷하여 끈으로 묶는 것이 아니라 힌지 핀과 같은 볼트로 조여서 \"Cocked\" 및/또는 \"Rotated\"만 할 수 있으며 전체 확장 쪽으로 이동하는 동안 \"핸들\"을 통과할 수 없다. 이것은 의무적인 플랫한 원 손목을 보장한다."
        },
        {
          "n": "CH 1 (4) 원문 표기 주의",
          "t": "CH 1 (4) 원문 표기 주의 — \"관절(7-11)\" · \"오른팔뚝\" · \"6-C-1.\" · \"※Throw-Our Action\" · \"원 이께\" · \"스윙금(클럽)\" · \"맥입\" · \"놀리파인\"(흐림) · \"풀리(노브레)\" · \"에 인해\" · \"원 손목\"",
          "d": "원문 표기 그대로: p.41 “관절(7-11)”·“오른팔뚝” · p.42 “오른팔뚝” · p.43 사진 캡션 “6-C-1.” · p.46 “※Throw-Our Action” · p.47 “원 이께”·“스윙금(클럽)”·“맥입” · p.48 “놀리파인”(스캔 흐림 — 글자 확정 불가)·“풀리(노브레)” · p.49 “에 인해”·“원 손목”."
        }
      ],
      "formula": "p.40 디바이더 → #01 PRESSURE POINT LOCATIONS(PP#1~#4) → #02 래그 프레슈어 PP#2·#3 → #03 조합 15가지 “같은 번호” → #04 ENDLESS BELT vs. THE FLAIL → #05 원의 기하학 → #06 회전·Throw-Out Action·원심 가속도 → #07 도리깨·법칙 3단계 → #08 엔드리스 벨트 효과 → #09 로프 핸들 vs 액슬 핸들·플랫한 원 손목",
      "extra": "CH 1 (4) — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · TGM 7판 CH 1 THE PRESSURE POINTS ARE CLUBHEAD CONTROL p.40~49(#01~#09) · p.40 CHAPTER 1 디바이더(“The Pressure Points are Clubhead Control” · 2-K 도해 두 컷 · ENDLESS BELT EFFECT) · p.50은 The Left Wrist is Clubface Control 디바이더(다음 단원 CH 1 (5) p.50~)",
      "line": "프레슈어 포인트는 클럽헤드 제어예요. #1 오른손 힐(왼손 엄지·그립 접촉), #2 왼손 마지막 세 손가락, #3 오른 검지 첫 관절, #4 직선 왼팔이 몸에 닿는 곳 — 이 네 곳으로 잠재 에너지를 클럽헤드 운동 에너지로 바꿔요. 보통 같은 번호끼리 짝이 되고(어큐뮬레이터 1번 ↔ PP#1), 조합은 15가지예요. 회전 운동은 Hitting(직선 트러스트를 지렛대로 회전) 아니면 Swinging(원심력 피벗으로 끌고 옴) 둘 중 하나로 생기고, 반지름이 짧을수록 빨리 가속해요. 도리깨 법칙: 클럽과 핸들이 한 줄로 완전히 펴지면 원심 가속이 터지고, 그 상태가 유지되면 안정, 한 줄을 지나 다시 꺾이면 원심 감속이에요. 엔드리스 벨트처럼 벨트가 풀리를 만나는 릴리스 순간 손 속도는 그대로인데 클럽헤드 표면 속도만 커지고 — 그 크기는 반지름·벨트 스피드·도르래 크기가 정해요. 그리고 첫 지렛대는 힌지 핀 볼트로 조인 것처럼 Cocked·Rotated만 되니, 플랫한 왼손목이 저절로 보장돼요."
    },
    {
      "id": "ch1-left-wrist",
      "num": "㊷",
      "en": "The Left Wrist is Clubface Control — #01 ~ #09 (p.50~59)",
      "ko": "CH 1 다섯 번째 묶음 · #01~#09 · 왼손목·클럽페이스 제어 (CH 1 완주)",
      "ref": "CH 1 · p.50~59",
      "label": "Left Wrist",
      "summary": "TGM 7판 CH 1 THE LEFT WRIST IS CLUBFACE CONTROL (p.50~59 · #01~#09 · CH 1 완주) — “모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다. 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션에 맞아야 한다.”(p.50 디바이더 · 2-K 도해) p.51 #01 IMPACT ALIGNMENTS: 같은 문장이 #01 첫 문단 그대로. p.52 #02 THE FLAT LEFT WRIST: “플랫한 왼 손목은 임팩트에서 가장 중요한 요소이다.” “‘플랫한 왼 손목’ 및 ‘그립’은 Strong Single Action Grip을 나타낸다.” “플랫한 왼 손목은 도리깨 법칙의 규정을 준수하는 고도의 신뢰할 수 있는 시각적 점검 위치이다.” “그러나 일반적인 백 스트로크에서 어깨 및 손목 모션으로 인해 플랫한 왼 손목 또는 오른 팔뚝이 플레인에 버티컬로 유지를 어렵거나 심지어 불가능한 지점이 있다는 것(Turn)을 기억해야 한다.” p.53 #03 HINGE ACTION: “임팩트 픽스 위치에서 그립을 잡는 것이 중요하다.” “모든 힌지 액션에 대해 정밀한 왼 손목 위치는 로우 포인트에서 지면과 버티컬이되면 모든 볼 위치에 대해 매우 바람직한 동일성을 제공한다.” “여기서 필요한 원손 정렬은 클럽 샤프트가 아니라 플레인이다.” p.54 #04 THE FIX: “골프 스트로크 매커니저 필수 요소는 올바른 임팩트 정렬이다. 이 정렬을 의식적으로 선택할 수 있으면, 정렬을 운에 맡기는 것을 막을 수 있다.” “클럽샤프트 앵글을 제외하고 임팩트 조건은 어드레스와 같지 않다는 것이다.” “가장 중요한 차이점은 왼 손목은 어드레스에 벤드되어 있지만 임팩트에서는 플랫하다는 것이다.” “따라서 첫째, 정밀한 그립 정렬은 임팩트 위치에서만 할 수 있다. 둘째, 임팩트에서 왼 어깨가 더 높아서 적전한 어깨-볼높이를 선정하여 매치해야 한다.” “임팩트 픽스 위치에서 왼 손목을 플랫, 버티컬로 그립을 하면 임팩트에서 다시 플랫하고 버티컬로 클럽페이스가 올바르게 정렬된다.” p.55 #05 HINGE MOTION: “방향 제어는 클럽페이스 정렬 제어를 의미한다.” “‘완벽한 씨클’ 모션의 또 다른 필요성은 방향 제어를 위한 것이다.” “임팩트에서 클럽페이스는 두 가지 모션 클로즈(Close) 와 레이백(Lay-back)을 할 수 있다.” “클럽페이스는 클럽페이스 모션이 아니라 그립 및 볼 위치에 의한 클럽페이스 ‘포지션’이다.” “두 개의 모션 중 하나 또는 다른 하나 또는 둘 다를 사용할 수 있다. 즉, '레이백' 없이 '클로징'(Horizontal); ‘클로징’ 없이 ‘레이백’(Vertical); 동시에 ‘클로징’과 ‘레이백(Angled)’을 사용할 수 있다.” p.56 #06: “이러한 모션은 신제로 가능한 3개의 힌지(Horizontal, Vertical, Angled)을 만들어 3개의 베이직 플레인(Floors, Walls, Pitched roofs)에서 나타낼 수 있다.” “손을 수직(Vertical) 또는 평행(Horizontal)하게 해당 베이직 플레인에 유지하면서 손이 재현하도록 교육할 수 있다.” “실제 손의 롤링은 그립 타입, 클럽페이스 픽스 또는 위치 변경이 발생하지 않는다.” “궤도를 제외하고 힌지 모션은 아무것도 변경되지 않는다. 이것이 힌징의 기하학이다.” p.57 #07: “'힌징의 물리학'은 [Hitting or Swinging에서 회전하는 몸통 및/또는 궤도를 도는 팔에 의해 실제로 전달된다.” “연습 드릴을 위해 훈련된 원손으로 제로 피벗을 사용하여 세 개의 힌지 액션을 구별하면서 앞뒤로 계속 스윙한다.” “첫째, 클럽 없이; 짧은 클럽으로; 그런 다음 원손만으로; 마지막으로 두 손으로 Lag Loading(7-19)에 따라 오른 팔뚝을 사용하여 피벗 모션을 증가시켜야 한다.” “하나의 액션만 훈련하는 것은 그 차이를 알 수 없으므로 도움이 되지 않는다.” “여기서 배워야 할 요점은 플랫한 왼 손목 때문에 클럽은 항상 팔과 같은 RPM으로 이동해야 하며 선택한 태그 로딩 전차(10-19)를 위해 클럽헤드 속도와 관계없이 의도된 힌지를 재현해야 한다는 것이다.” p.58 #08: “클럽페이스의 꾸준한 ‘스퀘어’ 힌지 모션은 임팩트 중에 정렬을 제어한다.” “모든 클럽은 클럽샤프트와 관련하여 샤프트가 기울어져(Lean) 휙 페이스가 있어 플랫한 왼 손목이 필수적인 것이다.” “끊임없이 Hinging을 체크해야 한다.” “짧은 칩샷에서 클럽을 45도 정도에 멈추었을 때 Horizontal Hinging는 클럽 토우가 플레인을 따라 가리킨다.” “Angled Hinging은 플레인 라인을 가로질러 약 45도” “Vertical Hinging은 클럽페이스가 하늘을 향하면서 플레인 라인을 가로질러 약 90도” “항상 연관된 베이직 플레인에 수직인 플랫한 왼 손목을 사용해야 한다.” “연습 스윙과 같은 리듬으로 볼을 칠 때까지 정렬을 연습해야 하며 차이점은 항상 리듬이다.” p.59 #09: “리듬의 핵심은 어큐뮬레이터 #3이다.” “각 위치가 클럽헤드의 위치를 변경할 때까지 계속해서 손과 어큐뮬레이터 #3을 회전하여 3가지 힌징을 45도 팔 위치에 유지한다.” “여기서 주목해야 할 점은 각 힌지 액션에서 어큐뮬레이터 #3은 상대적인 클럽헤드 이동량을 변화시킨다는 것이다.” “Dual Horizontal Hinging은 가장 긴 이동 거리를 Dual Vertical Hinging은 가장 짧은 이동 거리를 갖는다.” “이것은 ‘롤 특성’과 일치하며 적절한 리듬을 만들기 위해 실행되어야 한다.” p.60은 CHAPTER 2 THE STAR SYSTEM TRIAD 디바이더 — “STAR SYSTEM TRIAD의 의 목적은 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전을 세 가지 IMPERATIVES를 지키며 세 가지 STATIONS을 통해 세 가지 FUNCTIONS을 제어하면서 추구한다.” 다음 단원은 CH 2(p.60~132) · CH 1 p.13~59 완주.",
      "keys": [
        {
          "n": "p.50 디바이더 · 왼손목 = 클럽페이스 제어 (CH 1 완주)",
          "t": "p.50 디바이더 — 모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다. 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션에 맞아야 한다 (CH 1 The Left Wrist is Clubface Control)",
          "d": "모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다. 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션에 맞아야 한다. — p.50 CHAPTER 1 The Left Wrist is Clubface Control 디바이더. 그림은 2-K 도해 두 컷(p.40과 같은 계열 — ENLARGED PLAN SHOWING CORRESPONDING LEFT WRIST POSITIONS FOR 2-K / GOLFER'S PLAN SHOWING LINEAR/ANGULAR MOTIONS FOR 2-K)."
        },
        {
          "n": "#01 IMPACT ALIGNMENTS · 임팩트 정렬 기하학",
          "t": "#01 IMPACT ALIGNMENTS — 모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다 · 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션에 맞아야 한다",
          "d": "모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다. 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션에 맞아야 한다. — p.50 디바이더 문장이 그대로 #01 첫 문단. 이 쪽은 이 문단 하나뿐(그림 없음)."
        },
        {
          "n": "#02 THE FLAT LEFT WRIST · Strong Single Action Grip · 턴(Turn)",
          "t": "#02 THE FLAT LEFT WRIST — 플랫한 왼 손목은 임팩트에서 가장 중요한 요소이다 · “플랫한 왼 손목” 및 “그립” = Strong Single Action Grip · 도리깨 법칙의 규정을 준수하는 고도의 신뢰할 수 있는 시각적 점검 위치 · 백 스트로크에서 턴(Turn) 지점",
          "d": "플랫한 왼 손목은 임팩트에서 가장 중요한 요소이다. \"플랫한 왼 손목\" 및 \"그립\"은 Strong Single Action Grip을 나타낸다. 플랫한 왼 손목은 도리깨 법칙의 규정을 준수하는 고도의 신뢰할 수 있는 시각적 점검 위치이다. 그러나 일반적인 백 스트로크에서 어깨 및 손목 모션으로 인해 플랫한 왼 손목 또는 오른 팔뚝이 플레인에 버티컬로 유지를 어렵거나 심지어 불가능한 지점이 있다는 것(Turn)을 기억해야 한다."
        },
        {
          "n": "#03 HINGE ACTION · 임팩트 픽스 위치 그립 · 원손 정렬은 플레인",
          "t": "#03 HINGE ACTION — 임팩트 픽스 위치에서 그립을 잡는 것이 중요 · 모든 힌지 액션에 대해 정밀한 왼 손목 위치는 로우 포인트에서 지면과 버티컬이되면 모든 볼 위치에 대해 매우 바람직한 동일성 제공 · 필요한 원손 정렬은 클럽 샤프트가 아니라 플레인",
          "d": "임팩트 픽스 위치에서 그립을 잡는 것이 중요하다. 모든 힌지 액션에 대해 정밀한 왼 손목 위치는 로우 포인트에서 지면과 버티컬이되면 모든 볼 위치에 대해 매우 바람직한 동일성을 제공한다. 여기서 필요한 원손 정렬은 클럽 샤프트가 아니라 플레인이다. — 체크 항목 3개 초록 글씨."
        },
        {
          "n": "#04 THE FIX · 임팩트 조건 ≠ 어드레스 · 왼 손목 벤드 → 플랫",
          "t": "#04 THE FIX — 골프 스트로크 매커니저 필수 요소는 올바른 임팩트 정렬 · 클럽샤프트 앵글을 제외하고 임팩트 조건은 어드레스와 같지 않다 · 왼 손목은 어드레스에 벤드, 임팩트에서는 플랫 · 정밀한 그립 정렬은 임팩트 위치에서만 · 왼 어깨가 더 높아서 적전한 어깨-볼높이 매치",
          "d": "골프 스트로크 매커니저 필수 요소는 올바른 임팩트 정렬이다. 이 정렬을 의식적으로 선택할 수 있으면, 정렬을 운에 맡기는 것을 막을 수 있다. 클럽샤프트 앵글을 제외하고 임팩트 조건은 어드레스와 같지 않다는 것이다. 가장 중요한 차이점은 왼 손목은 어드레스에 벤드되어 있지만 임팩트에서는 플랫하다는 것이다. 따라서 첫째, 정밀한 그립 정렬은 임팩트 위치에서만 할 수 있다. 둘째, 임팩트에서 왼 어깨가 더 높아서 적전한 어깨-볼높이를 선정하여 매치해야 한다. 임팩트 픽스 위치에서 왼 손목을 플랫, 버티컬로 그립을 하면 임팩트에서 다시 플랫하고 버티컬로 클럽페이스가 올바르게 정렬된다."
        },
        {
          "n": "#05 HINGE MOTION · 클로즈·레이백 두 가지 모션 · “포지션”",
          "t": "#05 HINGE MOTION — 방향 제어는 클럽페이스 정렬 제어 · “완벽한 씨클” 모션 · 임팩트에서 클럽페이스의 두 가지 모션 클로즈(Close) 와 레이백(Lay-back) · 클럽페이스는 클럽페이스 모션이 아니라 그립 및 볼 위치에 의한 “포지션” · 레이백 없이 클로징(Horizontal) / 클로징 없이 레이백(Vertical) / 동시에(Angled)",
          "d": "방향 제어는 클럽페이스 정렬 제어를 의미한다. \"완벽한 씨클\" 모션의 또 다른 필요성은 방향 제어를 위한 것이다. 클럽페이스가 \"오픈\", \"클로즈\", \"스퀘어\"등 회전 반경에 대해 인정한 관계를 유지하는 경우 아크의 한 지점에서 전달되는 방향은 항상 \"중심\"(스윗 스팟) 임팩트와 같다. 볼의 방향은 분리 시 클럽페이스의 리딩 에지에 대해 항상 올바른 앵글을 유지한다. 임팩트에서 클럽페이스는 두 가지 모션 클로즈(Close) 와 레이백(Lay-back)을 할 수 있다. 클럽페이스는 클럽페이스 모션이 아니라 그립 및 볼 위치에 의한 클럽페이스 \"포지션\"이다. 두 개의 모션 중 하나 또는 다른 하나 또는 둘 다를 사용할 수 있다. 즉, '레이백' 없이 '클로징'(Horizontal); \"클로징\" 없이 \"레이백\"(Vertical); 동시에 \"클로징\"과 \"레이백(Angled)\"을 사용할 수 있다."
        },
        {
          "n": "#06 3힌지 ↔ 3베이직 플레인 · 손의 롤링은 없다 · 힌징의 기하학",
          "t": "#06 3개의 힌지(Horizontal, Vertical, Angled) → 3개의 베이직 플레인(Floors, Walls, Pitched roofs) · 실제 손의 롤링은 그립 타입, 클럽페이스 픽스 또는 위치 변경이 발생하지 않는다 · 궤도를 제외하고 힌지 모션은 아무것도 변경되지 않는다 = 힌징의 기하학",
          "d": "이러한 모션은 신제로 가능한 3개의 힌지(Horizontal, Vertical, Angled)을 만들어 3개의 베이직 플레인(Floors, Walls, Pitched roofs)에서 나타낼 수 있다. 손을 수직(Vertical) 또는 평행(Horizontal)하게 해당 베이직 플레인에 유지하면서 손이 재현하도록 교육할 수 있다. 일부 절차로 인해 플레인 라인 \"롤 느낌\"과 관련하여 클럽페이스가 \"닫힘\"이 발생할 수 있지만 실제 손의 롤링은 그립 타입, 클럽페이스 픽스 또는 위치 변경이 발생하지 않는다. 궤도를 제외하고 힌지 모션은 아무것도 변경되지 않는다. 이것이 힌징의 기하학이다. — #06은 제목 없음 · 체크 항목 3개 초록 글씨."
        },
        {
          "n": "#07 ‘힌징의 물리학’ · 연습 드릴 4단계 · 같은 RPM",
          "t": "#07 ‘힌징의 물리학’은 [Hitting or Swinging에서 회전하는 몸통 및/또는 궤도를 도는 팔에 의해 실제로 전달 · 연습 드릴(클럽 없이 → 짧은 클럽 → 원손만 → 두 손 Lag Loading(7-19)) · 클럽은 항상 팔과 같은 RPM · 선택한 태그 로딩 전차(10-19)를 위해 의도된 힌지를 재현",
          "d": "'힌징의 물리학'은 [Hitting or Swinging에서 회전하는 몸통 및/또는 궤도를 도는 팔에 의해 실제로 전달된다. 연습 드릴을 위해 훈련된 원손으로 제로 피벗을 사용하여 세 개의 힌지 액션을 구별하면서 앞뒤로 계속 스윙한다. 첫째, 클럽 없이; 짧은 클럽으로; 그런 다음 원손만으로; 마지막으로 두 손으로 Lag Loading(7-19)에 따라 오른 팔뚝을 사용하여 피벗 모션을 증가시켜야 한다. 하나의 액션만 훈련하는 것은 그 차이를 알 수 없으므로 도움이 되지 않는다. 여기서 배워야 할 요점은 플랫한 왼 손목 때문에 클럽은 항상 팔과 같은 RPM으로 이동해야 하며 선택한 태그 로딩 전차(10-19)를 위해 클럽헤드 속도와 관계없이 의도된 힌지를 재현해야 한다는 것이다. — #07은 제목 없음 · 체크 항목 1개 초록 글씨."
        },
        {
          "n": "#08 “스퀘어” 힌지 모션 · 45도 3힌지 방향 · 항상 같은 리듬",
          "t": "#08 “스퀘어” 힌지 모션은 임팩트 중에 정렬을 제어 · 45도 칩샷에서 Horizontal=클럽 토우가 플레인을 따라 / Angled=플레인 라인을 가로질러 약 45도 / Vertical=클럽페이스가 하늘을 향하면서 약 90도 · 항상 연관된 베이직 플레인에 수직인 플랫한 왼 손목 · 연습 스윙과 같은 리듬으로",
          "d": "클럽페이스의 꾸준한 \"스퀘어\" 힌지 모션은 임팩트 중에 정렬을 제어한다. 모든 클럽은 클럽샤프트와 관련하여 샤프트가 기울어져(Lean) 휙 페이스가 있어 플랫한 왼 손목이 필수적인 것이다. 임팩트 픽스 위치에서 왼 손목을 플랫, 버티컬로 그립을 하면 임팩트에서 다시 플랫하고 버티컬로 클럽페이스가 올바르게 정렬된다. 끊임없이 Hinging을 체크해야 한다. 짧은 칩샷에서 클럽을 45도 정도에 멈추었을 때 Horizontal Hinging는 클럽 토우가 플레인을 따라 가리킨다. Angled Hinging은 플레인 라인을 가로질러 약 45도. Vertical Hinging은 클럽페이스가 하늘을 향하면서 플레인 라인을 가로질러 약 90도. 항상 연관된 베이직 플레인에 수직인 플랫한 왼 손목을 사용해야 한다. 연습 스윙과 같은 리듬으로 볼을 칠 때까지 정렬을 연습해야 하며 차이점은 항상 리듬이다. — #08은 제목 없음 · 체크 항목 3개 초록 글씨."
        },
        {
          "n": "#09 리듬의 핵심은 어큐뮬레이터 #3 · Dual Horizontal 최장 / Dual Vertical 최단",
          "t": "#09 리듬의 핵심은 어큐뮬레이터 #3 · 손과 어큐뮬레이터 #3을 회전하여 3가지 힌징을 45도 팔 위치에 유지 · Dual Horizontal Hinging = 가장 긴 이동 거리 / Dual Vertical Hinging = 가장 짧은 이동 거리 · “롤 특성”과 일치",
          "d": "리듬의 핵심은 어큐뮬레이터 #3이다. 각 위치가 클럽헤드의 위치를 변경할 때까지 계속해서 손과 어큐뮬레이터 #3을 회전하여 3가지 힌징을 45도 팔 위치에 유지한다. 여기서 주목해야 할 점은 각 힌지 액션에서 어큐뮬레이터 #3은 상대적인 클럽헤드 이동량을 변화시킨다는 것이다. Dual Horizontal Hinging은 가장 긴 이동 거리를 Dual Vertical Hinging은 가장 짧은 이동 거리를 갖는다. 이것은 \"롤 특성\"과 일치하며 적절한 리듬을 만들기 위해 실행되어야 한다. — #09는 제목 없음 · 체크 항목 4개 초록 글씨."
        },
        {
          "n": "CH 1 (5) 원문 표기 주의",
          "t": "CH 1 (5) 원문 표기 주의 — “유지를 어렵거나” · “버티컬이되면” · “원손 정렬” · “매커니저” · “적전한” · “씨클” · “신제로” · “태그 로딩 전차” · “휙 페이스” · “TRIAD의 의”",
          "d": "원문 표기 그대로: p.52 “유지를 어렵거나” · p.53 “버티컬이되면”·“원손 정렬” · p.54 “매커니저”(메커니즘의 오타로 추정)·“적전한”(적절한의 오타로 추정) · p.55 “씨클”(서클의 오타로 추정) · p.56 “신제로”(실제로의 오타로 추정) · p.57 “[Hitting or Swinging”·“태그 로딩 전차(10-19)”(래그 로딩 절차의 오타로 추정) · p.58 “휙 페이스”(휜 페이스의 오타로 추정) · p.60 “TRIAD의 의”(의 중복)."
        }
      ],
      "formula": "p.50 디바이더 → #01 IMPACT ALIGNMENTS → #02 THE FLAT LEFT WRIST → #03 HINGE ACTION → #04 THE FIX → #05 HINGE MOTION(클로즈·레이백) → #06 3힌지 ↔ 3베이직 플레인·힌징의 기하학 → #07 힌징의 물리학·드릴·같은 RPM → #08 스퀘어 힌지 모션·45도 3힌지 → #09 리듬의 핵심 어큐뮬레이터 #3",
      "extra": "CH 1 (5) — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · TGM 7판 CH 1 THE LEFT WRIST IS CLUBFACE CONTROL p.50~59(#01~#09) · p.50 CHAPTER 1 디바이더(“The Left Wrist is Clubface Control” · 2-K 도해) · p.60은 CHAPTER 2 THE STAR SYSTEM TRIAD 디바이더(다음 장 CH 2 p.60~132) · CH 1 p.13~59 완주",
      "line": "왼 손목이 클럽페이스를 정해요. 플랫한 왼 손목이 임팩트에서 가장 중요한 요소이고, “플랫한 왼 손목”과 그립이 Strong Single Action Grip이에요. 임팩트 조건은 어드레스와 같지 않아요 — 왼 손목은 어드레스에서 꺾여 있지만 임팩트에서는 플랫이고, 그립 정렬은 임팩트 위치에서만 잡아요. 임팩트에서 클럽페이스는 딱 두 가지로 움직여요: 클로즈(Close)와 레이백(Lay-back). 클로즈만 하면 Horizontal, 레이백만 하면 Vertical, 둘 다 하면 Angled — 손은 절대 롤링하지 않고 궤도만 바뀌는 것이 힌징의 기하학이에요. 클럽을 45도에서 멈춰 보면 힌지가 보여요: Horizontal은 토우가 플레인을 따라, Angled는 약 45도, Vertical은 페이스가 하늘을 향하며 약 90도. 리듬의 핵심은 어큐뮬레이터 #3으로, Dual Horizontal이 클럽헤드를 가장 길게, Dual Vertical이 가장 짧게 보내요."
    },
    {
      "id": "ch2-part1",
      "num": "㊸",
      "en": "The Star System Triad (1) — #01 ~ #06 · #01 ~ #05 (p.60~72)",
      "ko": "CH 2 첫 번째 묶음 · #01~#06 · #01~#05 · 스타 시스템 트라이어드 · INTRODUCTION TO MECHANICS",
      "ref": "CH 2 · p.60~72",
      "label": "Star System Triad",
      "summary": "TGM 7판 CH 2 THE STAR SYSTEM TRIAD (1) (p.60~72 · STAR SYSTEM TRIAD #01~#06 + INTRODUCTION TO MECHANICS #01~#05) — “STAR SYSTEM TRIAD의 의 목적은 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전을 세 가지 IMPERATIVES를 지키며 세 가지 STATIONS을 통해 세 가지 FUNCTIONS을 제어하면서 추구한다.”(p.60 디바이더 · p.66 #06) p.61 #01 THE STAR SYSTEM TRIAD: “스타 시스템(Star System)을 위해 이 시스템을 다른 시스템과 즉시 분리하여 G.O.L.F 만을 가르쳐야 한다.” “GEOMETRICALLY ORIENTED LINEAR FORCE” “기하학을 지향하는 직선의 포스” “얼라인트 골프는 포지션 골프를 압도한다.” “모션의 정렬은 느낌으로 표현되며 모션 속도만 변경되면 정렬의 압력이 변경되어 느낌에 변화는 거의 없다.” “원칙은 간단하지만, 적용이 복잡하다.” “골프의 원리는 “압축 라인(Linc of Compression)”이며 골프 메카닉은 “압축 라인”을 만드는 것에 관한 것이다. 골프의 비밀은 “압축 라인”을 유지하는 것이다.” p.62 #02: “골프의 비밀, LAG는 포지션이 아니라 프레슈어(압력)이다!” “THE G.O.L.F. SWING IS: 1) THE HINGE ACTION(Clubface Control) 2) Of an ANGULAR MOTION(Club head Control) 3) On an INCLINED PLANE(Club shaft Control)” “경사면에서 작동하는 앵귤러 모션의 힌지 액션.” p.63 #03: “골프 스트로크의 세 가지 기본 필수(Essentials) 사항과 세 가지 기본 의무(Imperatives).” “THE THREE IMPERATIVES ARE: 1) A “Flat” Left Wrist 2) A Club head Lag Pressure Point 3) A straight Plane Line” “THE THREE ESSENTIALS ARE: 1) A Stationary Head 2) Balance 3) Rhythm” p.64 #04: “머신에는 세 가지 기능(Function)은 A) 클럽 샤프트 B) 클럽헤드 및 C) 클럽페이스를 제어하는 것이다.” “골프 스트로크는 이 세 가지 제어를 촉진하고 구현하는 것과 관련이 있다.” “그러나 이러한 다른 요소들이 의도치 않게 누락 되거나 변경되면 느낌이 변경되고 스트로크는 “제어할 수 없는” 상태가 되어 혼동이 발생한다.” “THE MACHINE CONTROLS THREE FUNCTIONS 1) The Inclined Plane is CLUBSHAFT Control 2) The Pressure Points are CLUBHEAD Control 3) The Left Wrist is CLUBFACE Control” p.65 #05: “THE THREE STATIONS 1) ADDRESS는 가능한 한 준비가 되어 있어야 하며 2) TOP에서는 가능한 정확해야 하며 3) FINISH는 임팩트에서 피니쉬까지 가능한 한 부드럽고 완벽해야 한다.” “ADDRESS는 가능한 한 준비가 되어 있어야 하며 TOP에서는 가능한 한 정확해야 하며 FINISH는 임팩트에서 피니쉬까지 가능한 한 부드럽고 완벽해야 한다.” “스트로크를 개선하고 12개 섹션을 3개 스테이션 토탈 모션으로 줄이기 위해서는 스타트업 전에 최대한 준비하고 탑을 통해 최대한 정밀하게 준비하고 피니쉬를 위해 적절한 임팩트 위치를 만들어 최대한 부드럽고 완전하게 준비해야 한다.” p.66 #06: “THE STAR SYSTEM TRIAD의 의 목적은 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전을 세 가지 IMPERATIVES를 지키며 세 가지 STATIONS을 통해 세 가지 FUNCTIONS을 제어하면서 추구한다.” “1) THREE IMPERATIVES 2) THREE FUNCTIONS 3) THREE STATIONS” “이 시스템을 적용할 때 항상 하고 있다고 생각했던 것을 실제로 하고 있다는 것을 깨닫게 될 것이다.” p.67 CHAPTER 2 INTRODUCTION TO MECHANICS 디바이더: “기하학이 관계의 과학이기 때문에 골프 스트로크는 기하학으로만 과학적으로 설명될 수 있다.” “Feel에서 Mechanics보다는 Mechanics에서 Feel을 배워야 한다.” ““Alignment Golf”는 Mechanics의 Feel이다.” p.68 #01 RESILIENCE: “다양한 포스(힘)에 대한 원하는 볼의 반응을 얻기 위해 포스(압축라인)의 적용을 이해해야 한다.” “탄력성은 볼 반응의 핵심 요소이다.” “볼은 압축을 받으며 변형된다.” “볼의 변형은 두 방향(Downward, Outward)으로 반응하며 세 번째 방향이 압축력의 방향이다.” “임팩트 후 격렬한 리턴의 모멘텀 또한 압축된 지점에서 볼을 왜곡시킨다.” “이 액션에 의해 볼의 “킥(변형)”은 볼 움직임에 중요한 요소이다.” “임팩트에서 발생하는 페이스 로프트에 의한 볼의 롤(roll) 액션은 볼에 스핀을 제공한다.” “압축력 방향이 볼의 중심보다 아래를 통과하면 스핀이 발생한다.” p.69 #02: “클럽페이스 로프트와 힌지 액션은 탄도와 백스핀을 결정하며 볼 컨트롤의 기본 요소이다.” “속도가 빨라지면서 회전하는 볼은 벤투리(Venturi) 효과의 영향을 받는다.” ““A”의 공기는 “B”의 공기보다 더 적은 압력을 받기 때문에 볼은 “A”의 방향으로 떠오르게 된다.” ““A”와 “B”를 연결하는 축이 기울어지면 볼의 커브가 발생한다.” “이러한 현상은 예측할 수 있고 제어할 수 있다(D-Plane).” “공기 속도가 높을수록 스핀양에 대한 효과가 커진다.” “백스핀이 없으면 볼이 불규칙하게 흔들리며 딤플이 있는 커버는 이 흔들림을 제어하는 역할을 한다.” “좋은 임팩트의 볼(3차원 임팩트)은 증가한 속도와 백스핀이 탄도의 상승하게 하여 높은 탄도를 만든다.” “압축 누출이 많을수록 분리 앵글에 전환이 많아지고 탄도가 낮아지고 거리가 줄어든다.” p.70 #03 LINEAR FORCE: “볼은 앵귤러(Angular) 포스에 의해 직선 포스로 반응한다.” “골프 스트로크는 볼에 직선 포스를 만들 수 있지만 여러가지 요인에 의해 의도하지 않은 볼의 커브가 만들어진다.” “제어 가능한 직선 포스를 만들기 위해서는 임팩트에서 볼을 압축하고 임팩트 동안에 동일한 직선을 따라 이 압축 상태를 유지할 수 있는 방법을 찾아야 한다.” “임팩트에서 압축을 유지하려면 클럽페이스와 볼은 임팩트 간격 동안 계속 접촉해야 한다.” “이는 모션 또는 아크가 균일한 경우에만 가능하며 임팩트 중에 완벽하게 중앙 집중적인 모션이 있어야 한다.” “임팩트에서 스윙 반경이 최대 연장되지 않으면 압축 누출이 발생한다.” p.71 #04: “볼은 임팩트에서 만들어진 압축에 비례하는 포스로 클럽페이스를 떠난다.” “이상적인 결과는 최대 압축이다.” “임팩트 중에 클럽페이스가 정확하지 않으면 압축 누출이 발생하며, 손실된 압축은 복구할 수 없다.” “이상적인 방법은 플랫한 원 손목, 힌지 액션 및 3차원 다운 스트로크이다. 즉, DOWNward(Attack Angle) 및 OUTward(Plane Angle) 및 FORward(Approach Angle)이다.” “세 가지 모션 모두 경사면에서 다운스트로크 포스가 미치는 영향이다.” p.72 #05: “포스와 모션 벡터는 뉴턴의 첫 세 가지 법칙을 준수해야 한다.” “관성의 법칙(The Law of Inertia): 결과적인 포스가 바디에 작용하지 않는 한 바디의 움직임에는 변화가 없다.” “포스 및 가속(Force and Acceleration): 불균형의 포스가 바디에 작용할 때마다 포스의 방향으로 가속도를 만들어 내고 이 가속도는 포스에 정비례하고 질량에 반비례한다.” “대응력(Reacting Forces): 모든 작용력에 대해 크기는 같지만 방향과는 반대인 대응력이 있다.” p.73은 CHAPTER 2 DIRECTIONAL FACTORS 디바이더 — 다음 섹션(p.74부터).",
      "keys": [
        {
          "n": "p.60 디바이더 · STAR SYSTEM TRIAD의 목적",
          "t": "p.60 디바이더 — STAR SYSTEM TRIAD의 의 목적은 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전을 세 가지 IMPERATIVES를 지키며 세 가지 STATIONS을 통해 세 가지 FUNCTIONS을 제어하면서 추구한다",
          "d": "STAR SYSTEM TRIAD의 의 목적은 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전을 세 가지 IMPERATIVES를 지키며 세 가지 STATIONS을 통해 세 가지 FUNCTIONS을 제어하면서 추구한다. — p.60 CHAPTER 2 THE STAR SYSTEM TRIAD 디바이더(골핑머신 책 표지 사진 + CHAPTER 2 / THE STAR SYSTEM TRIAD · 원문 “TRIAD의 의” 그대로)."
        },
        {
          "n": "#01 THE STAR SYSTEM TRIAD · G.O.L.F · 압축 라인",
          "t": "#01 THE STAR SYSTEM TRIAD — 스타 시스템(Star System)을 위해 이 시스템을 다른 시스템과 즉시 분리하여 G.O.L.F 만을 가르쳐야 한다 · GEOMETRICALLY ORIENTED LINEAR FORCE · 골프의 원리는 “압축 라인(Linc of Compression)”이며 골프 메카닉은 “압축 라인”을 만드는 것 · 골프의 비밀은 “압축 라인”을 유지하는 것",
          "d": "스타 시스템(Star System)을 위해 이 시스템을 다른 시스템과 즉시 분리하여 G.O.L.F 만을 가르쳐야 한다. GEOMETRICALLY ORIENTED LINEAR FORCE — 기하학을 지향하는 직선의 포스. 얼라인트 골프는 포지션 골프를 압도한다. 모션의 정렬은 느낌으로 표현되며 모션 속도만 변경되면 정렬의 압력이 변경되어 느낌에 변화는 거의 없다. 원칙은 간단하지만, 적용이 복잡하다. 골프의 원리는 “압축 라인(Linc of Compression)”이며 골프 메카닉은 “압축 라인”을 만드는 것에 관한 것이다. 골프의 비밀은 “압축 라인”을 유지하는 것이다."
        },
        {
          "n": "#02 LAG는 프레슈어 · THE G.O.L.F. SWING IS",
          "t": "#02 — 골프의 비밀, LAG는 포지션이 아니라 프레슈어(압력)이다! · THE G.O.L.F. SWING IS: 1) THE HINGE ACTION(Clubface Control) 2) Of an ANGULAR MOTION(Club head Control) 3) On an INCLINED PLANE(Club shaft Control)",
          "d": "그림: 힌지 핀 도해(HORIZONTAL HINGE PIN · ANGLED HINGE PIN · INCLINED PLANE · FLIGHT LINE · PLANE LINE · STANCE LINE · CLUBFACE SEPARATION ALIGNMENT). 골프의 비밀, LAG는 포지션이 아니라 프레슈어(압력)이다! THE G.O.L.F. SWING IS: 1) THE HINGE ACTION(Clubface Control) 2) Of an ANGULAR MOTION(Club head Control) 3) On an INCLINED PLANE(Club shaft Control). 경사면에서 작동하는 앵귤러 모션의 힌지 액션."
        },
        {
          "n": "#03 3 IMPERATIVES · 3 ESSENTIALS",
          "t": "#03 — 세 가지 기본 필수(Essentials) 사항과 세 가지 기본 의무(Imperatives): THE THREE IMPERATIVES ARE(A “Flat” Left Wrist · A Club head Lag Pressure Point · A straight Plane Line) · THE THREE ESSENTIALS ARE(A Stationary Head · Balance · Rhythm)",
          "d": "골프 스트로크의 세 가지 기본 필수(Essentials) 사항과 세 가지 기본 의무(Imperatives). THE THREE IMPERATIVES ARE: 1) A “Flat” Left Wrist 2) A Club head Lag Pressure Point 3) A straight Plane Line. THE THREE ESSENTIALS ARE: 1) A Stationary Head 2) Balance 3) Rhythm."
        },
        {
          "n": "#04 THE MACHINE CONTROLS THREE FUNCTIONS",
          "t": "#04 머신의 세 가지 기능(Function) — A) 클럽 샤프트 B) 클럽헤드 및 C) 클럽페이스 · THE MACHINE CONTROLS THREE FUNCTIONS: The Inclined Plane is CLUBSHAFT Control · The Pressure Points are CLUBHEAD Control · The Left Wrist is CLUBFACE Control",
          "d": "머신에는 세 가지 기능(Function)은 A) 클럽 샤프트 B) 클럽헤드 및 C) 클럽페이스를 제어하는 것이다. 골프 스트로크는 이 세 가지 제어를 촉진하고 구현하는 것과 관련이 있다. 그러나 이러한 다른 요소들이 의도치 않게 누락 되거나 변경되면 느낌이 변경되고 스트로크는 “제어할 수 없는” 상태가 되어 혼동이 발생한다. THE MACHINE CONTROLS THREE FUNCTIONS: 1) The Inclined Plane is CLUBSHAFT Control 2) The Pressure Points are CLUBHEAD Control 3) The Left Wrist is CLUBFACE Control."
        },
        {
          "n": "#05 THE THREE STATIONS",
          "t": "#05 THE THREE STATIONS — 1) ADDRESS는 가능한 한 준비가 되어 있어야 하며 2) TOP에서는 가능한 정확해야 하며 3) FINISH는 임팩트에서 피니쉬까지 가능한 한 부드럽고 완벽해야 한다 · 12개 섹션을 3개 스테이션 토탈 모션으로",
          "d": "THE THREE STATIONS: 1) ADDRESS는 가능한 한 준비가 되어 있어야 하며 2) TOP에서는 가능한 정확해야 하며 3) FINISH는 임팩트에서 피니쉬까지 가능한 한 부드럽고 완벽해야 한다. 같은 문장이 두 번 실림(두 번째는 “가능한 한 정확해야”로 “한”이 들어감). 스트로크를 개선하고 12개 섹션을 3개 스테이션 토탈 모션으로 줄이기 위해서는 — 스타트업 전에 최대한 준비하고 · 탑을 통해 최대한 정밀하게 준비하고 · 피니쉬를 위해 적절한 임팩트 위치를 만들어 · 최대한 부드럽고 완전하게 준비해야 한다."
        },
        {
          "n": "#06 STAR SYSTEM TRIAD의 의 목적",
          "t": "#06 — THE STAR SYSTEM TRIAD의 의 목적은 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전을 세 가지 IMPERATIVES를 지키며 세 가지 STATIONS을 통해 세 가지 FUNCTIONS을 제어하면서 추구한다 · 1) THREE IMPERATIVES 2) THREE FUNCTIONS 3) THREE STATIONS",
          "d": "THE STAR SYSTEM TRIAD의 의 목적은 즉각적인 완벽함이 아니라 실질적인 목표를 향한 지속적인 진전을 세 가지 IMPERATIVES를 지키며 세 가지 STATIONS을 통해 세 가지 FUNCTIONS을 제어하면서 추구한다. 1) THREE IMPERATIVES 2) THREE FUNCTIONS 3) THREE STATIONS. 이 시스템을 적용할 때 항상 하고 있다고 생각했던 것을 실제로 하고 있다는 것을 깨닫게 될 것이다."
        },
        {
          "n": "p.67 INTRODUCTION TO MECHANICS 디바이더 · Alignment Golf",
          "t": "p.67 디바이더 — 기하학이 관계의 과학이기 때문에 골프 스트로크는 기하학으로만 과학적으로 설명될 수 있다 · Feel에서 Mechanics보다는 Mechanics에서 Feel을 배워야 한다 · “Alignment Golf”는 Mechanics의 Feel이다 (CHAPTER 2 INTRODUCTION TO MECHANICS)",
          "d": "기하학이 관계의 과학이기 때문에 골프 스트로크는 기하학으로만 과학적으로 설명될 수 있다. Feel에서 Mechanics보다는 Mechanics에서 Feel을 배워야 한다. “Alignment Golf”는 Mechanics의 Feel이다. — p.67 CHAPTER 2 INTRODUCTION TO MECHANICS 디바이더(도해: SWEET SPOT PLANE · CLUBSHAFT PLANE · CENTER LINE - CURVED · SAME CENTER LINE - STRAIGHT · INCLINED PLANE · CLUBFACE IMPACT POSITION · SAME IMPACT POINT · CLUBFACE SEPARATION POSITION) · p.68부터 #01로 번호가 다시 시작된다."
        },
        {
          "n": "#01 RESILIENCE · 탄력성 · 압축·변형·킥",
          "t": "#01 RESILIENCE — 탄력성은 볼 반응의 핵심 요소이다 · 볼은 압축을 받으며 변형된다 · 두 방향(Downward, Outward)으로 반응하며 세 번째 방향이 압축력의 방향이다 · “킥(변형)” · 페이스 로프트에 의한 볼의 롤(roll) 액션 → 스핀 · 압축력 방향이 볼의 중심보다 아래를 통과하면 스핀",
          "d": "다양한 포스(힘)에 대한 원하는 볼의 반응을 얻기 위해 포스(압축라인)의 적용을 이해해야 한다. 탄력성은 볼 반응의 핵심 요소이다. 볼은 압축을 받으며 변형된다. 볼의 변형은 두 방향(Downward, Outward)으로 반응하며 세 번째 방향이 압축력의 방향이다. 임팩트 후 격렬한 리턴의 모멘텀 또한 압축된 지점에서 볼을 왜곡시킨다. 이 액션에 의해 볼의 “킥(변형)”은 볼 움직임에 중요한 요소이다. 임팩트에서 발생하는 페이스 로프트에 의한 볼의 롤(roll) 액션은 볼에 스핀을 제공한다. 압축력 방향이 볼의 중심보다 아래를 통과하면 스핀이 발생한다."
        },
        {
          "n": "#02 벤투리(Venturi) 효과",
          "t": "#02 — 클럽페이스 로프트와 힌지 액션은 탄도와 백스핀을 결정 · 벤투리(Venturi) 효과 · “A”의 공기가 “B”보다 적은 압력 → “A” 방향으로 떠오름 · 축이 기울면 볼의 커브 · D-Plane · 압축 누출이 많을수록 분리 앵글에 전환이 많아지고 탄도가 낮아지고 거리가 줄어든다",
          "d": "클럽페이스 로프트와 힌지 액션은 탄도와 백스핀을 결정하며 볼 컨트롤의 기본 요소이다. 속도가 빨라지면서 회전하는 볼은 벤투리(Venturi) 효과의 영향을 받는다. “A”의 공기는 “B”의 공기보다 더 적은 압력을 받기 때문에 볼은 “A”의 방향으로 떠오르게 된다. “A”와 “B”를 연결하는 축이 기울어지면 볼의 커브가 발생한다. 이러한 현상은 예측할 수 있고 제어할 수 있다(D-Plane). 공기 속도가 높을수록 스핀양에 대한 효과가 커진다. 백스핀이 없으면 볼이 불규칙하게 흔들리며 딤플이 있는 커버는 이 흔들림을 제어하는 역할을 한다. 좋은 임팩트의 볼(3차원 임팩트)은 증가한 속도와 백스핀이 탄도의 상승하게 하여 높은 탄도를 만든다. 압축 누출이 많을수록 분리 앵글에 전환이 많아지고 탄도가 낮아지고 거리가 줄어든다."
        },
        {
          "n": "#03 LINEAR FORCE",
          "t": "#03 LINEAR FORCE — 볼은 앵귤러(Angular) 포스에 의해 직선 포스로 반응한다 · 임팩트에서 볼을 압축하고 동일한 직선을 따라 유지 · 클럽페이스와 볼은 임팩트 간격 동안 계속 접촉 · 균일한 아크·완벽하게 중앙 집중적인 모션 · 스윙 반경이 최대 연장되지 않으면 압축 누출",
          "d": "볼은 앵귤러(Angular) 포스에 의해 직선 포스로 반응한다. 골프 스트로크는 볼에 직선 포스를 만들 수 있지만 여러가지 요인에 의해 의도하지 않은 볼의 커브가 만들어진다. 제어 가능한 직선 포스를 만들기 위해서는 임팩트에서 볼을 압축하고 임팩트 동안에 동일한 직선을 따라 이 압축 상태를 유지할 수 있는 방법을 찾아야 한다. 임팩트에서 압축을 유지하려면 클럽페이스와 볼은 임팩트 간격 동안 계속 접촉해야 한다. 이는 모션 또는 아크가 균일한 경우에만 가능하며 임팩트 중에 완벽하게 중앙 집중적인 모션이 있어야 한다. 임팩트에서 스윙 반경이 최대 연장되지 않으면 압축 누출이 발생한다."
        },
        {
          "n": "#04 최대 압축 · 3차원 다운 스트로크",
          "t": "#04 — 볼은 임팩트에서 만들어진 압축에 비례하는 포스로 클럽페이스를 떠난다 · 이상적인 결과는 최대 압축 · 이상적인 방법은 플랫한 원 손목, 힌지 액션 및 3차원 다운 스트로크 = DOWNward(Attack Angle) · OUTward(Plane Angle) · FORward(Approach Angle)",
          "d": "볼은 임팩트에서 만들어진 압축에 비례하는 포스로 클럽페이스를 떠난다. 이상적인 결과는 최대 압축이다. 임팩트 중에 클럽페이스가 정확하지 않으면 압축 누출이 발생하며, 손실된 압축은 복구할 수 없다. 이상적인 방법은 플랫한 원 손목, 힌지 액션 및 3차원 다운 스트로크이다. 즉, DOWNward(Attack Angle) 및 OUTward(Plane Angle) 및 FORward(Approach Angle)이다. 세 가지 모션 모두 경사면에서 다운스트로크 포스가 미치는 영향이다."
        },
        {
          "n": "#05 뉴턴의 첫 세 가지 법칙",
          "t": "#05 — 포스와 모션 벡터는 뉴턴의 첫 세 가지 법칙을 준수해야 한다 · 관성의 법칙(The Law of Inertia) · 포스 및 가속(Force and Acceleration) · 대응력(Reacting Forces)",
          "d": "포스와 모션 벡터는 뉴턴의 첫 세 가지 법칙을 준수해야 한다. 관성의 법칙(The Law of Inertia): 결과적인 포스가 바디에 작용하지 않는 한 바디의 움직임에는 변화가 없다. 포스 및 가속(Force and Acceleration): 불균형의 포스가 바디에 작용할 때마다 포스의 방향으로 가속도를 만들어 내고 이 가속도는 포스에 정비례하고 질량에 반비례한다. 대응력(Reacting Forces): 모든 작용력에 대해 크기는 같지만 방향과는 반대인 대응력이 있다."
        },
        {
          "n": "CH 2 (1) 원문 표기 주의",
          "t": "CH 2 (1) 원문 표기 주의 — “TRIAD의 의” · “Linc of Compression” · “얼라인트 골프” · “G.O.L.F 만을” · “가능한 정확해야” · “탄도의 상승하게” · “분리 앵글에 전환이” · “여러가지” · “원 손목” · “방향과는 반대인”",
          "d": "원문 표기 그대로: p.60·p.66 “TRIAD의 의”(의 중복) · p.61 “G.O.L.F 만을”·“얼라인트 골프”(얼라인드의 오타로 추정)·“Linc of Compression”(Line의 오타로 추정) · p.65 “가능한 정확해야”(“한” 없음) · p.69 “탄도의 상승하게”(탄도를의 오타로 추정)·“분리 앵글에 전환이”·“스핀양” · p.70 “여러가지”(띄어쓰기 없음) · p.71 “원 손목” · p.72 “방향과는 반대인”."
        }
      ],
      "formula": "p.60 디바이더 → #01 THE STAR SYSTEM TRIAD(p.61) → #02(p.62) → #03 3 IMPERATIVES·3 ESSENTIALS(p.63) → #04 3 FUNCTIONS(p.64) → #05 3 STATIONS(p.65) → #06(p.66) → p.67 INTRODUCTION TO MECHANICS → #01 RESILIENCE(p.68) → #02 벤투리 효과(p.69) → #03 LINEAR FORCE(p.70) → #04 최대 압축(p.71) → #05 뉴턴의 첫 세 가지 법칙(p.72) → p.73 DIRECTIONAL FACTORS",
      "extra": "CH 2 (1) — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · TGM 7판 CH 2 THE STAR SYSTEM TRIAD (1) p.60~72(#01~#06 · #01~#05) · p.60 CHAPTER 2 THE STAR SYSTEM TRIAD 디바이더 · p.67 CHAPTER 2 INTRODUCTION TO MECHANICS 디바이더 · p.73은 CHAPTER 2 DIRECTIONAL FACTORS 디바이더(다음 섹션 p.74~)",
      "line": "골프는 세 축이에요 — 세 가지 의무(플랫한 왼 손목·클럽헤드 래그 프레슈어 포인트·곧은 플레인 라인)를 지키고, 어드레스·탑·피니쉬 세 스테이션을 거쳐서, 클럽샤프트(경사면)·클럽헤드(프레슈어 포인트)·클럽페이스(왼 손목) 세 기능을 제어해요. LAG는 손목 모양이 아니라 압력이고, 골프의 원리는 압축 라인이에요 — 메카닉은 압축 라인을 ‘만드는 것’, 비밀은 ‘유지하는 것’. Feel이 아니라 Mechanics에서 Feel을 배워요."
    },
    {
      "id": "ch2-directional-factors",
      "num": "㊹",
      "en": "Directional Factors (2) — #01 ~ #09 (p.73~82)",
      "ko": "CH 2 두 번째 묶음 · #01~#09 · 방향 제어 · 리딩 에지 · 듀얼 센터 · D-Plane",
      "ref": "CH 2 · p.73~82",
      "label": "Directional Factors",
      "summary": "TGM 7판 CH 2 DIRECTIONAL FACTORS (2) (p.73~82 · #01~#09) — “완벽한 써클 모션의 또 다른 필요성은 방향 제어를 위한 것이다. 볼의 방향은 분리 시 클럽페이스의 리딩 에지에 대해 항상 올바른 앵글을 유지해야 한다.”(p.73 디바이더) p.74 #01 CONSERVATION OF MOMENTUM: “100 MPH로 임팩트에 접근하는 클럽헤드는 분리시 80 MPH로 느려져 볼에 속도를 인계한다.” “볼은 약 70 MPH(100 MPH 접근 속도의 70%)로 클럽을 떠나면서 볼이 150 MPH의 속도를 얻는다 (스매쉬 팩터).” “볼은 클럽헤드 “접근” 속도의 70%만 얻고 클럽헤드 “분리” 속도의 100%를 얻는다.” p.75 #02: ““완벽한 써클” 모션의 또 다른 필요성은 방향 제어를 위한 것이다.” “임팩트에서 클럽페이스가 “오픈”, “클로즈”, “스퀘어”등 스윙 아크(회전 반경)에 대해 일정한 관계를 유지하는 경우 아크의 한 지점(임팩트)에서 전달되는 방향은 항상 설정된 클럽페이스(스윗 스팟 임팩트)와 같다.” “또한 지렛대는 임팩트에서 전개 확장에서 1인치 이상 완전히 확장되지 않아야 한다.” “클럽헤드 아크가 지면에 닿기 전에 클럽페이스가 볼을 치는 위치에 있어야 한다.” “임팩트 순간 클럽페이스가 스윗 스팟을 유지하기 위해서는 클럽헤드 아크 반경이 짧아져야 한다.” “그렇지 않으면 클럽이 바닥에 눕혔던 곳 지면으로 이동하여 뒷땅이 발생한다.” “클럽헤드가 지면에 정확한 “Soled”이 되면 어드레스에서 볼은 클럽페이스의 토우에 있지만 임팩트에서는 “페이스 센터”에 있게 된다.” “이 모든 것이 깨끗한 픽업을 위한 기하학이다” p.76 #03: “볼의 방향은 분리 시 클럽페이스의 리딩 에지에 대해 항상 올바른 앵글을 유지해야 한다.” “또한, 리딩 에지가 기울어지면 클럽페이스 정렬이 변경된다.” “토우 업 - 왼쪽.” “토우 다운 - 오른쪽.” “또한, 이드레스 플레인 앵글은 임팩트에서 클럽 샤프트는 타겟방향으로 기울어져야 한다(Lean).” p.77 #04: “골프 스트로크의 앵귤러 모션(Angular Motion)은 듀얼 센터가 존재한다.” “한 센터는 클럽헤드 전체를 위한 것이고 다른 센터는 클럽페이스 위치를 위한 것이다.” “임팩트 중에 Horizontal Hinge Action(Swinging)의 편차는 방향(클럽페이스)에 상당한 변화를 줄 수 있지만 궤적(클럽헤드)에는 거의 변화가 없다.” “Vertical Hinge Action의 편차는 클럽헤드 궤적에 큰 변화를 줄 수 있지만 방향은 거의 변화가 없다.” “플랫한 플레인에서 Angled Hinge Action은 Horizontal Hinge에 근접해지고 플레인이 업라이트해 지면 Vertical Hinge에 근접해진다.” p.78 #05: “볼의 방향은 모든 클럽헤드 포스가 하나의 라인에 집중되면 방향이 안정화되고 적절한 거리가 만들어진다.” “스핀 생산력 벡터는 정렬에 상관없이 탄도 제어나 스핀 제어가 손실될 수 있지만 스핀은 실제 볼의 플라이트 라인 플레인(볼이 날아가는 방향)에서 만들어져 다른 벡터의 정렬을 방해하지 않는다.” “볼은 임팩트 분리 시점에서 클럽페이스를 떠난다.” p.79 #06: “임팩트 포스는 볼의 방향으로 회전하는 클럽페이스와 접촉하면서 써클 패스(클럽헤드 궤도)에 의해 볼을 운반한다.” “임팩트 동안에 타겟 라인과 적절한 관계를 위해 설계된 클럽 헤드의휵-페이스 정렬은 공을 임팩트(tangential) 플레인에서 로우 포인트(chord) 플레인으로 궤도로 전환 시킨다.” “클럽샤프트 기울임(Lean)” p.80 #07 IMPACT PHYSICS / CONSERVATION OF MOMENTUM: “직선형(linear) 충돌 물체(클럽헤드)는 접근 속도보다 빠른 속도로 분리될 수 없다.” “접근율에 대한 분리율 비율이 탄력성이며 반발 계수라고도 한다.” “좋은 골프볼의 탄력성은 80%이지만 고속에서는 70% 이하로 감소한다.” “물론 압축 누설이 있으면 탄력성이 더 떨어진다.” p.81 #08: “정확한 기하학적 정렬에서 접근 속도의 80% 이상으로 볼이 클럽에서 떠나지 않는다.” “100 MPH로 임팩트에 접근하는 클럽헤드는 분리시 80 MPH로 느려져 볼에 속도를 인계한다. 볼은 약 70 MPH(100 MPH 접근 속도의 70%)로 클럽을 떠나면서 볼이 150 MPH의 속도를 얻는다 (스매쉬 팩터).” “볼은 클럽헤드 “접근” 속도의 70%만 얻고 클럽헤드 “분리” 속도의 100%를 얻는다. 임팩트 후 클럽헤드의 “무거운” 느낌(프레슈어 포인트 #3)은 마치 볼이 실제로 오래 사라졌음에도 불구하고 임팩트 느낌이 오래 지속되는 것을 말한다.” p.82 #09: “임팩트 및 임팩트 분리에서 방향(앵글)과 포스가 같으면 클럽페이스 리딩 에지에 스퀘어인 결과 포스 벡터를 만든다.” “압축(LOC)의 라인이 수직 중심선에 없으면 스핀의 축은 기울어진다.” “이러한 기울기는 임팩트 정렬에 비례하며 유일한 방향성 조작에 이용할 수 있다(D-Plane).” “마찰은 벤투리 효과 액션에 의해 회전하는 볼이 지면에 닿을 때 볼에 “Bite”의 양을 결정한다.” p.83은 CHAPTER 2 PLANE OF MOTION (+ HINGE MOTION) 디바이더 — 다음 섹션(p.84 #01 ON PLANE MOTION부터).",
      "keys": [
        {
          "n": "p.73 디바이더 · 방향 제어 = 완벽한 써클의 두 번째 이유",
          "t": "p.73 디바이더 — 완벽한 써클 모션의 또 다른 필요성은 방향 제어를 위한 것이다 · 볼의 방향은 분리 시 클럽페이스의 리딩 에지에 대해 항상 올바른 앵글을 유지해야 한다 (CHAPTER 2 DIRECTIONAL FACTORS)",
          "d": "완벽한 써클 모션의 또 다른 필요성은 방향 제어를 위한 것이다. 볼의 방향은 분리 시 클럽페이스의 리딩 에지에 대해 항상 올바른 앵글을 유지해야 한다. — p.73 CHAPTER 2 DIRECTIONAL FACTORS 디바이더(스윙 연속 사진 + CHAPTER 2 / DIRECTIONAL FACTORS · p.74부터 #01)."
        },
        {
          "n": "#01 CONSERVATION OF MOMENTUM · 스매쉬 팩터",
          "t": "#01 CONSERVATION OF MOMENTUM — 100 MPH로 임팩트에 접근하는 클럽헤드는 분리시 80 MPH로 느려져 볼에 속도를 인계한다 · 볼은 약 70 MPH(100 MPH 접근 속도의 70%)로 클럽을 떠나면서 볼이 150 MPH의 속도를 얻는다 (스매쉬 팩터) · 볼은 클럽헤드 “접근” 속도의 70%만 얻고 클럽헤드 “분리” 속도의 100%를 얻는다",
          "d": "100 MPH로 임팩트에 접근하는 클럽헤드는 분리시 80 MPH로 느려져 볼에 속도를 인계한다. 볼은 약 70 MPH(100 MPH 접근 속도의 70%)로 클럽을 떠나면서 볼이 150 MPH의 속도를 얻는다 (스매쉬 팩터). 볼은 클럽헤드 “접근” 속도의 70%만 얻고 클럽헤드 “분리” 속도의 100%를 얻는다."
        },
        {
          "n": "#02 오픈·클로즈·스퀘어 ↔ 스윙 아크 · 스윗 스팟 임팩트 · 뒷땅",
          "t": "#02 DIRECTIONAL FACTORS — “완벽한 써클” 모션의 또 다른 필요성은 방향 제어를 위한 것이다 · 클럽페이스가 “오픈”, “클로즈”, “스퀘어”등 스윙 아크(회전 반경)에 대해 일정한 관계를 유지하는 경우 아크의 한 지점(임팩트)에서 전달되는 방향은 항상 설정된 클럽페이스(스윗 스팟 임팩트)와 같다 · 지렛대는 1인치 이상 완전히 확장되지 않아야 · 클럽헤드 아크 반경이 짧아져야 · 뒷땅 · “Soled” → “페이스 센터” · 이 모든 것이 깨끗한 픽업을 위한 기하학이다",
          "d": "“완벽한 써클” 모션의 또 다른 필요성은 방향 제어를 위한 것이다. 임팩트에서 클럽페이스가 “오픈”, “클로즈”, “스퀘어”등 스윙 아크(회전 반경)에 대해 일정한 관계를 유지하는 경우 아크의 한 지점(임팩트)에서 전달되는 방향은 항상 설정된 클럽페이스(스윗 스팟 임팩트)와 같다. 또한 지렛대는 임팩트에서 전개 확장에서 1인치 이상 완전히 확장되지 않아야 한다. 클럽헤드 아크가 지면에 닿기 전에 클럽페이스가 볼을 치는 위치에 있어야 한다. 임팩트 순간 클럽페이스가 스윗 스팟을 유지하기 위해서는 클럽헤드 아크 반경이 짧아져야 한다. 그렇지 않으면 클럽이 바닥에 눕혔던 곳 지면으로 이동하여 뒷땅이 발생한다. 클럽헤드가 지면에 정확한 “Soled”이 되면 어드레스에서 볼은 클럽페이스의 토우에 있지만 임팩트에서는 “페이스 센터”에 있게 된다. 이 모든 것이 깨끗한 픽업을 위한 기하학이다."
        },
        {
          "n": "#03 리딩 에지 · 토우 업/다운 · 클럽 샤프트 기울임(Lean)",
          "t": "#03 DIRECTIONAL FACTORS — 볼의 방향은 분리 시 클럽페이스의 리딩 에지에 대해 항상 올바른 앵글을 유지해야 한다 · 리딩 에지가 기울어지면 클럽페이스 정렬이 변경된다 · 토우 업 - 왼쪽 · 토우 다운 - 오른쪽 · 이드레스 플레인 앵글은 임팩트에서 클럽 샤프트는 타겟방향으로 기울어져야 한다(Lean)",
          "d": "볼의 방향은 분리 시 클럽페이스의 리딩 에지에 대해 항상 올바른 앵글을 유지해야 한다. 또한, 리딩 에지가 기울어지면 클럽페이스 정렬이 변경된다. 토우 업 - 왼쪽. 토우 다운 - 오른쪽. 또한, 이드레스 플레인 앵글은 임팩트에서 클럽 샤프트는 타겟방향으로 기울어져야 한다(Lean). — 원문 “이드레스”(어드레스의 오타로 추정) 표기 그대로."
        },
        {
          "n": "#04 듀얼 센터 · Horizontal·Vertical·Angled Hinge 편차",
          "t": "#04 DIRECTIONAL FACTORS — 앵귤러 모션(Angular Motion)은 듀얼 센터가 존재한다 · 한 센터는 클럽헤드 전체를 위한 것, 다른 센터는 클럽페이스 위치를 위한 것 · Horizontal Hinge Action(Swinging)의 편차는 방향(클럽페이스)에 상당한 변화, 궤적(클럽헤드)에는 거의 변화가 없다 · Vertical Hinge Action의 편차는 클럽헤드 궤적에 큰 변화, 방향은 거의 변화가 없다 · Angled Hinge Action은 플랫한 플레인에서 Horizontal Hinge에, 업라이트해 지면 Vertical Hinge에 근접",
          "d": "골프 스트로크의 앵귤러 모션(Angular Motion)은 듀얼 센터가 존재한다. 한 센터는 클럽헤드 전체를 위한 것이고 다른 센터는 클럽페이스 위치를 위한 것이다. 임팩트 중에 Horizontal Hinge Action(Swinging)의 편차는 방향(클럽페이스)에 상당한 변화를 줄 수 있지만 궤적(클럽헤드)에는 거의 변화가 없다. Vertical Hinge Action의 편차는 클럽헤드 궤적에 큰 변화를 줄 수 있지만 방향은 거의 변화가 없다. 플랫한 플레인에서 Angled Hinge Action은 Horizontal Hinge에 근접해지고 플레인이 업라이트해 지면 Vertical Hinge에 근접해진다."
        },
        {
          "n": "#05 하나의 라인에 집중 · 스핀 생산력 벡터",
          "t": "#05 DIRECTIONAL FACTORS — 볼의 방향은 모든 클럽헤드 포스가 하나의 라인에 집중되면 방향이 안정화되고 적절한 거리가 만들어진다 · 스핀 생산력 벡터 · 스핀은 실제 볼의 플라이트 라인 플레인(볼이 날아가는 방향)에서 만들어져 다른 벡터의 정렬을 방해하지 않는다 · 볼은 임팩트 분리 시점에서 클럽페이스를 떠난다",
          "d": "그림: 도해 1컷(CLUBFACE IMPACT POSITION · ARC OF APPROACH · ANGLE OF APPROACH · SAME IMPACT POINT · CENTER LINES BOTH STRAIGHT · M · CL · CF · LOC · OF · RD · RF · CLUBFACE SEPARATION POSITION). 볼의 방향은 모든 클럽헤드 포스가 하나의 라인에 집중되면 방향이 안정화되고 적절한 거리가 만들어진다. 스핀 생산력 벡터는 정렬에 상관없이 탄도 제어나 스핀 제어가 손실될 수 있지만 스핀은 실제 볼의 플라이트 라인 플레인(볼이 날아가는 방향)에서 만들어져 다른 벡터의 정렬을 방해하지 않는다. 볼은 임팩트 분리 시점에서 클럽페이스를 떠난다."
        },
        {
          "n": "#06 써클 패스 · 클럽 헤드의 휵-페이스 정렬 · tangential → chord",
          "t": "#06 DIRECTIONAL FACTORS — 임팩트 포스는 볼의 방향으로 회전하는 클럽페이스와 접촉하면서 써클 패스(클럽헤드 궤도)에 의해 볼을 운반한다 · 타겟 라인과 적절한 관계를 위해 설계된 클럽 헤드의휵-페이스 정렬 · 공을 임팩트(tangential) 플레인에서 로우 포인트(chord) 플레인으로 궤도로 전환 · 클럽샤프트 기울임(Lean)",
          "d": "그림: 사진 1컷(티 위 공 뒤 클럽페이스 — 초록·회색 배경에 빨간 가로선·파란 사선). 임팩트 포스는 볼의 방향으로 회전하는 클럽페이스와 접촉하면서 써클 패스(클럽헤드 궤도)에 의해 볼을 운반한다. 임팩트 동안에 타겟 라인과 적절한 관계를 위해 설계된 클럽 헤드의휵-페이스 정렬은 공을 임팩트(tangential) 플레인에서 로우 포인트(chord) 플레인으로 궤도로 전환 시킨다. 클럽샤프트 기울임(Lean) — 원문 “의휵”(축의 오타로 추정) 표기 그대로."
        },
        {
          "n": "#07 IMPACT PHYSICS · 탄력성 = 반발 계수 80% → 70% 이하",
          "t": "#07 IMPACT PHYSICS / CONSERVATION OF MOMENTUM — 직선형(linear) 충돌 물체(클럽헤드)는 접근 속도보다 빠른 속도로 분리될 수 없다 · 접근율에 대한 분리율 비율이 탄력성(반발 계수) · 좋은 골프볼의 탄력성은 80%이지만 고속에서는 70% 이하로 감소 · 압축 누설이 있으면 더 떨어진다",
          "d": "IMPACT PHYSICS / CONSERVATION OF MOMENTUM — 직선형(linear) 충돌 물체(클럽헤드)는 접근 속도보다 빠른 속도로 분리될 수 없다. 접근율에 대한 분리율 비율이 탄력성이며 반발 계수라고도 한다. 좋은 골프볼의 탄력성은 80%이지만 고속에서는 70% 이하로 감소한다. 물론 압축 누설이 있으면 탄력성이 더 떨어진다."
        },
        {
          "n": "#08 80% 한계 · 스매쉬 팩터 · “무거운” 느낌(PP#3)",
          "t": "#08 DIRECTIONAL FACTORS — 정확한 기하학적 정렬에서 접근 속도의 80% 이상으로 볼이 클럽에서 떠나지 않는다 · 100 MPH → 80 MPH → 볼 약 70 MPH → 150 MPH(스매쉬 팩터) · “접근” 속도의 70% + “분리” 속도의 100% · 임팩트 후 클럽헤드의 “무거운” 느낌(프레슈어 포인트 #3)",
          "d": "그림: 사진 1컷(Titleist 클럽페이스와 티 위의 공). 정확한 기하학적 정렬에서 접근 속도의 80% 이상으로 볼이 클럽에서 떠나지 않는다. 100 MPH로 임팩트에 접근하는 클럽헤드는 분리시 80 MPH로 느려져 볼에 속도를 인계한다. 볼은 약 70 MPH(100 MPH 접근 속도의 70%)로 클럽을 떠나면서 볼이 150 MPH의 속도를 얻는다 (스매쉬 팩터). 볼은 클럽헤드 “접근” 속도의 70%만 얻고 클럽헤드 “분리” 속도의 100%를 얻는다. 임팩트 후 클럽헤드의 “무거운” 느낌(프레슈어 포인트 #3)은 마치 볼이 실제로 오래 사라졌음에도 불구하고 임팩트 느낌이 오래 지속되는 것을 말한다."
        },
        {
          "n": "#09 압축(LOC) 라인 · D-Plane · “Bite”",
          "t": "#09 DIRECTIONAL FACTORS — 임팩트 및 임팩트 분리에서 방향(앵글)과 포스가 같으면 클럽페이스 리딩 에지에 스퀘어인 결과 포스 벡터를 만든다 · 압축(LOC)의 라인이 수직 중심선에 없으면 스핀의 축은 기울어진다 · 임팩트 정렬에 비례하며 유일한 방향성 조작에 이용(D-Plane) · 마찰 · 벤투리 효과 → 볼에 “Bite”의 양 결정",
          "d": "그림: 도해 1컷(CLUBFACE IMPACT POSITION · RD · I · M · CF · LOC · SAME IMPACT POINT · CENTER LINE - CURVED · SAME CENTER LINE - STRAIGHT · RD · RF · LF · CF · LOC · CLUBFACE SEPARATION POSITION). 임팩트 및 임팩트 분리에서 방향(앵글)과 포스가 같으면 클럽페이스 리딩 에지에 스퀘어인 결과 포스 벡터를 만든다. 압축(LOC)의 라인이 수직 중심선에 없으면 스핀의 축은 기울어진다. 이러한 기울기는 임팩트 정렬에 비례하며 유일한 방향성 조작에 이용할 수 있다(D-Plane). 마찰은 벤투리 효과 액션에 의해 회전하는 볼이 지면에 닿을 때 볼에 “Bite”의 양을 결정한다."
        },
        {
          "n": "CH 2 (2) 원문 표기 주의",
          "t": "CH 2 (2) 원문 표기 주의 — “이드레스” · “의휵-페이스” · “스퀘어인” · “스매쉬 팩터” · “뒷땅” · “접근율에 대한 분리율 비율” · “업라이트해 지면” · “Soled”",
          "d": "원문 표기 그대로: p.76 “이드레스”(어드레스의 오타로 추정) · p.79 “클럽 헤드의휵-페이스 정렬은”(축의 오타로 추정) · p.82 “스퀘어인” · p.74·p.81 “스매쉬 팩터” · p.75 “뒷땅”·“Soled” · p.80 “접근율에 대한 분리율 비율” · p.77 “업라이트해 지면”."
        },
        {
          "n": "p.83 경계 — PLANE OF MOTION (+ HINGE MOTION) 디바이더",
          "t": "p.83 CHAPTER 2 PLANE OF MOTION (+ HINGE MOTION) 디바이더 · p.84 #01 ON PLANE MOTION부터 다음 단원(45) — 44단원은 p.73~82에서 깔끔하게 끊음",
          "d": "p.83 CHAPTER 2 PLANE OF MOTION (+ HINGE MOTION) 디바이더(사진 3컷 1. Angled Hinge · 2. Horizontal Hinge · 3. Vertical Hinge + “골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다.” · “방향 제어는 클럽페이스 정렬 제어를 의미한다.” · 클로즈(Close)와 레이백(Lay-back) 모션) · p.84 #01 ON PLANE MOTION — 45단원은 p.83~부터 · 44단원은 p.73~82(#01~#09)에서 깔끔하게 끊음."
        }
      ],
      "formula": "p.73 디바이더 → #01 CONSERVATION OF MOMENTUM(p.74) → #02(p.75) → #03(p.76) → #04(p.77) → #05(p.78) → #06(p.79) → #07 IMPACT PHYSICS / CONSERVATION OF MOMENTUM(p.80) → #08(p.81) → #09(p.82) → p.83 PLANE OF MOTION (+ HINGE MOTION) 디바이더",
      "extra": "CH 2 (2) — 원문 p.75 “뒷땅이 발생한다” 직접 언급 → 증상 ‘뒤땅·스쿠핑(fat)’ 연결 · TGM 7판 CH 2 DIRECTIONAL FACTORS (2) p.73~82(#01~#09) · p.73 CHAPTER 2 DIRECTIONAL FACTORS 디바이더 · p.83 CHAPTER 2 PLANE OF MOTION (+ HINGE MOTION) 디바이더(다음 섹션 p.84~)",
      "line": "방향은 리딩 에지가 정해요 — 볼은 분리되는 순간 클럽페이스 리딩 에지가 향하는 앵글 그대로 날아가요. 클럽페이스가 오픈·클로즈·스퀘어든 스윙 아크와의 관계가 일정하고 스윗 스팟에 맞아야 방향이 안정돼요. Horizontal Hinge가 어긋나면 방향이, Vertical Hinge가 어긋나면 궤적이 흔들리고, Angled Hinge는 플랫하면 Horizontal에·업라이트하면 Vertical에 가까워져요. 클럽헤드 아크 반경이 길어지면 바닥에 먼저 닿아 뒷땅 — 아크를 짧게 유지하고, 클럽 샤프트는 타겟 방향으로 살짝 기울여(Lean) 임팩트하세요."
    },
    {
      "id": "ch2-plane-hinge-motion",
      "num": "㊺",
      "en": "Plane of Motion + Hinge Motion — #01 ~ #09 (p.83~92)",
      "ko": "CH 2 세 번째 묶음 · #01~#09 · 플랫한 경사면 · 클럽샤프트 유지 · 클로즈/레이백 · 3개의 힌지 · 어큐뮬레이터 #3",
      "ref": "CH 2 · p.83~92",
      "label": "Plane of Motion",
      "summary": "TGM 7판 CH 2 PLANE OF MOTION (+ HINGE MOTION) (p.83~92 · #01~#09) — p.83 CHAPTER 2 PLANE OF MOTION (+ HINGE MOTION) 디바이더: “골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다. 클럽샤프트는 이 경사면에서 흔들리지 않고 왜글에서 팔로우-스로우까지 그대로 유지돼야 한다.” “방향 제어는 클럽페이스 정렬 제어를 의미한다. 임팩트에서 클럽페이스는 두 가지 모션 클로즈(Close) 와 레이백(Lay-back)을 할 수 있다.”(체크 3개 — Horizontal / Vertical / Angled) p.84 #01 ON PLANE MOTION: “골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다.” “클럽샤프트는 이 경사면에서 흔들리지 않고 왜글에서 팔로우-스로우까지 그대로 유지돼야 한다.” “여기에는 오른 팔목은 오른 팔목 플라잉 웨지로 클럽샤프트와 동일한 관계이며 Stroke마다 플레인에서 인-라인(오른팔목 플라잉 웨지)으로 오른 팔목을 유지해야 한다.” “다음 스트로크 중에 오른 팔꿈치와 오른 팔목이 타겟(딜리버리 라인)을 향하도록 손을 유도하는 작살 던지기와 비슷하다.” p.85 #02: “클럽샤프트와 클럽헤드는 원심력에 의해 길항되는 느낌이 있어야 한다.” “클럽샤프트는 스윗 스팟 주위에서 회전하며 임팩트를 제외하고 클럽샤프트는 두 플레인(플레인 앵글, 플레인 라인)을 오가며 이동할 수 있다.” “두 플레인은 항상 래그 프레슈어 포인트를 통과한다.” “임팩트를 제외하고, 클럽페이스가 “온 플레인”으로 설정되면 클럽샤프트는 두 플레인 모두에 대한 시각적 등등물(Arc&Angle of Approach)이 있다.” p.86 #03: ““온 플레인”에 대한 매우 간단한 정확한 검사는 클럽샤프트가 지면과 평행한 때마다 경사면의 베이스 라인과 평행하게 유지하는 것이다.” “베이스 라인은 일반적으로 타겟 라인(The Line of Flight)이기도 하다.” “평행에서 벗어나면 샤프트 끝은 지면에 가장 가까운 곳을 가리켜야 하며 기울어진 플레인의 베이스 라인 또는 해당 라인의 연장선을 가리켜야 한다.” “스타드 업에서 클럽헤드는 플레인에서 3차원 임팩트와 평행(Up, In, Back)으로 움직이지 않으면 정확성이 사라진다.” “즉, 오른 팔목 테이크어웨이로 인해 클럽헤드는 위로, 안으로, 뒤쪽으로 즉시 동시에 움직여야 한다.” p.87 #04 BASIC PLANES & HINGING: “방향 제어는 클럽페이스 정렬 제어를 의미한다.” “클럽페이스는 클럽페이스 모션이 아니라 그립 및 볼 위치에 의한 클럽페이스 “위치(포지션)”이다.” “두 개의 모션 중 하나 또는 다른 하나 또는 둘 다를 사용할 수 있다.” p.88 #05: “이러한 모션은 신체로 가능한 3개의 힌지(Horizontal, Vertical, Angled)을 만들어 3개의 베이직 플레인(Floors, Walls, Pitched roofs)에서 나타낼 수 있다.” “스윙 궤도를 제외하고 힌지 모션은 아무것도 변경되지 않는다.” “그러나 어큐뮬레이터 #3에 의한 임팩트 정렬로 손을 실제 회전시키는 “릴리즈 롤”(스위블)이 있다.” “선택한 힌지 액션을 실행한 후에 스위블은 퍼니쉬(8-12)를 하기 위해 다시 손을 온 플레인 상태로 스냅 롤링하는 데 유용하다.” “이것이 힌지의 기하학이다.” p.89 #06: “'힌지의 물리학'은 Hitting or Swinging에서 회전하는 바디 및/또는 궤도를 도는 팔에 의해 실제로 진단된다.” “연습 드릴을 위해 훈련된 왼손으로 제로 피벗을 사용하여 세 개의 힌지 액션을 구별하면서 앞뒤로 계속 스윙한다.” “첫째, 클럽 없이; 짧은 클럽으로; 그런 다음 왼손만으로; 마지막으로 두 손으로 오른 팔목을 사용하여 피벗 모션을 증가시켜야 한다.” “하나의 액션만 훈련하는 것은 그 차이를 알 수 없으므로 도움이 되지 않는다.” “여기서 배워야 할 요점은 솔겟한 원 손목 때문에 클럽은 항상 팔과 같은 RPM으로 이동해야 하며 선택한 래그 보딩 실차를 위해 클럽헤드 속도와 관계없이 의도된 힌지를 재현 한다는 것이다.” p.90 #07: “클럽페이스의 꾸준한 “스퀘어” 힌지 모션은 임팩트 중에 클럽페이스 정렬을 제어한다.” “퍼터를 제외한다는 모든 클럽은 클럽샤프트와 관련하여 샤프트가 기울어져(Lean) 만들어진 훅 페이스에 의한 기준점이 필요하다.” “임팩트 픽스에서 원 손목을 플랫, 버티컬로 그립을 하면 임팩트에서 다시 플랫하고 버티컬로 클럽페이스가 올바르게 정렬된다.” “끊임없이 Hinging을 체크해야 한다.” p.91 #08: “짧은 칩샷에서 클럽이 45도 정도에 멈추었을 때 Horizontal Hinging는 클럽 토우가 플레인을 따라 가리킨다.” “Angled Hinging은 플레인 라인을 가로질러 약 45도” “Vertical Hinging은 클럽페이스가 하늘을 향하면서 플레인 라인을 가로질러 약 90도” “항상 연관된 베이직 플레인에 수직(버티컬)인 플랫한 원 손목을 사용해야 한다.” “버티컬이 아닌 원 손목의 “Over Roll” 또는 “Under Roll”은 다른 형태의 클럽헤드 허비(Throwaway)와 임팩트에서 클럽페이스 정렬을 불규칙하게 만든다.” “항상 리듬이 세가지 힌징의 차이점을 만든다.” p.92 #09: “리듬의 핵심은 어큐뮬레이터 #3이다.” “각 힌지 액션에서 어큐뮬레이터 #3은 상대적인 클럽헤드 이동량을 변화시킨다는 것이다.” “Dual Horizontal Hinging은 가장 긴 이동 거리를 Dual Vertical Hinging은 가장 짧은 이동 거리를 갖는다.” “이는 어큐뮬레이터 #3의 “롤 특성”과 일치하며 적절한 리듬을 만들기 위해 실행되어야 한다.” “제로 어큐뮬레이터 #3을 사용하여 위의 드릴을 수행하면 모든 래그 로딩 및 힌지 액션이 Angled Hinging 이동성을 갖는다는 것을 알 수 있다.” p.93은 CHAPTER 2 ON PLANE ACCELERATION (+ THE WRISTCOCK) 디바이더 — 다음 섹션(p.94 #01 ANGULAR MOTION부터).",
      "keys": [
        {
          "n": "p.83 디바이더 · PLANE OF MOTION + HINGE MOTION",
          "t": "p.83 디바이더 — 골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다 · 클럽샤프트는 이 경사면에서 흔들리지 않고 왜글에서 팔로우-스로우까지 그대로 유지돼야 한다 · 방향 제어는 클럽페이스 정렬 제어를 의미한다 · 임팩트에서 클럽페이스는 두 가지 모션 클로즈(Close) 와 레이백(Lay-back)을 할 수 있다 (CHAPTER 2 PLANE OF MOTION + HINGE MOTION)",
          "d": "CHAPTER 2 PLANE OF MOTION (+ HINGE MOTION) 디바이더 — 사진 3컷 1. Angled Hinge · 2. Horizontal Hinge · 3. Vertical Hinge. PLANE OF MOTION: 골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다. 클럽샤프트는 이 경사면에서 흔들리지 않고 왜글에서 팔로우-스로우까지 그대로 유지돼야 한다. HINGE MOTION: 방향 제어는 클럽페이스 정렬 제어를 의미한다. 임팩트에서 클럽페이스는 두 가지 모션 클로즈(Close) 와 레이백(Lay-back)을 할 수 있다. 체크 3개 — '레이백' 없이 '클로징'(Horizontal) · \"클로징\" 없이 \"레이백\"(Vertical) · 동시에 \"클로징\"과 \"레이백(Angled)\"."
        },
        {
          "n": "#01 ON PLANE MOTION · 오른 팔목 플라잉 웨지 · 인-라인",
          "t": "#01 ON PLANE MOTION — 골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다 · 클럽샤프트는 이 경사면에서 흔들리지 않고 왜글에서 팔로우-스로우까지 그대로 유지돼야 한다 · 오른 팔목은 오른 팔목 플라잉 웨지로 클럽샤프트와 동일한 관계이며 Stroke마다 플레인에서 인-라인(오른팔목 플라잉 웨지)으로 오른 팔목을 유지해야 한다 · 오른 팔꿈치와 오른 팔목이 타겟(딜리버리 라인)을 향하도록 손을 유도하는 작살 던지기와 비슷하다",
          "d": "골프 클럽의 모든 모션은 플랫한 경사면(Inclined Plane)에서 발생한다. 클럽샤프트는 이 경사면에서 흔들리지 않고 왜글에서 팔로우-스로우까지 그대로 유지돼야 한다. 여기에는 오른 팔목은 오른 팔목 플라잉 웨지로 클럽샤프트와 동일한 관계이며 Stroke마다 플레인에서 인-라인(오른팔목 플라잉 웨지)으로 오른 팔목을 유지해야 한다. 다음 스트로크 중에 오른 팔꿈치와 오른 팔목이 타겟(딜리버리 라인)을 향하도록 손을 유도하는 작살 던지기와 비슷하다. — #01 ON PLANE MOTION · 원문 “인-라인(오른팔목 플라잉 웨지)” 표기 그대로."
        },
        {
          "n": "#02 스윗 스팟 주위 회전 · 두 플레인 · 시각적 등등물",
          "t": "#02 PLANE OF MOTION — 클럽샤프트와 클럽헤드는 원심력에 의해 길항되는 느낌이 있어야 한다 · 클럽샤프트는 스윗 스팟 주위에서 회전하며 임팩트를 제외하고는 두 플레인(플레인 앵글, 플레인 라인)을 오가며 이동할 수 있다 · 클럽헤드 \"느낌\"은 프레슈어 포인트 #3의 스윗 스팟 느낌이다(어큐뮬레이터 #3) · 두 플레인은 항상 래그 프레슈어 포인트를 통과한다 · 클럽페이스가 \"온 플레인\"으로 설정되면 두 플레인 모두에 대한 시각적 등등물(Arc&Angle of Approach)이 있다",
          "d": "그림: 도해 1컷(SWEET SPOT PLANE · CLUBSHAFT PLANE · CENTER LINE - CURVED · SAME CENTER LINE - STRAIGHT · INCLINED PLANE · CLUBFACE IMPACT POSITION · SAME IMPACT POINT · CLUBFACE SEPARATION POSITION · SWEET SPOT PLANE). 클럽샤프트와 클럽헤드는 원심력에 의해 길항되는 느낌이 있어야 한다. 그래서, \"클럽샤프트는 달리 언급하지 않는 한 \"플레인 앵글\" 및 \"플레인 라인\"이 있으며 항상 스윗 스팟과 관계가 있다. 클럽샤프트는 스윗 스팟 주위에서 회전하며 임팩트를 제외하고 클럽샤프트는 두 플레인(플레인 앵글, 플레인 라인)을 오가며 이동할 수 있다. 그래서 클럽헤드 \"느낌\"은 프레슈어 포인트 #3의 스윗 스팟 느낌이다(어큐뮬레이터 #3). 두 플레인은 항상 래그 프레슈어 포인트를 통과한다. 임팩트를 제외하고, 클럽페이스가 \"온 플레인\"으로 설정되면 클럽샤프트는 두 플레인 모두에 대한 시각적 등등물(Arc&Angle of Approach)이 있다. — 원문 “등등물”(등가물의 오타로 추정) 표기 그대로."
        },
        {
          "n": "#03 \"온 플레인\" 검사 · 스타드 업 · 3차원 임팩트 평행",
          "t": "#03 PLANE OF MOTION — \"온 플레인\" 검사는 클럽샤프트가 지면과 평행한 때마다 경사면의 베이스 라인과 평행하게 유지하는 것이다 · 베이스 라인은 일반적으로 타겟 라인(The Line of Flight)이기도 하다 · 평행에서 벗어나면 샤프트 끝은 지면에 가장 가까운 곳을 가리켜야 한다 · 스타드 업에서 클럽헤드는 플레인에서 3차원 임팩트와 평행(Up, In, Back)으로 움직이지 않으면 정확성이 사라진다 · 오른 팔목 테이크어웨이로 인해 클럽헤드는 위로, 안으로, 뒤쪽으로 즉시 동시에 움직여야 한다",
          "d": "\"온 플레인\"에 대한 매우 간단한 정확한 검사는 클럽샤프트가 지면과 평행한 때마다 경사면의 베이스 라인과 평행하게 유지하는 것이다. 베이스 라인은 일반적으로 타겟 라인(The Line of Flight)이기도 하다. 평행에서 벗어나면 샤프트 끝은 지면에 가장 가까운 곳을 가리켜야 하며 기울어진 플레인의 베이스 라인 또는 해당 라인의 연장선을 가리켜야 한다. 스타드 업에서 클럽헤드는 플레인에서 3차원 임팩트와 평행(Up, In, Back)으로 움직이지 않으면 정확성이 사라진다. 즉, 오른 팔목 테이크어웨이로 인해 클럽헤드는 위로, 안으로, 뒤쪽으로 즉시 동시에 움직여야 한다. — 원문 “평행한 때마다”(“평행할”의 오타로 추정)·“스타드 업”(스탠드 업의 오타로 추정) 표기 그대로."
        },
        {
          "n": "#04 BASIC PLANES & HINGING · 클럽페이스 \"위치(포지션)\"",
          "t": "#04 BASIC PLANES & HINGING — 방향 제어는 클럽페이스 정렬 제어를 의미한다 · 임팩트에서 클럽페이스는 두 가지 모션 클로즈(Close) 와 레이백(Lay-back)을 할 수 있다 · 클럽페이스는 클럽페이스 모션이 아니라 그립 및 볼 위치에 의한 클럽페이스 \"위치(포지션)\"이다 · 체크 3개 — Horizontal / Vertical / Angled",
          "d": "방향 제어는 클럽페이스 정렬 제어를 의미한다. 임팩트에서 클럽페이스는 두 가지 모션 클로즈(Close) 와 레이백(Lay-back)을 할 수 있다. 클럽페이스는 클럽페이스 모션이 아니라 그립 및 볼 위치에 의한 클럽페이스 \"위치(포지션)\"이다. 두 개의 모션 중 하나 또는 다른 하나 또는 둘 다를 사용할 수 있다. 즉, '레이백' 없이 '클로징'(Horizontal); \"클로징\" 없이 \"레이백\"(Vertical); 동시에 \"클로징\"과 \"레이백(Angled)\"을 사용할 수 있다."
        },
        {
          "n": "#05 3개의 힌지 = 3개의 베이직 플레인 · \"릴리즈 롤\"(스위블)",
          "t": "#05 PLANE OF MOTION — 3개의 힌지(Horizontal, Vertical, Angled)를 만들어 3개의 베이직 플레인(Floors, Walls, Pitched roofs)에서 나타낼 수 있다 · 실제 손의 롤링(어큐뮬레이터 #3)은 그립 타입·클럽페이스 임팩트 픽스의 위치를 변경하지 않는다 · 스윙 궤도를 제외하고 힌지 모션은 아무것도 변경되지 않는다 · \"릴리즈 롤\"(스위블) · 퍼니쉬(8-12) · 스냅 롤링 · 이것이 힌지의 기하학이다",
          "d": "그림: 사진 1컷(10-10-A. Horizontal Hinge.). 이러한 모션은 신체로 가능한 3개의 힌지(Horizontal, Vertical, Angled)을 만들어 3개의 베이직 플레인(Floors, Walls, Pitched roofs)에서 나타낼 수 있다. 손을 수직(Vertical) 또는 평행(Horizontal)하게 해당 베이직 플레인에 유지하면서 손이 재현하도록 교육할 수 있다. 플레인 라인에 따른 \"볼 느낌\"에 클럽페이스가 \"클로즈\"가 발생할 수 있지만 실제 손의 롤링(어큐뮬레이터 #3)은 그립 타입, 클럽페이스 임팩트 픽스의 위치를 변경하지 않는다. 스윙 궤도를 제외하고 힌지 모션은 아무것도 변경되지 않는다. 그러나 어큐뮬레이터 #3에 의한 임팩트 정렬로 손을 실제 회전시키는 \"릴리즈 롤\"(스위블)이 있다. 선택한 힌지 액션을 실행한 후에 스위블은 퍼니쉬(8-12)를 하기 위해 다시 손을 온 플레인 상태로 스냅 롤링하는 데 유용하다. 이것이 힌지의 기하학이다."
        },
        {
          "n": "#06 '힌지의 물리학' · 제로 피벗 드릴 · 팔과 같은 RPM",
          "t": "#06 PLANE OF MOTION — '힌지의 물리학'은 Hitting or Swinging에서 회전하는 바디 및/또는 궤도를 도는 팔에 의해 실제로 진단된다 · 제로 피벗 드릴(클럽 없이→짧은 클럽→왼손만→두 손) · 하나의 액션만 훈련하면 도움이 되지 않는다 · 클럽은 항상 팔과 같은 RPM으로 이동해야 하며 · 솔겟한 원 손목 · 래그 보딩 실차",
          "d": "그림: 사진 1컷(10-10-C. Angle Hinge. — 원문 그대로, Angled의 d 누락으로 추정). '힌지의 물리학'은 Hitting or Swinging에서 회전하는 바디 및/또는 궤도를 도는 팔에 의해 실제로 진단된다. 연습 드릴을 위해 훈련된 왼손으로 제로 피벗을 사용하여 세 개의 힌지 액션을 구별하면서 앞뒤로 계속 스윙한다. 첫째, 클럽 없이; 짧은 클럽으로; 그런 다음 왼손만으로; 마지막으로 두 손으로 오른 팔목을 사용하여 피벗 모션을 증가시켜야 한다. 하나의 액션만 훈련하는 것은 그 차이를 알 수 없으므로 도움이 되지 않는다. 여기서 배워야 할 요점은 솔겟한 원 손목 때문에 클럽은 항상 팔과 같은 RPM으로 이동해야 하며 선택한 래그 보딩 실차를 위해 클럽헤드 속도와 관계없이 의도된 힌지를 재현 한다는 것이다. — 원문 “솔겟한”(솔깃한의 오타로 추정)·“래그 보딩 실차”(래그 로딩 실천의 오타로 추정) 표기 그대로."
        },
        {
          "n": "#07 꾸준한 \"스퀘어\" 힌지 모션 · 훅 페이스 기준점",
          "t": "#07 PLANE OF MOTION — 클럽페이스의 꾸준한 \"스퀘어\" 힌지 모션은 임팩트 중에 클럽페이스 정렬을 제어한다 · 퍼터를 제외한다는 모든 클럽은 샤프트가 기울어져(Lean) 만들어진 훅 페이스에 의한 기준점이 필요하다 · 임팩트 픽스에서 원 손목을 플랫, 버티컬로 그립을 하면 임팩트에서 다시 플랫하고 버티컬로 클럽페이스가 올바르게 정렬된다 · 끊임없이 Hinging을 체크해야 한다",
          "d": "그림: 사진 1컷(10-10-B. Vertical Hinge.). 클럽페이스의 꾸준한 \"스퀘어\" 힌지 모션은 임팩트 중에 클럽페이스 정렬을 제어한다. 퍼터를 제외한다는 모든 클럽은 클럽샤프트와 관련하여 샤프트가 기울어져(Lean) 만들어진 훅 페이스에 의한 기준점이 필요하다. 임팩트 픽스에서 원 손목을 플랫, 버티컬로 그립을 하면 임팩트에서 다시 플랫하고 버티컬로 클럽페이스가 올바르게 정렬된다. 끊임없이 Hinging을 체크해야 한다. — 원문 “퍼터를 제외한다는 모든 클럽은” 표기 그대로."
        },
        {
          "n": "#08 짧은 칩샷 45도 · Horizontal·Angled·Vertical · Over Roll/Under Roll",
          "t": "#08 PLANE OF MOTION — 짧은 칩샷에서 클럽이 45도 정도에 멈추었을 때 Horizontal Hinging는 클럽 토우가 플레인을 따라 가리킨다 · Angled Hinging은 플레인 라인을 가로질러 약 45도 · Vertical Hinging은 클럽페이스가 하늘을 향하면서 플레인 라인을 가로질러 약 90도 · 항상 연관된 베이직 플레인에 수직(버티컬)인 플랫한 원 손목 · \"Over Roll\" 또는 \"Under Roll\" → 다른 형태의 클럽헤드 허비(Throwaway) · 항상 리듬이 세가지 힌징의 차이점을 만든다",
          "d": "짧은 칩샷에서 클럽이 45도 정도에 멈추었을 때 Horizontal Hinging는 클럽 토우가 플레인을 따라 가리킨다. Angled Hinging은 플레인 라인을 가로질러 약 45도, Vertical Hinging은 클럽페이스가 하늘을 향하면서 플레인 라인을 가로질러 약 90도. 항상 연관된 베이직 플레인에 수직(버티컬)인 플랫한 원 손목을 사용해야 한다. 버티컬이 아닌 원 손목의 \"Over Roll\" 또는 \"Under Roll\"은 다른 형태의 클럽헤드 허비(Throwaway)와 임팩트에서 클럽페이스 정렬을 불규칙하게 만든다. 연습 스윙과 같은 리듬으로 볼을 칠 때까지 정렬을 연습해야 하며 항상 리듬이 세가지 힌징의 차이점을 만든다."
        },
        {
          "n": "#09 리듬의 핵심 = 어큐뮬레이터 #3 · Dual Horizontal/Vertical",
          "t": "#09 PLANE OF MOTION — 리듬의 핵심은 어큐뮬레이터 #3이다 · 각 힌지 액션에서 어큐뮬레이터 #3은 상대적인 클럽헤드 이동량을 변화시킨다 · Dual Horizontal Hinging은 가장 긴 이동 거리를, Dual Vertical Hinging은 가장 짧은 이동 거리를 갖는다 · 어큐뮬레이터 #3의 \"롤 특성\" · 제로 어큐뮬레이터 #3 → 모든 래그 로딩 및 힌지 액션이 Angled Hinging 이동성을 갖는다",
          "d": "리듬의 핵심은 어큐뮬레이터 #3이다. 각 힌지 위치가 클럽헤드의 위치를 변경할 때까지 계속해서 손과 어큐뮬레이터 #3을 회전하여 3가지 힌징을 45도 팔 위치에 유지한다. 각 힌지 액션에서 어큐뮬레이터 #3은 상대적인 클럽헤드 이동량을 변화시킨다는 것이다. Dual Horizontal Hinging은 가장 긴 이동 거리를, Dual Vertical Hinging은 가장 짧은 이동 거리를 갖는다. 이는 어큐뮬레이터 #3의 \"롤 특성\"과 일치하며 적절한 리듬을 만들기 위해 실행되어야 한다. 제로 어큐뮬레이터 #3을 사용하여 위의 드릴을 수행하면 모든 래그 로딩 및 힌지 액션이 Angled Hinging 이동성을 갖는다는 것을 알 수 있다."
        },
        {
          "n": "CH 2 (3) 원문 표기 주의",
          "t": "CH 2 (3) 원문 표기 주의 — “등등물” · “평행한 때마다” · “스타드 업” · “10-10-C. Angle Hinge.” · “솔겟한” · “래그 보딩 실차” · “퍼터를 제외한다는” · “세가지”",
          "d": "원문 표기 그대로: p.85 “등등물”(등가물의 오타로 추정) · p.86 “평행한 때마다”(“평행할”의 오타로 추정)·“스타드 업”(“스탠드 업”의 오타로 추정) · p.89 “10-10-C. Angle Hinge.”(Angled의 d 누락으로 추정)·“솔겟한”(솔깃한의 오타로 추정)·“래그 보딩 실차”(래그 로딩 실천의 오타로 추정) · p.90 “퍼터를 제외한다는” · p.91 “세가지”."
        },
        {
          "n": "p.93 경계 — ON PLANE ACCELERATION (+ THE WRISTCOCK) 디바이더",
          "t": "p.93 CHAPTER 2 ON PLANE ACCELERATION (+ THE WRISTCOCK) 디바이더 · p.94 #01 ANGULAR MOTION부터 다음 단원(46) — 45단원은 p.83~92에서 깔끔하게 끊음",
          "d": "p.93 CHAPTER 2 ON PLANE ACCELERATION (+ THE WRISTCOCK) 디바이더(사진 1컷 — 스윙하는 골퍼 + 노란 T 표시 + “어깨 사이의 직추는 원팔이 아닌 어깨 회전의 중심이다…” + “플랫한 원 손목의 언콕킹은 수직 모션인 클럽헤드 움직임(모션)이며, Wristcock은 스윙 반경을 줄여 피벗 및 파워 패키지의 리듬과 가속을 만든다…”) · p.94 #01 ANGULAR MOTION — 46단원은 p.93~부터 · 45단원은 p.83~92(#01~#09)에서 깔끔하게 끊음."
        }
      ],
      "formula": "p.83 디바이더 → #01 ON PLANE MOTION(p.84) → #02(p.85) → #03(p.86) → #04 BASIC PLANES & HINGING(p.87) → #05(p.88) → #06(p.89) → #07(p.90) → #08(p.91) → #09(p.92) → p.93 ON PLANE ACCELERATION (+ THE WRISTCOCK) 디바이더",
      "extra": "CH 2 (3) — 원문 p.91 #08 “다른 형태의 클럽헤드 허비(Throwaway)” 직접 언급 → 증상 ‘캐스팅(casting)’ 연결 · TGM 7판 CH 2 PLANE OF MOTION (+ HINGE MOTION) p.83~92(#01~#09) · p.83 CHAPTER 2 PLANE OF MOTION (+ HINGE MOTION) 디바이더 · p.93 CHAPTER 2 ON PLANE ACCELERATION (+ THE WRISTCOCK) 디바이더(다음 섹션 p.94~)",
      "line": "클럽은 경사면 위를 흔들림 없이 미끄러져야 해요 — 왜글에서 팔로우-스로우까지 클럽샤프트가 그 경사면(인클라인드 플레인)을 벗어나면 샷이 무너져요. 임팩트 때 클럽페이스는 ‘닫히기(클로즈)’와 ‘눕기(레이백)’ 두 가지 동작만 할 수 있고, 그 조합이 Horizontal·Vertical·Angled 세 가지 힌지예요. 칩샷에서 클럽이 45도쯤 멈췄을 때 토우가 플레인을 따라 보이면 Horizontal, 가로질러 45도면 Angled, 하늘을 보고 90도면 Vertical — 이 차이를 만드는 게 리듬이고, 리듬의 핵심은 어큐뮬레이터 #3(왼손)이에요."
    },
    {
      "id": "ch2-acceleration-wristcock",
      "num": "㊻",
      "en": "On Plane Acceleration + The Wristcock — #01 ~ #07 (p.93~100)",
      "ko": "CH 2 네 번째 묶음 · #01~#07 · 어깨 회전의 중심 · Axis Tilt · Wristcock=지렛대 확장 · 추월(Overtaking)=어큐뮬레이터 #3 · FULL EXTENSION=앵귤러 모멘텀",
      "ref": "CH 2 · p.93~100",
      "label": "On Plane Acceleration",
      "summary": "TGM 7판 CH 2 ON PLANE ACCELERATION (+ THE WRISTCOCK) (p.93~100 · #01~#07) — p.93 CHAPTER 2 ON PLANE ACCELERATION (+ THE WRISTCOCK) 디바이더: “어깨 사이의 직추는 원팔이 아닌 어깨 회전의 중심이다.” “\"머리\" 피벗 센터가 권장되지만 진정한 스윙 센터는 바디 포지션과 관계없이, 고정된 머리(Stationary Head)와 발 사이에 있다.” “다음 스트로크에서 \"온 플레인\" 오른 어깨 움직임(모션)은 척추를 기울이는(Axis Tilt) 경우에만 가능하다.” THE WRISTCOCK: “플랫한 원 손목의 언콕킹은 수직 모션인 클럽헤드 움직임(모션)이며, Wristcock은 스윙 반경을 줄여 피벗 및 파워 패키지의 리듬과 가속을 만든다. 이것은 원 손목의 플랫, 레벨 및 버티컬 상태에서 동일하게 적용돼야 한다.” p.94 #01 ANGULAR MOTION: “회전하는 어깨의 중심(직추, 머리)이 움직이면 완벽한 원을 만드는 것은 불가능하다.” “압축 지점에서의 직선 요구 사항은 임펙트에서 첫 번째 지렛대 센터(원 어깨)가 원을 만들며 이동하고 수직 및 수평 센터가 모두 정확하게 일치하면 충족된다.” “중심이 어깨 회전을 따라 움직이면 방향 컨트롤이 안정적으로 된다.” p.95 #02: “어깨 사이의 직추는 원팔이 아닌 어깨 회전의 중심이다.” “\"머리\" 피벗 센터가 권장되지만 진정한 스윙 센터는 바디 포지션과 관계없이 고정된 머리(Stationary Head)와 발 사이에 있다.” “다음 스트로크에서 \"온 플레인\" 오른 어깨 움직임(모션)은 척추를 기울이는(Axis Tilt) 경우에만 가능하다. 여기서 원 어깨는 아무런 도움이 되지 않는다.” “숄더 컨트롤의 기하학은 오른 어깨만 해당되며 오른 어깨의 원 어깨 컨트롤을 위한 가이드라인은 없다.” p.96 #03: “오른 어깨(피벗과 파워 패키지 일부)는 트러스트(원심력, 오른팔), 속도, 방향 및 거리를 매우 정밀하게 이동하여 조정해야 한다. 오른 어깨는 우연히 움직이지 않으며 많은 책임이 있다.” “임팩트 위치의 변화는 임팩트에서 오른 팔꿈치 접힘(벤딩)에 따라 달라질 수 있으며 클럽페이스 정렬이 변경될 수 있다.” “또한 임팩트에서 오른 어깨 위치가 변하면 원 어깨 위치인 지렛대 반경 및 로우 포인트 위치 그리고 어프러치 앵글(Angle of Approach)이 변경된다.” “긴 백 스트로크 숄더 턴(스윙어)은 어프러치 아크(ARC of Approach)를 만들며 짧은 숄더 턴(히터)은 어프러치 앵글(ANGLE of Approach)을 만든다.” p.97 #04 LEVER EXTENSION (배너 THE WRISTCOCK): “플랫한 원 손목의 언콕킹은 수직 모션인 클럽헤드 움직임(모션)이다.” “원 손목(어큐뮬레이터 #2)은 스트로크 패턴에 따라 Cocked 및 Uncocked이 된다.” “일반적으로 릴리즈와 임팩트 사이에 \"Cocked\"에서 \"Level\"로 이동하고 팔로우-스로우 동안에 \"Level\"에서 \"Uncocked\"로 이동한다.” p.98 #05 (도해 2-K #4 & #5 Standard Flail · 2-K #5 VERTICAL WRIST MOTION 노란 박스): “Wristcock은 스윙 반경을 줄여 피벗 및 파워 패키지의 리듬과 가속을 만든다. 이것은 원 손목의 플랫, 레벨 및 버티컬 상태에서 동일하게 적용돼야 한다.” “실제로 짧은 샷과 퍼트에서처럼 완전히 확장되지는 않지만 원 손목의 플랫으로 인해 클럽헤드의 실제 각속도(RPM)는 손과 같다(그림2-K#5 참조).” p.99 #06 (사진 6-A-2. Primary Lever Assembly): “원 손목 언콕킹은 지렛대 확장에만 해당한다.” “\"추월(Overtaking)\"은 어큐뮬레이터 #3의 역할이다.” “따라서 지렛대 RPM(엔드리스 벨트 효과)에 영향을 주지 않으며 영향을 받아서도 안 된다.” “파워 어큐뮬레이터 #3는 인라인 관계와 힌지 액션 정렬을 \"유지\"하거나 \"복귀\"하는 이유로 진정한 클럽헤드 추월 액션이다.” “지렛대 확장률은 어큐뮬레이터 #3 액션을 돕고 FULL EXTENSION까지 트리거(릴리즈 시작) 딜레이에 의해 조절된다.” p.100 #07 FULL EXTENSION (앵귤러 모멘텀): “임팩트 포인트 또는 로우 포인트에 관계없이 스트로크 동안에 언제든지 발생할 수 있으며 항상 존재한다.” “FULL EXTENSION 중에 \"부드러운\" 임팩트를 만들면서 매우 유용하게 단순화 시킬 수 있다.” “다음 스트로크에서 척추 축(Axis Tilt)이 적절하게 기울어지면 회전 모션은 원하는 플레인 라인을 향해 회전 요소의 보정 없이 주어진 정상 플레인으로 움직인다.” “릴리즈 중에 원심력은 Swinger의 원 손목을 언콕해 주고 오른팔 트러스트는 Hitter의 원 손목 언콕을 만든다. 하지만 두 절차는 호환되지 않는다.” p.101은 CHAPTER 2 IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) 디바이더 — 다음 섹션(p.102 #01 CLUBFACE POSITIONING부터).",
      "keys": [
        {
          "n": "p.93 디바이더 · ON PLANE ACCELERATION + THE WRISTCOCK",
          "t": "p.93 디바이더 — 어깨 사이의 직추는 원팔이 아닌 어깨 회전의 중심이다 · \"머리\" 피벗 센터가 권장되지만 진정한 스윙 센터는 바디 포지션과 관계없이, 고정된 머리(Stationary Head)와 발 사이에 있다 · \"온 플레인\" 오른 어깨 움직임(모션)은 척추를 기울이는(Axis Tilt) 경우에만 가능하다 · 플랫한 원 손목의 언콕킹은 수직 모션인 클럽헤드 움직임(모션)이며, Wristcock은 스윙 반경을 줄여 피벗 및 파워 패키지의 리듬과 가속을 만든다 (CHAPTER 2 ON PLANE ACCELERATION + THE WRISTCOCK)",
          "d": "CHAPTER 2 ON PLANE ACCELERATION (+ THE WRISTCOCK) 디바이더 — 사진 1컷(스윙하는 골퍼 + 노란 T 표시). ON PLANE ACCELERATION: 어깨 사이의 직추는 원팔이 아닌 어깨 회전의 중심이다. \"머리\" 피벗 센터가 권장되지만 진정한 스윙 센터는 바디 포지션과 관계없이, 고정된 머리(Stationary Head)와 발 사이에 있다. 다음 스트로크에서 \"온 플레인\" 오른 어깨 움직임(모션)은 척추를 기울이는(Axis Tilt) 경우에만 가능하다. THE WRISTCOCK: 플랫한 원 손목의 언콕킹은 수직 모션인 클럽헤드 움직임(모션)이며, Wristcock은 스윙 반경을 줄여 피벗 및 파워 패키지의 리듬과 가속을 만든다. 이것은 원 손목의 플랫, 레벨 및 버티컬 상태에서 동일하게 적용돼야 한다. — 원문 “직추”(척추의 오타로 추정)·“원팔”(왼팔 표기) 표기 그대로."
        },
        {
          "n": "#01 ANGULAR MOTION · 회전하는 어깨의 중심 · 첫 번째 지렛대 센터(원 어깨)",
          "t": "#01 ANGULAR MOTION — 회전하는 어깨의 중심(직추, 머리)이 움직이면 완벽한 원을 만드는 것은 불가능하다 · 압축 지점에서의 직선 요구 사항은 임펙트에서 첫 번째 지렛대 센터(원 어깨)가 원을 만들며 이동하고 수직 및 수평 센터가 모두 정확하게 일치하면 충족된다 · 중심이 어깨 회전을 따라 움직이면 방향 컨트롤이 안정적으로 된다",
          "d": "회전하는 어깨의 중심(직추, 머리)이 움직이면 완벽한 원을 만드는 것은 불가능하다. 압축 지점에서의 직선 요구 사항은 임펙트에서 첫 번째 지렛대 센터(원 어깨)가 원을 만들며 이동하고 수직 및 수평 센터가 모두 정확하게 일치하면 충족된다. 중심이 어깨 회전을 따라 움직이면 방향 컨트롤이 안정적으로 된다. — 배너 ON PLANE ACCELERATION · 원문 “임펙트에서”(임팩트의 오타로 추정) 표기 그대로."
        },
        {
          "n": "#02 어깨 회전의 중심 · Axis Tilt · 숄더 컨트롤은 오른 어깨만",
          "t": "#02 어깨 사이의 직추는 원팔이 아닌 어깨 회전의 중심이다 — \"머리\" 피벗 센터가 권장되지만 진정한 스윙 센터는 바디 포지션과 관계없이 고정된 머리(Stationary Head)와 발 사이에 있다 · \"온 플레인\" 오른 어깨 움직임(모션)은 척추를 기울이는(Axis Tilt) 경우에만 가능하다 · 원 어깨는 아무런 도움이 되지 않는다 · 숄더 컨트롤의 기하학은 오른 어깨만 해당되며 원 어깨 컨트롤을 위한 가이드라인은 없다",
          "d": "어깨 사이의 직추는 원팔이 아닌 어깨 회전의 중심이다. \"머리\" 피벗 센터가 권장되지만 진정한 스윙 센터는 바디 포지션과 관계없이 고정된 머리(Stationary Head)와 발 사이에 있다. 다음 스트로크에서 \"온 플레인\" 오른 어깨 움직임(모션)은 척추를 기울이는(Axis Tilt) 경우에만 가능하다. 여기서 원 어깨는 아무런 도움이 되지 않는다. 숄더 컨트롤의 기하학은 오른 어깨만 해당되며 오른 어깨의 원 어깨 컨트롤을 위한 가이드라인은 없다."
        },
        {
          "n": "#03 오른 어깨의 책임 · 오른 팔꿈치 접힘(벤딩) · ARC / ANGLE of Approach",
          "t": "#03 오른 어깨의 책임 — 오른 어깨(피벗과 파워 패키지 일부)는 트러스트(원심력, 오른팔), 속도, 방향 및 거리를 매우 정밀하게 이동하여 조정해야 한다 · 오른 어깨는 우연히 움직이지 않으며 많은 책임이 있다 · 임팩트 위치의 변화는 오른 팔꿈치 접힘(벤딩)에 따라 달라질 수 있으며 클럽페이스 정렬이 변경될 수 있다 · 오른 어깨 위치가 변하면 원 어깨 위치인 지렛대 반경 및 로우 포인트 위치 그리고 어프러치 앵글(Angle of Approach)이 변경된다 · 긴 백 스트로크 숄더 턴(스윙어)은 어프러치 아크(ARC of Approach)를 만들며 짧은 숄더 턴(히터)은 어프러치 앵글(ANGLE of Approach)을 만든다",
          "d": "오른 어깨(피벗과 파워 패키지 일부)는 트러스트(원심력, 오른팔), 속도, 방향 및 거리를 매우 정밀하게 이동하여 조정해야 한다. 오른 어깨는 우연히 움직이지 않으며 많은 책임이 있다. 임팩트 위치의 변화는 임팩트에서 오른 팔꿈치 접힘(벤딩)에 따라 달라질 수 있으며 클럽페이스 정렬이 변경될 수 있다. 또한 임팩트에서 오른 어깨 위치가 변하면 원 어깨 위치인 지렛대 반경 및 로우 포인트 위치 그리고 어프러치 앵글(Angle of Approach)이 변경된다. 긴 백 스트로크 숄더 턴(스윙어)은 어프러치 아크(ARC of Approach)를 만들며 짧은 숄더 턴(히터)은 어프러치 앵글(ANGLE of Approach)을 만든다."
        },
        {
          "n": "#04 LEVER EXTENSION · THE WRISTCOCK · Cocked → Level → Uncocked",
          "t": "#04 LEVER EXTENSION — 플랫한 원 손목의 언콕킹은 수직 모션인 클럽헤드 움직임(모션)이다 · 원 손목(어큐뮬레이터 #2)은 스트로크 패턴에 따라 Cocked 및 Uncocked이 된다 · 일반적으로 릴리즈와 임팩트 사이에 \"Cocked\"에서 \"Level\"로 이동하고 팔로우-스로우 동안에 \"Level\"에서 \"Uncocked\"로 이동한다 (배너 THE WRISTCOCK)",
          "d": "플랫한 원 손목의 언콕킹은 수직 모션인 클럽헤드 움직임(모션)이다. 원 손목(어큐뮬레이터 #2)은 스트로크 패턴에 따라 Cocked 및 Uncocked이 된다. 일반적으로 릴리즈와 임팩트 사이에 \"Cocked\"에서 \"Level\"로 이동하고 팔로우-스로우 동안에 \"Level\"에서 \"Uncocked\"로 이동한다. — 배너 THE WRISTCOCK · 첫 문단은 p.93 디바이더 THE WRISTCOCK 첫 문장의 반복."
        },
        {
          "n": "#05 Wristcock = 스윙 반경을 줄여 리듬과 가속 · 실제 각속도(RPM) = 손과 같다",
          "t": "#05 — Wristcock은 스윙 반경을 줄여 피벗 및 파워 패키지의 리듬과 가속을 만든다 · 이것은 원 손목의 플랫, 레벨 및 버티컬 상태에서 동일하게 적용돼야 한다 · 짧은 샷과 퍼트에서처럼 완전히 확장되지 않아도 원 손목의 플랫으로 인해 클럽헤드의 실제 각속도(RPM)는 손과 같다(그림2-K#5 참조)",
          "d": "그림: 도해 1컷(STANDARD FLAIL SHOWING CORRESPONDING LEFT WRIST POSITIONS PER 2-K-1 · 2-K #1 ANGULAR ACCELERATION · 2-K #2 ANGULAR MOMENTUM · 2-K #3 ANGULAR DECELERATION · 2-K #4 ON PLANE WRIST MOTION · 2-K #5 VERTICAL WRIST MOTION(노란 박스) · 2-K #6 CLUBHEAD TRAVEL - LINEAR VS. RADIAL · ENDLESS BELT EFFECT). Wristcock은 스윙 반경을 줄여 피벗 및 파워 패키지의 리듬과 가속을 만든다. 이것은 원 손목의 플랫, 레벨 및 버티컬 상태에서 동일하게 적용돼야 한다. 실제로 짧은 샷과 퍼트에서처럼 완전히 확장되지는 않지만 원 손목의 플랫으로 인해 클럽헤드의 실제 각속도(RPM)는 손과 같다(그림2-K#5 참조)."
        },
        {
          "n": "#06 \"추월(Overtaking)\"=어큐뮬레이터 #3 · 지렛대 RPM(엔드리스 벨트 효과)",
          "t": "#06 — \"추월(Overtaking)\"은 어큐뮬레이터 #3의 역할이다 · 원 손목 언콕킹은 지렛대 확장에만 해당한다 · 지렛대 RPM(엔드리스 벨트 효과)에 영향을 주지 않으며 영향을 받아서도 안 된다 · 파워 어큐뮬레이터 #3는 인라인 관계와 힌지 액션 정렬을 \"유지\"하거나 \"복귀\"하는 이유로 진정한 클럽헤드 추월 액션이다 · 지렛대 확장률은 어큐뮬레이터 #3 액션을 돕고 FULL EXTENSION까지 트리거(릴리즈 시작) 딜레이에 의해 조절된다",
          "d": "그림: 사진 1컷(6-A-2. Primary Lever Assembly — TO FULL EXTENSION “The Clubs swing only in the Hands; The Hands swing only in the Arms; The Arms swing only in the Torso; The Torso swings only in the Feet.”). 원 손목 언콕킹은 지렛대 확장에만 해당한다. \"추월(Overtaking)\"은 어큐뮬레이터 #3의 역할이다. 따라서 지렛대 RPM(엔드리스 벨트 효과)에 영향을 주지 않으며 영향을 받아서도 안 된다. 파워 어큐뮬레이터 #3는 인라인 관계와 힌지 액션 정렬을 \"유지\"하거나 \"복귀\"하는 이유로 진정한 클럽헤드 추월 액션이다. 지렛대 확장률은 어큐뮬레이터 #3 액션을 돕고 FULL EXTENSION까지 트리거(릴리즈 시작) 딜레이에 의해 조절된다."
        },
        {
          "n": "#07 FULL EXTENSION (앵귤러 모멘텀) · 축(Axis Tilt) · Swinger=원심력 / Hitter=오른팔 트러스트",
          "t": "#07 FULL EXTENSION (앵귤러 모멘텀) — 임팩트 포인트 또는 로우 포인트에 관계없이 스트로크 동안에 언제든지 발생할 수 있으며 항상 존재한다 · FULL EXTENSION 중에 \"부드러운\" 임팩트를 만들면서 매우 유용하게 단순화 시킬 수 있다 · 척추 축(Axis Tilt)이 적절하게 기울어지면 회전 모션은 원하는 플레인 라인을 향해 회전 요소의 보정 없이 주어진 정상 플레인으로 움직인다 · 릴리즈 중에 원심력은 Swinger의 원 손목을 언콕해 주고 오른팔 트러스트는 Hitter의 원 손목 언콕을 만든다 · 하지만 두 절차는 호환되지 않는다",
          "d": "FULL EXTENSION(앵귤러 모멘텀)는 임팩트 포인트 또는 로우 포인트에 관계없이 스트로크 동안에 언제든지 발생할 수 있으며 항상 존재한다. FULL EXTENSION 중에 \"부드러운\" 임팩트를 만들면서 매우 유용하게 단순화 시킬 수 있다. 다음 스트로크에서 척추 축(Axis Tilt)이 적절하게 기울어지면 회전 모션은 원하는 플레인 라인을 향해 회전 요소의 보정 없이 주어진 정상 플레인으로 움직인다. 릴리즈 중에 원심력은 Swinger의 원 손목을 언콕해 주고 오른팔 트러스트는 Hitter의 원 손목 언콕을 만든다. 하지만 두 절차는 호환되지 않는다."
        },
        {
          "n": "CH 2 (4) 원문 표기 주의",
          "t": "CH 2 (4) 원문 표기 주의 — “직추”(p.93·94·95) vs “척추”(p.100) · “원팔” · “임펙트에서” · “Cocked 및 Uncocked이 된다” · “(그림2-K#5 참조)” · “돕고”",
          "d": "원문 표기 그대로: p.93·p.94·p.95 “직추”(척추의 오타로 추정) · p.93·p.95 “원팔”(왼팔 표기) · p.94 “임펙트에서”(임팩트의 오타로 추정) · p.97 “Cocked 및 Uncocked이 된다” · p.98 “(그림2-K#5 참조)” 띄어쓰기 없음 · p.99 “돕고” · p.100은 “척추 축(Axis Tilt)”."
        },
        {
          "n": "p.101 경계 — IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) 디바이더",
          "t": "p.101 CHAPTER 2 IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) 디바이더 · p.102 #01 CLUBFACE POSITIONING부터 다음 단원(47) — 46단원은 p.93~100에서 깔끔하게 끊음",
          "d": "p.101 CHAPTER 2 IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) 디바이더(도해 2-C-1 Angle and Arc of Approach + IMPACT ALIGNMENTS · LOW POINT · VISUAL EQUIVALENTS) · p.102 #01 CLUBFACE POSITIONING — 47단원은 p.101~부터 · 46단원은 p.93~100(디바이더 + #01~#07)에서 깔끔하게 끊음."
        }
      ],
      "formula": "p.93 디바이더 → #01 ANGULAR MOTION(p.94) → #02(p.95) → #03(p.96) → #04 LEVER EXTENSION(p.97) → #05(p.98) → #06(p.99) → #07 FULL EXTENSION(p.100) → p.101 IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) 디바이더",
      "extra": "CH 2 (4) — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · TGM 7판 CH 2 ON PLANE ACCELERATION (+ THE WRISTCOCK) p.93~100(#01~#07) · p.93 CHAPTER 2 ON PLANE ACCELERATION (+ THE WRISTCOCK) 디바이더 · p.101 CHAPTER 2 IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) 디바이더(다음 섹션 p.102~)",
      "line": "어깨 회전의 중심은 왼팔이 아니라 어깨 사이의 척추 축이에요 — 머리와 발 사이에 고정된 센터를 두고, 척추를 기울여(Axis Tilt) 오른 어깨를 ‘온 플레인’으로 움직여요. 오른 어깨는 임팩트에서 팔꿈치가 접히는 정도와 지렛대 반경·로우 포인트까지 정하는 아주 민감한 부위예요. 손목을 콕(Wristcock)하면 스윙 반경이 줄어 리듬과 가속이 생기고, 클럽헤드가 손을 ‘추월’하는 건 어큐뮬레이터 #3(왼손)의 역할이에요 — 그래서 릴리즈를 늦추는 트리거 딜레이가 지렛대 확장의 속도를 조절하죠. 스윙어는 원심력으로, 히터는 오른팔 트러스트로 왼 손목을 언콕하지만 두 절차는 섞을 수 없어요."
    },
    {
      "id": "ch2-impact-alignments",
      "num": "㊼",
      "en": "Impact Alignments + Low Point / Visual Equivalents — #01 ~ #06 (p.101~107)",
      "ko": "CH 2 다섯 번째 묶음 · #01~#06 · 임팩트 픽스 정렬=힌지 액션 · 스윗 스팟=아크 반경 짧게 · LOW POINT=Down-and-Out→Up-and-In · Lean · 시각적 등가물(어프리치 아크≡어프리치 앵글) · \"휠 림(Wheel Rim)\" 절차",
      "ref": "CH 2 · p.101~107",
      "label": "Impact Alignments",
      "summary": "TGM 7판 CH 2 IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) (p.101~107 · #01~#06) — p.101 CHAPTER 2 IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) 디바이더: “모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다. 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며, 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션과 일치해야 한다.” LOW POINT “경사면(Inclined Plane)이 기울어져 있어 클럽헤드 다운 스트라이크 아크는 플레인 라인 내부에서 로우 포인트에 도달할 때까지 Down-and-Out으로 이동해야 한다.” VISUAL EQUIVALENTS “클럽헤드 패스의 곡선은 딜리버리 라인인 어프리치 아크(Arc of Approach)이며, 어프리치 앵글(Angle of Approach)과 시각적 등가물로 동일한 것이다.” p.102 #01 CLUBFACE POSITIONING (배너 IMPACT ALIGNMENTS): “모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다. 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션과 일치해야 한다.” ✔ Horizontal Hinging의 경우 임팩트 픽스시 약간 \"오픈\"되어 있어야 임팩트 중에 \"클로징\"이 가능하다. ✔ Angled Hinging은 임팩트에서 클럽페이스 스퀘어가 아닌 슬라이스를 만들므로 클럽페이스는 임팩트 픽스 중에 \"클로즈\"가 돼야 하며 ✔ Vertical Hinging와 컷 샷에 대한 정렬은 \"롤링 없음\" 절차이기 때문에 임팩트 픽스에서 의도한 것과 같다. “임팩트 지점은 분리 시 \"온 라인\"이 되어야 한다.” p.103 #02: “임팩트 순간 클럽페이스가 스윗 스팟을 유지하기 위해서는 클럽헤드 아크 반경이 짧아져야 한다. 그렇지 않으면 클럽이 바닥에 놓였던 곳 지면으로 이동하여 뒷땅이 발생한다.” “이 스트로크 반경을 짧게하는 기하학적인 방법은 임팩트에서 적절하게 상승된 클럽헤드 높이로 정확한 반경을 설정하는 것이다.” “그런 다음 현재 설정된 아크(즉, 원 이께)의 중심을 유지하고 설정된 높이와 앵글로 그립을 잡아야 한다.” “임팩트 픽스 정렬의 방해없이 익스텐서 액션을 적용하여 원팔을 스트레칭하고 \"가능한 한 볼에서 멀리\" 떨어져 있도록 한다.” “클럽헤드가 지면에 정확한 \"Soled\"이 되면 어드레스에서 볼은 클럽페이스의 토우에 있지만 임팩트에서는 \"페이스 센터\"에 있게 된다. 이 모든 것이 깨끗한 픽업을 위한 기하학이다. 클럽샤프트 기울임(Lean), 어큐뮬레이터 #3 앵글, 그립, 스탠스 라인 및 볼 위치는 Plane Angle에 따라 \"클럽을 바닥에 놓는 것\"에 관여한다.” p.104 #03 PREPARATIONS (배너 LOW POINT): “경사면(Inclined Plane)이 기울어져 있어서 클럽헤드 다운 스트라이크 아크는 플레인 라인 내부에서 로우 포인트에 도달할 때까지 Down-and-Out으로 이동하고 다시 플레인 라인 내에서 Up-and-In으로 이동한다.” “따라서 아크의 로우 포인트에 도달하기 전에 임팩트가 발생하는 경우 Inside Out 임팩트이며 임팩트가 발생한 후에도 클럽 헤드는 계속 Outward and Downward으로 이동한다.” “특별한 상황이나 특별한 효과를 내는 것을 제외하고는 드라이버를 사용할 때도 볼은 다운 스트로크 로우 포인트 이전에 항상 타격돼야 한다.” “이론적으로 임팩트는 완전한 원의 어느 지점에서 방향을 제외하고는 같은 결과를 만든다.” “또한 일반적으로 임팩트에서 클럽샤프트는 플레인 라인에 직각(수직)이 되지 않으며 앞으로 기울어진다(Lean).” p.105 #04 ARC AND ANGLE OF APPROACH (배너 VISUAL EQUIVALENTS): “딜리버리 패스(엔드리스 벨트)는 손을 안내하지만 딜리버리 라인은 클럽헤드와 오른 팔뚝을 안내하며 진정한 기하학적 플레인 라인은 베이직 딜리버리 라인이다.” “이것은 매우 유용한 시각적 등가물(Visual Equivalent)이 있다.” “클럽헤드 패스의 곡선은 딜리버리 라인인 어프리치 아크(Arc of Approach)이며 어프리치 앵글(Angle of Approach)과 시각적 등가물로 동일한 것이다.” p.106 #05: “임팩트 및 로우 포인트를 통과하는 직선 어프리치 앵글(ANGLE of Approach)는 기하학적으로 어프리치 아크와 동일하며 클럽헤드의 대체 타겟 라인(크로스 라인)이다.” “따라서 두 절차는 항상 상호 호환되며 \"Arc\"는 \"On Line\" Swing과 가장 잘 호환되며 \"Line\"은 \"Cross Line Hit\"과 가장 잘 호환된다.” p.107 #06: “\"시각적 아크(Arc of Approch)\"의 딜리버리 라인은 앵귤러 모션(Angular Motion)의 아크로 임팩트 플레인 라인을 통과하여 로우 포인트 플레인 라인으로 내려가면서(어프리치 앵글) 볼과 안쪽 후방 사분면에서 실제로 만나게 된다.” “만약 이 착시현상이 어려우면 훨씬 더 정밀하고 실제로 클럽헤드 아크를 전혀 바꾸지 않는 진정한 플레인 라인의 \"추적(Tracing)\"의 대안이 있다.” “이 절차는 \"휠 림(Wheel Rim)\" 절차이며 Drag Loading(7-19-C)에 따라 Top Arc and Angled Line(10-23-D) 및 Circle(10-23-E)에 모두 적용된다.” p.108은 CHAPTER 2 ENDLESS BELT (+ THE FLAIL) 디바이더 — 다음 섹션(48단원 p.108~).",
      "keys": [
        {
          "n": "p.101 디바이더 · IMPACT ALIGNMENTS + LOW POINT + VISUAL EQUIVALENTS",
          "t": "p.101 디바이더 — 모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다 · 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며, 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션과 일치해야 한다 · LOW POINT: 경사면(Inclined Plane)이 기울어져 있어 클럽헤드 다운 스트라이크 아크는 플레인 라인 내부에서 로우 포인트에 도달할 때까지 Down-and-Out으로 이동해야 한다 · VISUAL EQUIVALENTS: 클럽헤드 패스의 곡선은 딜리버리 라인인 어프리치 아크(Arc of Approach)이며, 어프리치 앵글(Angle of Approach)과 시각적 등가물로 동일한 것이다",
          "d": "CHAPTER 2 IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) 디바이더 — 도해 2-C-1 Angle and Arc of Approach (Drawn on Ground - Full Scale): CLUBFACE IMPACT POSITION · CLUBFACE SEPARATION POSITION · ARC OF APPROACH · ANGLE OF APPROACH · Low Point · SAME IMPACT POINT. IMPACT ALIGNMENTS: 모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다. 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며, 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션과 일치해야 한다. LOW POINT: 경사면(Inclined Plane)이 기울어져 있어 클럽헤드 다운 스트라이크 아크는 플레인 라인 내부에서 로우 포인트에 도달할 때까지 Down-and-Out으로 이동해야 한다. VISUAL EQUIVALENTS: 클럽헤드 패스의 곡선은 딜리버리 라인인 어프리치 아크(Arc of Approach)이며, 어프리치 앵글(Angle of Approach)과 시각적 등가물로 동일한 것이다. — 원문 “어프리치” 표기 그대로."
        },
        {
          "n": "#01 CLUBFACE POSITIONING · 힌지 액션별 임팩트 픽스 클럽페이스 정렬 3가지",
          "t": "#01 CLUBFACE POSITIONING — 모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다 · 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션과 일치해야 한다 · Horizontal=픽스시 약간 \"오픈\"→\"클로징\" · Angled=픽스 중 \"클로즈\"(슬라이스) · Vertical·컷 샷=\"롤링 없음\" · 임팩트 지점은 분리 시 \"온 라인\"",
          "d": "배너 IMPACT ALIGNMENTS. 모든 정렬의 기하학은 임팩트 기하학 요구 사항에서 비롯된다. 클럽페이스는 분리 지점에서만 타겟 라인에 정확히 스퀘어 되어야 하며 임팩트 픽스 클럽페이스 정렬은 선택한 힌지 액션과 일치해야 한다. ✔ Horizontal Hinging의 경우 임팩트 픽스시 약간 \"오픈\"되어 있어야 임팩트 중에 \"클로징\"이 가능하다. ✔ Angled Hinging은 임팩트에서 클럽페이스 스퀘어가 아닌 슬라이스를 만들므로 클럽페이스는 임팩트 픽스 중에 \"클로즈\"가 돼야 하며 ✔ Vertical Hinging와 컷 샷에 대한 정렬은 \"롤링 없음\" 절차이기 때문에 임팩트 픽스에서 의도한 것과 같다. 임팩트 지점은 분리 시 \"온 라인\"이 되어야 한다. — 원문 “Vertical Hinging와”·“픽스시”·“돼야 하며”(마침표 없이 다음 체크로 이어짐) 표기 그대로."
        },
        {
          "n": "#02 스윗 스팟 유지 = 클럽헤드 아크 반경을 짧게 · 뒷땅 · \"Soled\" → \"페이스 센터\"",
          "t": "#02 — 임팩트 순간 클럽페이스가 스윗 스팟을 유지하기 위해서는 클럽헤드 아크 반경이 짧아져야 한다 · 그렇지 않으면 뒷땅이 발생한다 · 적절하게 상승된 클럽헤드 높이로 정확한 반경 설정 · 아크(즉, 원 이께)의 중심 유지 · 익스텐서 액션·원팔 스트레칭·\"가능한 한 볼에서 멀리\" · \"Soled\" → 토우→\"페이스 센터\" · 깨끗한 픽업 · Lean·#3 앵글·그립·스탠스 라인·볼 위치",
          "d": "임팩트 순간 클럽페이스가 스윗 스팟을 유지하기 위해서는 클럽헤드 아크 반경이 짧아져야 한다. 그렇지 않으면 클럽이 바닥에 놓였던 곳 지면으로 이동하여 뒷땅이 발생한다. 이 스트로크 반경을 짧게하는 기하학적인 방법은 임팩트에서 적절하게 상승된 클럽헤드 높이로 정확한 반경을 설정하는 것이다. 그런 다음 현재 설정된 아크(즉, 원 이께)의 중심을 유지하고 설정된 높이와 앵글로 그립을 잡아야 한다. 임팩트 픽스 정렬의 방해없이 익스텐서 액션을 적용하여 원팔을 스트레칭하고 \"가능한 한 볼에서 멀리\" 떨어져 있도록 한다. 클럽헤드가 지면에 정확한 \"Soled\"이 되면 어드레스에서 볼은 클럽페이스의 토우에 있지만 임팩트에서는 \"페이스 센터\"에 있게 된다. 이 모든 것이 깨끗한 픽업을 위한 기하학이다. 클럽샤프트 기울임(Lean), 어큐뮬레이터 #3 앵글, 그립, 스탠스 라인 및 볼 위치는 Plane Angle에 따라 \"클럽을 바닥에 놓는 것\"에 관여한다. — 원문 “원 이께”(p.47과 같은 표기)·“짧게하는”·“방해없이”·“원팔”·“\"Soled\"이 되면” 표기 그대로."
        },
        {
          "n": "#03 PREPARATIONS · LOW POINT · Down-and-Out → Up-and-In · Inside Out · Lean",
          "t": "#03 PREPARATIONS — LOW POINT: 경사면이 기울어져 있어 클럽헤드 다운 스트라이크 아크는 플레인 라인 내부에서 로우 포인트까지 Down-and-Out, 다시 플레인 라인 내에서 Up-and-In · 로우 포인트 이전 임팩트=Inside Out(이후에도 Outward and Downward) · 드라이버도 다운 스트로크 로우 포인트 이전에 타격 · 클럽샤프트는 앞으로 기울어진다(Lean)",
          "d": "배너 LOW POINT. 도해: CLUBFACE IMPACT POSITION ↔ CLUBFACE SEPARATION POSITION — CENTER LINE - CURVED · SAME CENTER LINE - STRAIGHT · SAME IMPACT POINT · RD · I · M · CF · LOC · RF · LF. 경사면(Inclined Plane)이 기울어져 있어서 클럽헤드 다운 스트라이크 아크는 플레인 라인 내부에서 로우 포인트에 도달할 때까지 Down-and-Out으로 이동하고 다시 플레인 라인 내에서 Up-and-In으로 이동한다. 따라서 아크의 로우 포인트에 도달하기 전에 임팩트가 발생하는 경우 Inside Out 임팩트이며 임팩트가 발생한 후에도 클럽 헤드는 계속 Outward and Downward으로 이동한다. 특별한 상황이나 특별한 효과를 내는 것을 제외하고는 드라이버를 사용할 때도 볼은 다운 스트로크 로우 포인트 이전에 항상 타격돼야 한다. 이론적으로 임팩트는 완전한 원의 어느 지점에서 방향을 제외하고는 같은 결과를 만든다. 또한 일반적으로 임팩트에서 클럽샤프트는 플레인 라인에 직각(수직)이 되지 않으며 앞으로 기울어진다(Lean). — 원문 “기울어져 있어서”(p.101은 “기울어져 있어”)·“클럽 헤드”·“Downward으로”·“타격돼야” 표기 그대로."
        },
        {
          "n": "#04 ARC AND ANGLE OF APPROACH · 딜리버리 패스(엔드리스 벨트) · 시각적 등가물",
          "t": "#04 ARC AND ANGLE OF APPROACH — 딜리버리 패스(엔드리스 벨트)는 손을 안내하지만 딜리버리 라인은 클럽헤드와 오른 팔뚝을 안내하며 진정한 기하학적 플레인 라인은 베이직 딜리버리 라인이다 · 시각적 등가물(Visual Equivalent) · 클럽헤드 패스의 곡선=어프리치 아크(Arc of Approach) ≡ 어프리치 앵글(Angle of Approach)",
          "d": "배너 VISUAL EQUIVALENTS. 도해: CLUBFACE IMPACT POSITION · ARC OF APPROACH · ANGLE OF APPROACH · SAME IMPACT POINT · CENTER LINES BOTH STRAIGHT · CLUBFACE SEPARATION POSITION · 세로 라벨 M CL LF LOC CF RD RF. 딜리버리 패스(엔드리스 벨트)는 손을 안내하지만 딜리버리 라인은 클럽헤드와 오른 팔뚝을 안내하며 진정한 기하학적 플레인 라인은 베이직 딜리버리 라인이다. 이것은 매우 유용한 시각적 등가물(Visual Equivalent)이 있다. 클럽헤드 패스의 곡선은 딜리버리 라인인 어프리치 아크(Arc of Approach)이며 어프리치 앵글(Angle of Approach)과 시각적 등가물로 동일한 것이다. — 원문 “어프리치” 2곳 표기 그대로."
        },
        {
          "n": "#05 어프리치 앵글 = 어프리치 아크 → 대체 타겟 라인(크로스 라인) · \"Arc\"=\"On Line\" / \"Line\"=\"Cross Line Hit\"",
          "t": "#05 — 임팩트 및 로우 포인트를 통과하는 직선 어프리치 앵글(ANGLE of Approach)는 기하학적으로 어프리치 아크와 동일하며 클럽헤드의 대체 타겟 라인(크로스 라인)이다 · 두 절차는 항상 상호 호환 · \"Arc\"=\"On Line\" Swing · \"Line\"=\"Cross Line Hit\"",
          "d": "도해: LOW POINT PLANE LINE · IMPACT PLANE LINE · ANGLE OF ATTACK · ARC OF ATTACK · SAME IMPACT POINT. 임팩트 및 로우 포인트를 통과하는 직선 어프리치 앵글(ANGLE of Approach)는 기하학적으로 어프리치 아크와 동일하며 클럽헤드의 대체 타겟 라인(크로스 라인)이다. 따라서 두 절차는 항상 상호 호환되며 \"Arc\"는 \"On Line\" Swing과 가장 잘 호환되며 \"Line\"은 \"Cross Line Hit\"과 가장 잘 호환된다. — 번호 #05만 있고 제목 글씨 없음 · 대문자 “ANGLE of Approach”(p.105는 “Angle of Approach”) · 도해 라벨은 ATTACK, 본문은 Approach."
        },
        {
          "n": "#06 시각적 아크(Arc of Approch) · \"추적(Tracing)\" · \"휠 림(Wheel Rim)\" 절차 · Drag Loading(7-19-C)",
          "t": "#06 — \"시각적 아크(Arc of Approch)\"의 딜리버리 라인은 앵귤러 모션(Angular Motion)의 아크로 임팩트 플레인 라인을 통과하여 로우 포인트 플레인 라인으로 내려가면서(어프리치 앵글) 볼과 안쪽 후방 사분면에서 실제로 만나게 된다 · 착시현상이 어려우면 \"추적(Tracing)\" 대안 · \"휠 림(Wheel Rim)\" 절차 = Drag Loading(7-19-C) → Top Arc and Angled Line(10-23-D)·Circle(10-23-E)",
          "d": "\"시각적 아크(Arc of Approch)\"의 딜리버리 라인은 앵귤러 모션(Angular Motion)의 아크로 임팩트 플레인 라인을 통과하여 로우 포인트 플레인 라인으로 내려가면서(어프리치 앵글) 볼과 안쪽 후방 사분면에서 실제로 만나게 된다. 만약 이 착시현상이 어려우면 훨씬 더 정밀하고 실제로 클럽헤드 아크를 전혀 바꾸지 않는 진정한 플레인 라인의 \"추적(Tracing)\"의 대안이 있다. 이 절차는 \"휠 림(Wheel Rim)\" 절차이며 Drag Loading(7-19-C)에 따라 Top Arc and Angled Line(10-23-D) 및 Circle(10-23-E)에 모두 적용된다. — 원문 “Arc of Approch”(‘a’ 누락 그대로)·“내려가면서(어프리치 앵글)”·“착시현상” 표기 그대로."
        },
        {
          "n": "CH 2 (5) 원문 표기 주의",
          "t": "CH 2 (5) 원문 표기 주의 — “어프리치”(p.101·105·106·107) · “원 이께”(p.103) · “Vertical Hinging와”(p.102) · “\"Soled\"이 되면”(p.103) · “Arc of Approch”(p.107 · a 누락) · 도해 라벨 ANGLE OF ATTACK / ARC OF ATTACK(p.106)",
          "d": "원문 표기 그대로: p.101·p.105·p.106·p.107 “어프리치”(어프러치 표기) · p.103 “원 이께”(p.47과 같은 표기 · 어깨의 오타로 추정) · p.102 “Vertical Hinging와” · p.103 “\"Soled\"이 되면” · p.107 “Arc of Approch”(Approach의 ‘a’ 누락) · p.104 “기울어져 있어서”(p.101은 “기울어져 있어”) · p.106 도해 라벨 ANGLE OF ATTACK / ARC OF ATTACK."
        },
        {
          "n": "p.108 경계 — ENDLESS BELT (+ THE FLAIL) 디바이더",
          "t": "p.108 CHAPTER 2 ENDLESS BELT (+ THE FLAIL) 디바이더 · 48단원은 p.108~부터 — 47단원은 p.101~107에서 깔끔하게 끊음",
          "d": "p.108 CHAPTER 2 ENDLESS BELT (+ THE FLAIL) 디바이더(초록 박스 Endless Belt Effect + ENDLESS BELT · THE FLAIL) — 48단원은 p.108~부터 · 47단원은 p.101~107(디바이더 + #01~#06 · 7쪽)에서 깔끔하게 끊음."
        }
      ],
      "formula": "p.101 디바이더 → #01 CLUBFACE POSITIONING(p.102) → #02(p.103) → #03 PREPARATIONS(p.104) → #04 ARC AND ANGLE OF APPROACH(p.105) → #05(p.106) → #06(p.107) → p.108 ENDLESS BELT (+ THE FLAIL) 디바이더",
      "extra": "CH 2 (5) — p.102 #01 “슬라이스를 만들므로” → 슬라이스 증상 연결 · p.103 #02 “뒷땅이 발생한다” → 뒤땅·스쿠핑(fat) 증상 연결 · TGM 7판 CH 2 IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) p.101~107(#01~#06) · p.101 CHAPTER 2 IMPACT ALIGNMENTS (+ LOW POINT / VISUAL EQUIVALENTS) 디바이더 · p.108 CHAPTER 2 ENDLESS BELT (+ THE FLAIL) 디바이더(다음 섹션 p.108~)",
      "line": "임팩트 때 클럽페이스가 타겟 라인에 정확히 스퀘어인 건 분리되는 순간 단 하나예요 — 그래서 임팩트 픽스에서 페이스를 힌지 액션에 맞춰 미리 놓아야 해요. Horizontal은 약간 오픈이어야 클로징으로 스퀘어가 되고, Angled는 슬라이스 성질이 있어 클로즈로 놓아 보상하고, Vertical·컷 샷은 롤링이 없으니 그대로예요. 스윗 스팟을 지키려면 클럽헤드 아크 반경을 짧게 만들어야 뒷땅이 안 나요. 경사면 때문에 클럽헤드는 로우 포인트까지 Down-and-Out, 다시 Up-and-In으로 움직여요 — 그래서 로우 포인트 전에 치면 Inside Out이고, 샤프트는 앞으로 기울어져(Lean) 있어요. 곡선(어프리치 아크)은 직선(어프리치 앵글)과 똑같은 시각적 등가물이에요 — ‘Arc’는 On Line 스윙, ‘Line’은 Cross Line 히트와 잘 맞고, 착시가 어려우면 휠 림(Wheel Rim) 절차로 플레인 라인을 추적하면 돼요."
    },
    {
      "id": "ch2-endless-belt",
      "num": "㊽",
      "en": "Endless Belt + The Flail — #01 ~ #07 (p.108~115)",
      "ko": "CH 2 여섯 번째 묶음 · #01~#07 · 앵귤러 모션의 두 결과(Hitting=직선 포스→회전 / Swinging=원심력 피벗) · 엔드리스 벨트 효과 · 도리깨(Flail)의 법칙 3단계 · 로프 핸들 vs 액슬 핸들 · FORM#3 · 회피/통제/과압",
      "ref": "CH 2 · p.108~115",
      "label": "Endless Belt",
      "summary": "TGM 7판 CH 2 ENDLESS BELT (+ THE FLAIL) (p.108~115 · #01~#07) — p.108 CHAPTER 2 ENDLESS BELT (+ THE FLAIL) 디바이더: ENDLESS BELT “엔드리스 벨트의 직선 부분에서 선형 모션(Linear Motion)에 의해 벨트와 클럽헤드는 동일한 MPH 속도를 갖는다. 벨트가 풀리(도르래)에 도달하면(릴리즈) 속도(MPH)의 변화 없이(일정한 핸드 스피드) 클럽헤드는 앵귤러 모션으로 표면 속도가 증가한다.” THE FLAIL “첫 번째 지렛대는 다소 도리깨와 비슷하여 끈으로 묶는 것이 아니라 힌지 핀과 같은 볼트로 조여서 ‘Cocked’ 및/또는 ‘Rotated’만 할 수 있으며 전체 확장 쪽으로 이동하는 동안 ‘핸들’을 통과할 수 없다.” p.109 #01 THE FLAIL (배너 ENDLESS BELT vs THE FLAIL): “앵귤러 모션(Angular Motion)은 적어도 두 가지 움직임에 관한 결과이다.” A) 직선 포스(오른 팔 트러스트)을 원심력(지렛대)이 회전 모션으로 변환 시키거나(Hitting); B) 원심력에 의한 피벗이 몸통, 팔 및 또는 손목을 중심으로 잡아당겨 선택한 지렛대를 단독 또는 조합하여 임팩트로 보낸다(Swing). “원의 기하학은 플레인 기하학(2차원)이며 Radius(반지름), Radians(평면각), Diameter(지름), Tangents(접선), Chords(현(弦)), Plane(플레인), and Plane Line(플레인 라인)으로 구성된다.” “원주(Circumference)만 직선이 아니며 회전 물리학의 기초가 되는 원심력에 의해 클럽헤드 궤도로 설명된다.” p.110 #02: “회전(Rotation)은 Throw-Out Action(원심력)을 유도하여 모든 이동 가능한 구성 요소를 중심으로 당긴다.” “반경이 짧아지면 쉽게 가속할 수 있으며 상당히 빠른 각속도를 얻을 수 있다. 질량에 일부가 더 긴 반경으로 이동하면 감속이 발생한다.” “이 ‘모멘텀 전달’ 절차(Drag Loading)는 릴리즈 감속을 제거하지만 임팩트 감속(2-M-1)은 제거하지 않는다.” “파워는 볼에 가해지는 총 영향력이며 클럽헤드 질량의 각운동량(Angular Momentum) 휘어진 클럽샤프트 및 트러스트의 유지 또는 구동 작용에 의해 영향을 받는다.” “이 모든 파워는 임팩트 감속에 대한 저항력을 제공한다.” p.111 #03 (도해 ENDLESS BELT EFFECT): “‘원심 가속도(Centrifugal Acceleration)’는 가속도에 확고하게 비례하며 릴리즈 후에 최대 속도에 도달하고 일정하게 유지하려 한다.” “이 Throw-Out Action은 원심력이 두 번째 지렛대(골프 클럽)를 임팩트로 보내는 ‘원심 가속도’이다.” “엔드리스 벨트 효과에 적용받는다.” “Swinger는 원심력을 사용하는 기술에 전적으로 의존하는 반면 Hitter는 그렇지 않다.” p.112 #04 (도해 6-A-2. Primary Lever Assembly): “첫 번째 지렛대를 일반적인 도리깨와 비교할 수 있다. 아래는 세 단계는 Swinger의 주요 관심사인 ‘도리깨(Flail)의 법칙’이다.” 도리깨 첫 번째 법칙 “‘스윙글(클럽)’이 ‘핸들(원팔)’과 ‘In line’인 완전 확장이 되면 ‘원심 가속’이 발생한다.” 도리깨 두 번째 법칙 “‘In-Line’이 되있을 때(따라 잡음) ‘원심 가속’은 안정화가 된다.” 도리깨 세 번째 법칙 “‘In-Line’ 통과하면 다시 ‘In line’ 백업이 되고 ‘원심 감속’이 엄청난 파워 손실로 시작된다.” p.113 #05: “앵귤러 모션(Angular Motion)에서 또 다른 중요한 요소는 딜리버리 패스(손)의 물리학인 엔드리스 벨트 효과이다.” “엔드리스 벨트의 직선 부분에서 선형 모션(Linear Motion)에 의해 벨트와 클럽헤드는 동일한 MPH 속도를 갖는다.” “벨트가 풀리(도르래)에 도달하면(릴리즈) 속도(MPH)의 변화 없이(일정한 핸드 스피드) 클럽헤드는 앵귤러 모션으로 표면 속도가 다음에 비례하여 증가한다.” 1). 반지름, 2). 벨트 스피드 그리고 3). 도르래 크기. “도르래 크기 및/또는 벨트 스피드를 늘리면 클럽헤드 속도(MPH)가 증가한다.” p.114 #06: “트러스트가 원팔(핸들)에만 적용되는 경우(원심력), 클럽샤프트(스윙글)는 로프 핸들(상승하는 클럽헤드)과 비슷하지만(Swinging), 클럽헤드 래그 프레슈어에 인해 샤프트가 프리스트레스(힘)를 받게 되면 액슬 핸들(안정적인 클럽헤드 관성)에 가까워진다(Hitting).” “그러나 첫 번째 지렛대는 다소 도리깨와 비슷하여, 끈으로 묶는 것이 아니라 힌지 핀과 같은 볼트로 조여서 ‘Cocked’ 및/또는 ‘Rotated’만 할 수 있으며 전체 확장 쪽으로 이동하는 동안 ‘핸들’을 통과할 수 없다.” “이것은 의무적인 플랫한 원 손목을 보장한다.” p.115 #07 THE LEVER (배너 APPLICATION OF FORCE · 도해 FORM III): “골프 스트로크에서 발생하는 포스(힘)는 나쁜 습관이 들기 전에 다뤄야 한다. 하지만 포스나 모션의 법칙은 바뀌지 않는다. 제어를 위해 할 수 있는 세 가지는 (1) 회피(avoid), (2) 통제(harness) 또는 (3) 과압(overpower)이다. 공학(Engineering)은 #3의 필요성을 최소화하기 위해 #1 또는 #2를 적용하는 연구이다.” #1 관련: 직선으로 이동하면 원심력을 피할 수 있다. #2 관련: 축이 적절하게 기울어지면 회전 모션은 원하는 플레인 라인을 향해 회전 요소의 보정 없이 주어진 정상 플레인으로 통과하게 한다. #3 관련: 클럽헤드에 대한 볼의 “동등 및 반대 반응의 법칙”은 래그 프레슈어에 의해 임팩트에서 클럽헤드 감속을 최소화한다. “3개의 지렛대 양식 중 FORM#3만 골프 스트로크에 적용된다.” p.116은 CHAPTER 2 BASIC POWER 디바이더 — 다음 섹션(49단원 p.116~).",
      "keys": [
        {
          "n": "p.108 디바이더 · ENDLESS BELT + THE FLAIL",
          "t": "p.108 디바이더 — ENDLESS BELT: 엔드리스 벨트의 직선 부분에서 선형 모션(Linear Motion)에 의해 벨트와 클럽헤드는 동일한 MPH 속도를 갖는다 · 벨트가 풀리(도르래)에 도달하면(릴리즈) 속도(MPH)의 변화 없이(일정한 핸드 스피드) 클럽헤드는 앵귤러 모션으로 표면 속도가 증가한다 · THE FLAIL: 첫 번째 지렛대는 다소 도리깨와 비슷하여 끈으로 묶는 것이 아니라 힌지 핀과 같은 볼트로 조여서 “Cocked” 및/또는 “Rotated”만 할 수 있으며 전체 확장 쪽으로 이동하는 동안 “핸들”을 통과할 수 없다",
          "d": "CHAPTER 2 ENDLESS BELT (+ THE FLAIL) 디바이더 — 초록 박스 Endless Belt Effect (벨트·풀리·클럽헤드 도해 · 라벨 PULLEYS (2)·BELT·HAND SPEED·CLUBHEAD SPEED·LINEAR TRAVEL·RADIAL TRAVEL·하단 2-K #6 CLUBHEAD TRAVEL - LINEAR VS. RADIAL). ENDLESS BELT: 엔드리스 벨트의 직선 부분에서 선형 모션(Linear Motion)에 의해 벨트와 클럽헤드는 동일한 MPH 속도를 갖는다. 벨트가 풀리(도르래)에 도달하면(릴리즈) 속도(MPH)의 변화 없이(일정한 핸드 스피드) 클럽헤드는 앵귤러 모션으로 표면 속도가 증가한다. THE FLAIL: 첫 번째 지렛대는 다소 도리깨와 비슷하여 끈으로 묶는 것이 아니라 힌지 핀과 같은 볼트로 조여서 “Cocked” 및/또는 “Rotated”만 할 수 있으며 전체 확장 쪽으로 이동하는 동안 “핸들”을 통과할 수 없다. — 원문 “끈으로 묶는”(1200dpi) 표기 그대로."
        },
        {
          "n": "#01 THE FLAIL · 앵귤러 모션의 두 결과(Hitting vs Swinging) · 원의 기하학",
          "t": "#01 THE FLAIL — 앵귤러 모션(Angular Motion)은 적어도 두 가지 움직임에 관한 결과이다 · A) 직선 포스(오른 팔 트러스트)을 원심력(지렛대)이 회전 모션으로 변환 시키거나(Hitting); · B) 원심력에 의한 피벗이 몸통, 팔 및 또는 손목을 중심으로 잡아당겨 선택한 지렛대를 단독 또는 조합하여 임팩트로 보낸다(Swing) · 원의 기하학(Radius·Radians·Diameter·Tangents·Chords·Plane·Plane Line) · 원주만 직선이 아니다",
          "d": "배너 ENDLESS BELT vs THE FLAIL. 앵귤러 모션(Angular Motion)은 적어도 두 가지 움직임에 관한 결과이다. 예를 들어, ✔ A) 직선 포스(오른 팔 트러스트)을 원심력(지렛대)이 회전 모션으로 변환 시키거나(Hitting); ✔ B) 원심력에 의한 피벗이 몸통, 팔 및 또는 손목을 중심으로 잡아당겨 선택한 지렛대를 단독 또는 조합하여 임팩트로 보낸다(Swing). 원의 기하학은 플레인 기하학(2차원)이며 Radius(반지름), Radians(평면각), Diameter(지름), Tangents(접선), Chords(현(弦)), Plane(플레인), and Plane Line(플레인 라인)으로 구성된다. 원주(Circumference)만 직선이 아니며 회전 물리학의 기초가 되는 원심력에 의해 클럽헤드 궤도로 설명된다. — 원문 “변환 시키거나”·“(Hitting);”·“팔 및 또는 손목”·“Chords(현(弦))”·“궤도로 설명된다”(1200dpi) 표기 그대로."
        },
        {
          "n": "#02 Throw-Out Action(원심력) · 반경↓=빠른 각속도 · \"모멘텀 전달\"(Drag Loading) · 임팩트 감속(2-M-1) · 각운동량",
          "t": "#02 — 회전(Rotation)은 Throw-Out Action(원심력)을 유도하여 모든 이동 가능한 구성 요소를 중심으로 당긴다 · 반경이 짧아지면 쉽게 가속 · 질량 일부가 더 긴 반경으로 이동하면 감속 · “모멘텀 전달” 절차(Drag Loading)는 릴리즈 감속을 제거하지만 임팩트 감속(2-M-1)은 제거하지 않는다 · 각운동량(Angular Momentum)·휘어진 클럽샤프트·트러스트",
          "d": "회전(Rotation)은 Throw-Out Action(원심력)을 유도하여 모든 이동 가능한 구성 요소를 중심으로 당긴다. 반경이 짧아지면 쉽게 가속할 수 있으며 상당히 빠른 각속도를 얻을 수 있다. 질량에 일부가 더 긴 반경으로 이동하면 감속이 발생한다. 이 “모멘텀 전달” 절차(Drag Loading)는 릴리즈 감속을 제거하지만 임팩트 감속(2-M-1)은 제거하지 않는다. 파워는 볼에 가해지는 총 영향력이며 클럽헤드 질량의 각운동량(Angular Momentum) 휘어진 클럽샤프트 및 트러스트의 유지 또는 구동 작용에 의해 영향을 받는다. 이 모든 파워는 임팩트 감속에 대한 저항력을 제공한다. — 번호 #02만 있고 제목 글씨 없음 · 원문 “질량에 일부가”·“임팩트 감속(2-M-1)”·“휘어진 클럽샤프트”·“각운동량(Angular Momentum)” 표기 그대로."
        },
        {
          "n": "#03 \"원심 가속도(Centrifugal Acceleration)\" · 두 번째 지렛대(골프 클럽) · Swinger vs Hitter",
          "t": "#03 — “원심 가속도(Centrifugal Acceleration)”는 가속도에 확고하게 비례하며 릴리즈 후에 최대 속도에 도달하고 일정하게 유지하려 한다 · Throw-Out Action=원심력이 두 번째 지렛대(골프 클럽)를 임팩트로 보내는 “원심 가속도” · 엔드리스 벨트 효과에 적용받는다 · Swinger는 전적으로 의존 / Hitter는 그렇지 않다",
          "d": "도해 ENDLESS BELT EFFECT(벨트·풀리 2개·손·클럽헤드 · 라벨 PULLEYS (2)·BELT·HAND SPEED·CLUBHEAD SPEED·LINEAR TRAVEL·RADIAL TRAVEL·하단 2-K #6 CLUBHEAD TRAVEL - LINEAR VS. RADIAL — 작은 라벨 일부 흐림). “원심 가속도(Centrifugal Acceleration)”는 가속도에 확고하게 비례하며 릴리즈 후에 최대 속도에 도달하고 일정하게 유지하려 한다. 이 Throw-Out Action은 원심력이 두 번째 지렛대(골프 클럽)를 임팩트로 보내는 “원심 가속도”이다. 엔드리스 벨트 효과에 적용받는다. Swinger는 원심력을 사용하는 기술에 전적으로 의존하는 반면 Hitter는 그렇지 않다. — 원문 “확고하게 비례하며”·“적용받는다” 표기 그대로."
        },
        {
          "n": "#04 도리깨(Flail)의 법칙 3단계 · 도해 6-A-2. Primary Lever Assembly(F·W·P)",
          "t": "#04 — 도리깨(Flail)의 법칙 3단계: ① “스윙글(클럽)”이 “핸들(원팔)”과 “In line”인 완전 확장이 되면 “원심 가속”이 발생한다 ② “In-Line”이 되있을 때(따라 잡음) “원심 가속”은 안정화가 된다 ③ “In-Line” 통과하면 다시 “In line” 백업이 되고 “원심 감속”이 엄청난 파워 손실로 시작된다 · 도해 6-A-2. Primary Lever Assembly(F·W·P)",
          "d": "도해 6-A-2. Primary Lever Assembly — 회색 배경, 라벨 F(받침점)·W(무게)·P(힘) + 노란 원호. 첫 번째 지렛대를 일반적인 도리깨와 비교할 수 있다. 아래는 세 단계는 Swinger의 주요 관심사인 “도리깨(Flail)의 법칙”이다. ✔ 도리깨 첫 번째 법칙: “스윙글(클럽)”이 “핸들(원팔)”과 “In line”인 완전 확장이 되면 “원심 가속”이 발생한다. ✔ 도리깨 두 번째 법칙: “In-Line”이 되있을 때(따라 잡음) “원심 가속”은 안정화가 된다. ✔ 도리깨 세 번째 법칙: “In-Line” 통과하면 다시 “In line” 백업이 되고 “원심 감속”이 엄청난 파워 손실로 시작된다. — 원문 “아래는 세 단계는”·“스윙글(클럽)”·“핸들(원팔)”(1200dpi — ‘원’ 표기, 왼팔의 오타로 추정)·“In line” vs “In-Line”·“되있을”(붙여쓰기)·“백업이 되고” 표기 그대로."
        },
        {
          "n": "#05 엔드리스 벨트 효과 · 딜리버리 패스(손)의 물리학 · 1). 반지름 2). 벨트 스피드 3). 도르래 크기",
          "t": "#05 — 앵귤러 모션에서 또 다른 중요한 요소는 딜리버리 패스(손)의 물리학인 엔드리스 벨트 효과이다 · 직선 부분=선형 모션(Linear Motion) → 동일한 MPH · 풀리(도르래) 도달(릴리즈) 시 속도 변화 없이(일정한 핸드 스피드) 클럽헤드는 앵귤러 모션으로 표면 속도가 다음에 비례하여 증가 — 1). 반지름, 2). 벨트 스피드, 3). 도르래 크기",
          "d": "도해 초록 박스 Endless Belt Effect(p.108 디바이더와 같은 계열). 앵귤러 모션(Angular Motion)에서 또 다른 중요한 요소는 딜리버리 패스(손)의 물리학인 엔드리스 벨트 효과이다. 엔드리스 벨트의 직선 부분에서 선형 모션(Linear Motion)에 의해 벨트와 클럽헤드는 동일한 MPH 속도를 갖는다. 벨트가 풀리(도르래)에 도달하면(릴리즈) 속도(MPH)의 변화 없이(일정한 핸드 스피드) 클럽헤드는 앵귤러 모션으로 표면 속도가 다음에 비례하여 증가한다. 1). 반지름, 2). 벨트 스피드 그리고 3). 도르래 크기. 도르래 크기 및/또는 벨트 스피드를 늘리면 클럽헤드 속도(MPH)가 증가한다. — 번호 #05만 있고 제목 글씨 없음 · 원문 “딜리버리 패스(손)의 물리학인”·“1).”·“3).” 표기 그대로."
        },
        {
          "n": "#06 로프 핸들 vs 액슬 핸들 · 힌지 핀과 같은 볼트로 조여서 \"Cocked\"/\"Rotated\"만 · 의무적인 플랫한 원 손목",
          "t": "#06 — 트러스트가 원팔(핸들)에만(원심력) → 클럽샤프트(스윙글)는 로프 핸들(상승하는 클럽헤드, Swinging) / 클럽헤드 래그 프레슈어 → 샤프트 프리스트레스(힘) → 액슬 핸들(안정적인 클럽헤드 관성, Hitting) · 첫 번째 지렛대는 힌지 핀과 같은 볼트로 조여 “Cocked”/“Rotated”만 → “핸들”을 통과할 수 없다 = 의무적인 플랫한 원 손목",
          "d": "트러스트가 원팔(핸들)에만 적용되는 경우(원심력), 클럽샤프트(스윙글)는 로프 핸들(상승하는 클럽헤드)과 비슷하지만(Swinging), 클럽헤드 래그 프레슈어에 인해 샤프트가 프리스트레스(힘)를 받게 되면 액슬 핸들(안정적인 클럽헤드 관성)에 가까워진다(Hitting). 그러나 첫 번째 지렛대는 다소 도리깨와 비슷하여, 끈으로 묶는 것이 아니라 힌지 핀과 같은 볼트로 조여서 “Cocked” 및/또는 “Rotated”만 할 수 있으며 전체 확장 쪽으로 이동하는 동안 “핸들”을 통과할 수 없다. 이것은 의무적인 플랫한 원 손목을 보장한다. — 원문 “원팔(핸들)”(600dpi)·“래그 프레슈어에 인해”(띄어쓰기)·“프리스트레스(힘)”·“비슷하여,” 쉼표(p.108엔 없음)·“원 손목”(600dpi) 표기 그대로."
        },
        {
          "n": "#07 THE LEVER · APPLICATION OF FORCE · 회피/통제/과압 · FORM#3만 골프 스트로크에 적용",
          "t": "#07 THE LEVER — 도해 FORM III(FULCRUM·FORCE·WEIGHT) · APPLICATION OF FORCE: 포스(힘)는 나쁜 습관이 들기 전에 다뤄야 한다 · 제어 3가지 (1) 회피(avoid) (2) 통제(harness) (3) 과압(overpower) · 공학(Engineering)=#3의 필요성을 최소화하기 위해 #1 또는 #2를 적용 · #1 직선 이동=원심력 회피 · #2 축을 적절하게 기울이면 정상 플레인으로 통과 · #3 “동등 및 반대 반응의 법칙”=클럽헤드 감속 최소화 · FORM#3만 골프 스트로크에 적용",
          "d": "골프 스트로크에서 발생하는 포스(힘)는 나쁜 습관이 들기 전에 다뤄야 한다. 하지만 포스나 모션의 법칙은 바뀌지 않는다. 제어를 위해 할 수 있는 세 가지는 (1) 회피(avoid), (2) 통제(harness) 또는 (3) 과압(overpower)이다. 공학(Engineering)은 #3의 필요성을 최소화하기 위해 #1 또는 #2를 적용하는 연구이다. #1 관련: 직선으로 이동하면 원심력을 피할 수 있다. #2 관련: 축이 적절하게 기울어지면 회전 모션은 원하는 플레인 라인을 향해 회전 요소의 보정 없이 주어진 정상 플레인으로 통과하게 한다. #3 관련: 클럽헤드에 대한 볼의 “동등 및 반대 반응의 법칙”은 래그 프레슈어에 의해 임팩트에서 클럽헤드 감속을 최소화한다. 3개의 지렛대 양식 중 FORM#3만 골프 스트로크에 적용된다. — 도해 FORM III(FULCRUM·FORCE·WEIGHT) · 원문 “다뤄야 한다”·“과압(overpower)”·“축이 적절하게 기울어지면”·“‘동등 및 반대 반응의 법칙’”(600dpi)·“FORM#3만”(붙여쓰기) 표기 그대로."
        },
        {
          "n": "CH 2 (6) 원문 표기 주의",
          "t": "CH 2 (6) 원문 표기 주의 — “끈으로 묶는”(p.108·114) · “핸들(원팔)”(p.112) · “원팔(핸들)”(p.114) · “원 손목”(p.114) · “되있을”(p.112) · “래그 프레슈어에 인해”(p.114) · “‘동등 및 반대 반응의 법칙’”(p.115) · “FORM#3만”(p.115) · “임팩트 감속(2-M-1)”(p.110)",
          "d": "원문 표기 그대로: p.108·p.114 “끈으로 묶는” · p.112 “핸들(원팔)”(왼팔의 오타로 추정)·“되있을”(붙여쓰기) · p.114 “원팔(핸들)”(왼팔의 오타로 추정)·“원 손목”(왼 손목의 오타로 추정)·“래그 프레슈어에 인해”(띄어쓰기) · p.115 “‘동등 및 반대 반응의 법칙’”·“FORM#3만”(붙여쓰기) · p.110 “임팩트 감속(2-M-1)” · p.112 “In line” vs “In-Line”."
        },
        {
          "n": "p.116 경계 — BASIC POWER 디바이더",
          "t": "p.116 CHAPTER 2 BASIC POWER 디바이더 · 49단원은 p.116~부터 — 48단원은 p.108~115에서 깔끔하게 끊음",
          "d": "p.116 CHAPTER 2 BASIC POWER 디바이더(사진 1컷 + “클럽헤드 파워는 ‘1/2MV²’인 운동 에너지(Kinetics Energy)에 비례한다…”) — 49단원은 p.116~부터 · 48단원은 p.108~115(디바이더 + #01~#07 · 8쪽)에서 깔끔하게 끊음."
        }
      ],
      "formula": "p.108 ENDLESS BELT (+ THE FLAIL) 디바이더 → #01 THE FLAIL(p.109) → #02(p.110) → #03(p.111) → #04(p.112) → #05(p.113) → #06(p.114) → #07 THE LEVER(p.115) → p.116 BASIC POWER 디바이더",
      "extra": "CH 2 (6) — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · TGM 7판 CH 2 ENDLESS BELT (+ THE FLAIL) p.108~115(#01~#07) · p.108 CHAPTER 2 ENDLESS BELT (+ THE FLAIL) 디바이더 · p.116 CHAPTER 2 BASIC POWER 디바이더(다음 섹션 p.116~)",
      "line": "손이 같은 속도로 직선으로 움직여도 클럽헤드가 풀리(릴리즈)를 만나는 순간 회전으로 바뀌며 표면 속도가 확 올라가요 — 이게 엔드리스 벨트 효과이고, 크기는 ① 반지름 ② 손 스피드 ③ 도르래 크기 셋에 비례해요. 회전에는 두 갈래가 있어요: Hitting은 직선으로 미는 힘(오른팔 트러스트)을 원심력이 회전으로 바꾸는 것, Swinging은 원심력 피벗이 지렛대를 임팩트로 잡아당기는 것이에요. 도리깨 법칙 세 단계 — 클럽이 왼팔과 일직선(풀 익스텐션)이 되면 원심 가속이 생기고, 그 일직선 순간에 안정되고, 지나쳐 다시 백업되면 원심 감속으로 파워를 잃어요. 힘이 왼팔에만 실리면 로프 핸들(Swinging), 래그 프레슈어로 샤프트에 프리스트레스가 걸리면 액슬 핸들(Hitting)이고, 첫 번째 지렛대는 힌지 핀에 볼트로 조인 것처럼 Cocked·Rotated만 가능해서 플랫한 왼 손목이 의무가 돼요. 힘을 다루는 법은 회피(avoid)·통제(harness)·과압(overpower) 셋 — 공학은 과압에 기대지 않도록 회피와 통제를 쓰는 거고, 지렛대 세 양식 중 골프엔 FORM#3만 쓰여요."
    },
    {
      "id": "ch2-basic-power",
      "num": "㊾",
      "en": "Basic Power — #01 ~ #07 (p.116~123)",
      "ko": "CH 2 일곱 번째 묶음 · #01~#07 · 클럽헤드 파워=\"1/2MV²\" 운동 에너지 · 트러스트(근력=히터 / 원심력=스윙어) · \"원심 가속도\" · 어큐뮬레이터 15가지 변형 · GENERATORS/MUSCLES · 근육 5개 · Extensor Action · Checkrein Action · BODY POWER",
      "ref": "CH 2 · p.116~123",
      "label": "Basic Power",
      "summary": "TGM 7판 CH 2 BASIC POWER (p.116~123 · #01~#07) — p.116 CHAPTER 2 BASIC POWER 디바이더: “클럽헤드 파워는 \"1/2MV² \"인 운동 에너지(Kinetics Energy)에 비례한다. 클럽헤드 속도는 가속력인 트러스트에 의해 개발되며 트러스트는 일반적으로 트러스트가 만들어지는 속도와 관계없이 일정하다. 이 트러스트는 근력(히터) 및/또는 원심력(스윙어) 일 수 있다.” p.117 #01 ENERGY-POTENTIAL AND KINETIC (배너 BASIC POWER): 같은 문장 2개 반복 · “파워는 볼에 가해지는 총 영향력이며 클럽헤드 질량의 각운동량(Angular Momentum), 휘어진 클럽샤프트 및 트러스트의 유지 또는 구동 작용에 의해 영향을 받는다.” “이 모든 파워는 임팩트 감속에 대한 저항력을 제공한다.” p.118 #02: “\"원심 가속도(Centrifugal Acceleration)\"는 릴리즈 후에 최대 속도에 도달하고 일정하게 유지하려 한다.” “Drive Loading(10-19-A)을 사용하면 원심력의 바깥쪽 포스는 휘는(Bent) 클럽샤프트의 움직임을 줄일 수 없으며 분리 시 더 많이 휘게 한다.” “그래서 항상 임팩트를 통해 래그를 유지해야 한다.” “어큐뮬레이터 15가지 변형을 사용하여 파워를 만들 수 있다.” “클럽헤드 래그 프레슈어 프레슈어 포인트가 파워 조정자이며 클럽헤드 가속률(Acceleration Rate) 및 방향을 감지하여 파워를 측정한다.” p.119 #03 GENERATORS (배너 MUSCLES): “실제로 피벗 트러스트(원심력)가 어큐뮬레이터 #4를 임팩트로 구동하는 것은 파워 패키지의 딜리버리, 안내 및 지원과 동일하다.” “피벗 트러스트 만(스윙어)사용 할 경우 오른팔 트러스트는 상실된다(히터).” “파워 패키지 트러스트만(히터) 사용할 경우 원심력에 의한 모멘텀 전송이 상실된다(스위어).” “드라이버를 사용하는 경우에만 피벗 트러스트와 파워 패키지 트러스트를 모두 사용할 수 있다.” “피벗 트러스트의 경우 Drag Loading(10-19-C)에 의해 프레슈어 포인트 #1를 트러스트에 추가하거나 파워 패키지 트러스트의 경우는 숄더 틴을 추가해야 한다.” p.120 #04: “클럽페이스 정렬을 제어하기 위해 손은 클럽을 팔에 부착한 강력한 조정 가능한 클램프가 되어야 한다.” “심지어 손목 콕킹 조차도 손목 근육의 작용이 적절하지 않으며 유일한 손목의 근육 기여는 \"유지(holding on)\"이다.” “손에 의해 파워를 만들려는 가장 큰 위험은 \"노력\"이 \"파워\"라고 믿는 것이다.” “아무리 노력해도 플레이어의 최대 회전 속도 이상을 만들 수 없다.” “클럽헤드 가속을 \"추월(Overtaking)\" 과정으로 만들어야 한다.” p.121 #05: “파워 패키지의 파워는 지렛대를 통해, 클럽헤드의 이동은 팔, 손 및 상부 몸통 근육에 할당된다.” 이두근 - 팔꿈치를 굽힘 · 삼두근 - 팔꿈치를 똑바로 폄 · 삼각근 - 팔을 올림 · 흉 근 - 어깨와 팔을 앞으로 당김 · 활배근 - 어깨와 팔을 뒤로 당김. “첫째, 이두근과 활배근이 쓰임이 적을수록 좋다.” “오른 이두근은 백 스트로크 동안만 활성화되며 왼쪽 이두근는 다음 스트로크에서 사용되지 않는다.” “왼팔은 완전히 \"수동적\"으로 흉근과 삼두근에 의해서만 움직여야 한다.” p.122 #06: “파워 패키지 미슬 파워(히터)는 거의 전적으로 오른 삼두근에 의해 오른 팔꿈치가 곧게 펴지는 Extensor Action과 어큐뮬레이터 #1에 의해 파워가 제공된다.” “다음 스트로크에서는 오른 삼두근과 흉근을 사용해야 하며 특히 Hitting의 경우 왼쪽의 도움이 필요하지 않다.” “삼각근이 팔을 들어 올리고 활배근이 팔을 뒤로 당겨 백 스트로크 및 피니쉬 팔의 움직임을 만든다.” “활배근의 유일한 공헌은 삼각근이 팔을 들어 올리는 동안 어깨가 아닌 팔만 뒤로 당기는 것이다.” “Checkrein Action과 함께 팔꿈치를 구부리기 위한 것이다.” [CHECKREIN ACTION — 왼쪽 어깨에 매달린 팔을 오른손으로 아래로 당겨 오른 팔꿈치를 접는 포스(힘).] p.123 #07 BODY POWER: “스윙을 위한 왼팔의 역할은 바디 모멘텀의 전달이며 매우 중요하다.” “다음 스트로크에서 작용하는 관성은 왼팔을 가슴에 붙게 하고, 바디 턴은 왼팔을 가속하며, 모멘텀에 의해 왼팔이 유지되면 왼팔이 힘이 들어가는 느낌이 들 수도 있다.” “Swinger의 본질적인 피벗 트러스트는 수동적인 왼팔을 임팩트를 향해 궤도로 진입시키는 바디 파워이거나 피벗에 오른 삼두근의 움직임을 클럽헤드 속도에 추가하는 Hitter의 로드된 파워 패키지의 초기 가속을 만드는 것으로 간주해야 한다.” p.124는 CHAPTER 2 CLUBHEAD LINE OF FLIGHT 디바이더 — 다음 섹션(50단원 p.124~ · CH 2 마지막 섹션).",
      "keys": [
        {
          "n": "p.116 디바이더 · CHAPTER 2 BASIC POWER",
          "t": "p.116 디바이더 — BASIC POWER: 클럽헤드 파워는 \"1/2MV² \"인 운동 에너지(Kinetics Energy)에 비례한다 · 클럽헤드 속도는 가속력인 트러스트에 의해 개발되며 트러스트는 일반적으로 트러스트가 만들어지는 속도와 관계없이 일정하다 · 이 트러스트는 근력(히터) 및/또는 원심력(스윙어) 일 수 있다",
          "d": "CHAPTER 2 BASIC POWER 디바이더 — 사진 1컷(골퍼가 드라이버를 백스윙 탑 부근까지 든 스윙 사진) + CHAPTER 2 / BASIC POWER 배너. 클럽헤드 파워는 \"1/2MV² \"인 운동 에너지(Kinetics Energy)에 비례한다. 클럽헤드 속도는 가속력인 트러스트에 의해 개발되며 트러스트는 일반적으로 트러스트가 만들어지는 속도와 관계없이 일정하다. 이 트러스트는 근력(히터) 및/또는 원심력(스윙어) 일 수 있다. — 원문 “Kinetics Energy”(s 포함)·“\"1/2MV² \"인” 표기 그대로."
        },
        {
          "n": "#01 ENERGY-POTENTIAL AND KINETIC · 트러스트 · 각운동량 · 임팩트 감속에 대한 저항력",
          "t": "#01 ENERGY-POTENTIAL AND KINETIC — 클럽헤드 파워는 \"1/2MV² \"인 운동 에너지(Kinetics Energy)에 비례한다 · 클럽헤드 속도는 가속력인 트러스트에 의해 개발 · 트러스트는 만들어지는 속도와 관계없이 일정 · 근력(히터) 및/또는 원심력(스윙어) · 파워는 볼에 가해지는 총 영향력 · 각운동량(Angular Momentum), 휘어진 클럽샤프트 및 트러스트의 유지 또는 구동 작용 · 이 모든 파워는 임팩트 감속에 대한 저항력을 제공한다",
          "d": "배너 BASIC POWER. 제목 끝에 ENERGY 없이 “ENERGY-POTENTIAL AND KINETIC”. 클럽헤드 파워는 \"1/2MV² \"인 운동 에너지(Kinetics Energy)에 비례한다. 클럽헤드 속도는 가속력인 트러스트에 의해 개발되며 트러스트는 일반적으로 트러스트가 만들어지는 속도와 관계없이 일정하다. 이 트러스트는 근력(히터) 및/또는 원심력(스윙어) 일 수 있다. 파워는 볼에 가해지는 총 영향력이며 클럽헤드 질량의 각운동량(Angular Momentum), 휘어진 클럽샤프트 및 트러스트의 유지 또는 구동 작용에 의해 영향을 받는다. 이 모든 파워는 임팩트 감속에 대한 저항력을 제공한다. — p.116 디바이더 문장 2개 반복 · 원문 “각운동량(Angular Momentum),” 뒤 쉼표 표기 그대로."
        },
        {
          "n": "#02 \"원심 가속도(Centrifugal Acceleration)\" · Drive Loading(10-19-A) · 래그 유지",
          "t": "#02 — \"원심 가속도(Centrifugal Acceleration)\"는 릴리즈 후에 최대 속도에 도달하고 일정하게 유지하려 한다 · Drive Loading(10-19-A)을 사용하면 원심력의 바깥쪽 포스는 휘는(Bent) 클럽샤프트의 움직임을 줄일 수 없으며 분리 시 더 많이 휘게 한다 · 그래서 항상 임팩트를 통해 래그를 유지해야 한다",
          "d": "\"원심 가속도(Centrifugal Acceleration)\"는 릴리즈 후에 최대 속도에 도달하고 일정하게 유지하려 한다. Drive Loading(10-19-A)을 사용하면 원심력의 바깥쪽 포스는 휘는(Bent) 클럽샤프트의 움직임을 줄일 수 없으며 분리 시 더 많이 휘게 한다. 그래서 항상 임팩트를 통해 래그를 유지해야 한다. — 번호 #02만 있고 제목 글씨 없음 · 주황 세로 바 문단 · 원문 “휘는(Bent)”(600dpi 확인) 표기 그대로."
        },
        {
          "n": "#02 어큐뮬레이터 15가지 변형 · 클럽헤드 래그 프레슈어가 파워 조정자 · 가속률(Acceleration Rate) 및 방향",
          "t": "#02 — 어큐뮬레이터 15가지 변형을 사용하여 파워를 만들 수 있다 · 클럽헤드 래그 프레슈어 프레슈어 포인트가 파워 조정자이며 클럽헤드 가속률(Acceleration Rate) 및 방향을 감지하여 파워를 측정한다",
          "d": "어큐뮬레이터 15가지 변형을 사용하여 파워를 만들 수 있다. 클럽헤드 래그 프레슈어 프레슈어 포인트가 파워 조정자이며 클럽헤드 가속률(Acceleration Rate) 및 방향을 감지하여 파워를 측정한다. — 빨간 밑줄: “클럽헤드 래그 프레슈어 프레슈어 포인트가 / 파워 조정자이며”·“클럽헤드 가속률(Acceleration Rate) 및 / 방향을 감지하여 파워를 측정한다.” · 원문 “프레슈어 프레슈어”(중복 인쇄) 표기 그대로."
        },
        {
          "n": "#03 GENERATORS (배너 MUSCLES) · 피벗 트러스트 vs 파워 패키지 트러스트 · 드라이버 · Drag Loading(10-19-C)",
          "t": "#03 GENERATORS (배너 MUSCLES) — 실제로 피벗 트러스트(원심력)가 어큐뮬레이터 #4를 임팩트로 구동하는 것은 파워 패키지의 딜리버리, 안내 및 지원과 동일하다 · 피벗 트러스트 만(스윙어)사용 할 경우 오른팔 트러스트는 상실된다(히터) · 파워 패키지 트러스트만(히터) 사용할 경우 원심력에 의한 모멘텀 전송이 상실된다(스위어) · 드라이버를 사용하는 경우에만 피벗 트러스트와 파워 패키지 트러스트를 모두 사용할 수 있다 · 피벗 트러스트의 경우 Drag Loading(10-19-C)에 의해 프레슈어 포인트 #1를 트러스트에 추가하거나 파워 패키지 트러스트의 경우는 숄더 틴을 추가해야 한다",
          "d": "제목 GENERATORS · 배너 MUSCLES. 실제로 피벗 트러스트(원심력)가 어큐뮬레이터 #4를 임팩트로 구동하는 것은 파워 패키지의 딜리버리, 안내 및 지원과 동일하다. 피벗 트러스트 만(스윙어)사용 할 경우 오른팔 트러스트는 상실된다(히터). 파워 패키지 트러스트만(히터) 사용할 경우 원심력에 의한 모멘텀 전송이 상실된다(스위어). 드라이버를 사용하는 경우에만 피벗 트러스트와 파워 패키지 트러스트를 모두 사용할 수 있다. 피벗 트러스트의 경우 Drag Loading(10-19-C)에 의해 프레슈어 포인트 #1를 트러스트에 추가하거나 파워 패키지 트러스트의 경우는 숄더 틴을 추가해야 한다. — 주황 제목 문단 4곳 · 원문 “스위어”(스윙어의 오타로 추정, 600dpi 확인)·“숄더 틴을”(숄더 턴의 오타로 추정, 600dpi 확인) 표기 그대로."
        },
        {
          "n": "#04 손목은 클램프 · \"유지(holding on)\" · \"노력\"≠\"파워\" · \"추월(Overtaking)\" 과정",
          "t": "#04 — 클럽페이스 정렬을 제어하기 위해 손은 클럽을 팔에 부착한 강력한 조정 가능한 클램프가 되어야 한다 · 심지어 손목 콕킹 조차도 손목 근육의 작용이 적절하지 않으며 유일한 손목의 근육 기여는 \"유지(holding on)\"이다 · 손에 의해 파워를 만들려는 가장 큰 위험은 \"노력\"이 \"파워\"라고 믿는 것이다 · 아무리 노력해도 플레이어의 최대 회전 속도 이상을 만들 수 없다 · 클럽헤드 가속을 \"추월(Overtaking)\" 과정으로 만들어야 한다",
          "d": "클럽페이스 정렬을 제어하기 위해 손은 클럽을 팔에 부착한 강력한 조정 가능한 클램프가 되어야 한다. 심지어 손목 콕킹 조차도 손목 근육의 작용이 적절하지 않으며 유일한 손목의 근육 기여는 \"유지(holding on)\"이다. 손에 의해 파워를 만들려는 가장 큰 위험은 \"노력\"이 \"파워\"라고 믿는 것이다. 아무리 노력해도 플레이어의 최대 회전 속도 이상을 만들 수 없다. 클럽헤드 가속을 \"추월(Overtaking)\" 과정으로 만들어야 한다. — 도입 3줄 주황색 문단 · 체크 4개(✔) · 원문 “손목 콕킹 조차도”(띄어쓰기) 표기 그대로."
        },
        {
          "n": "#05 근육 5개 · 이두근·삼두근·삼각근·흉 근·활배근 · 왼팔은 완전히 \"수동적\"",
          "t": "#05 — 파워 패키지의 파워는 지렛대를 통해, 클럽헤드의 이동은 팔, 손 및 상부 몸통 근육에 할당된다 · 이두근(팔꿈치를 굽힘)·삼두근(팔꿈치를 똑바로 폄)·삼각근(팔을 올림)·흉 근(어깨와 팔을 앞으로 당김)·활배근(어깨와 팔을 뒤로 당김) · 첫째, 이두근과 활배근이 쓰임이 적을수록 좋다 · 오른 이두근은 백 스트로크 동안만 활성화되며 왼쪽 이두근는 다음 스트로크에서 사용되지 않는다 · 왼팔은 완전히 \"수동적\"으로 흉근과 삼두근에 의해서만 움직여야 한다",
          "d": "파워 패키지의 파워는 지렛대를 통해, 클럽헤드의 이동은 팔, 손 및 상부 몸통 근육에 할당된다. 이두근 - 팔꿈치를 굽힘 / 삼두근 - 팔꿈치를 똑바로 폄 / 삼각근 - 팔을 올림 / 흉 근 - 어깨와 팔을 앞으로 당김 / 활배근 - 어깨와 팔을 뒤로 당김. 첫째, 이두근과 활배근이 쓰임이 적을수록 좋다. 오른 이두근은 백 스트로크 동안만 활성화되며 왼쪽 이두근는 다음 스트로크에서 사용되지 않는다. 왼팔은 완전히 \"수동적\"으로 흉근과 삼두근에 의해서만 움직여야 한다. — 도입 3줄 주황색 문단 · 체크 3개(✔) · 원문 “흉 근”(띄어쓰기)·“활배근”(광배근의 오타로 추정)·“왼쪽 이두근는”(조사 오타) 표기 그대로."
        },
        {
          "n": "#06 파워 패키지 미슬 파워(히터) · Extensor Action+어큐뮬레이터 #1 · Checkrein Action",
          "t": "#06 — 파워 패키지 미슬 파워(히터)는 거의 전적으로 오른 삼두근에 의해 오른 팔꿈치가 곧게 펴지는 Extensor Action과 어큐뮬레이터 #1에 의해 파워가 제공된다 · 다음 스트로크에서는 오른 삼두근과 흉근을 사용해야 하며 특히 Hitting의 경우 왼쪽의 도움이 필요하지 않다 · 삼각근이 팔을 들어 올리고 활배근이 팔을 뒤로 당겨 백 스트로크 및 피니쉬 팔의 움직임을 만든다 · 활배근의 유일한 공헌은 삼각근이 팔을 들어 올리는 동안 어깨가 아닌 팔만 뒤로 당기는 것이다 · Checkrein Action과 함께 팔꿈치를 구부리기 위한 것이다 [CHECKREIN ACTION — 왼쪽 어깨에 매달린 팔을 오른손으로 아래로 당겨 오른 팔꿈치를 접는 포스(힘).]",
          "d": "파워 패키지 미슬 파워(히터)는 거의 전적으로 오른 삼두근에 의해 오른 팔꿈치가 곧게 펴지는 Extensor Action과 어큐뮬레이터 #1에 의해 파워가 제공된다. 다음 스트로크에서는 오른 삼두근과 흉근을 사용해야 하며 특히 Hitting의 경우 왼쪽의 도움이 필요하지 않다. 삼각근이 팔을 들어 올리고 활배근이 팔을 뒤로 당겨 백 스트로크 및 피니쉬 팔의 움직임을 만든다. 활배근의 유일한 공헌은 삼각근이 팔을 들어 올리는 동안 어깨가 아닌 팔만 뒤로 당기는 것이다. 이것은 분명히 백 스트로크와 피니쉬를 만드는 팔의 움직임이며 Checkrein Action과 함께 팔꿈치를 구부리기 위한 것이다. [CHECKREIN ACTION — 왼쪽 어깨에 매달린 팔을 오른손으로 아래로 당겨 오른 팔꿈치를 접는 포스(힘).] — 도입 4줄 주황색 문단 · 체크 4개(✔) · 원문 “미슬 파워(히터)는”(Muscle의 오타로 추정, 600dpi 확인) 표기 그대로."
        },
        {
          "n": "#07 BODY POWER · 바디 모멘텀의 전달 · Swinger의 피벗 트러스트 vs Hitter의 로드된 파워 패키지의 초기 가속",
          "t": "#07 BODY POWER — 스윙을 위한 왼팔의 역할은 바디 모멘텀의 전달이며 매우 중요하다 · 다음 스트로크에서 작용하는 관성은 왼팔을 가슴에 붙게 하고, 바디 턴은 왼팔을 가속하며, 모멘텀에 의해 왼팔이 유지되면 왼팔이 힘이 들어가는 느낌이 들 수도 있다 · Swinger의 본질적인 피벗 트러스트는 수동적인 왼팔을 임팩트를 향해 궤도로 진입시키는 바디 파워이거나 피벗에 오른 삼두근의 움직임을 클럽헤드 속도에 추가하는 Hitter의 로드된 파워 패키지의 초기 가속을 만드는 것으로 간주해야 한다",
          "d": "제목 BODY POWER. 스윙을 위한 왼팔의 역할은 바디 모멘텀의 전달이며 매우 중요하다. 다음 스트로크에서 작용하는 관성은 왼팔을 가슴에 붙게 하고, 바디 턴은 왼팔을 가속하며, 모멘텀에 의해 왼팔이 유지되면 왼팔이 힘이 들어가는 느낌이 들 수도 있다. Swinger의 본질적인 피벗 트러스트는 수동적인 왼팔을 임팩트를 향해 궤도로 진입시키는 바디 파워이거나 피벗에 오른 삼두근의 움직임을 클럽헤드 속도에 추가하는 Hitter의 로드된 파워 패키지의 초기 가속을 만드는 것으로 간주해야 한다. — 앞부분 주황색 · 빨간 밑줄: “…궤도로 진입시키는”·“피벗에 오른 삼두근의 움직임을 / 클럽헤드 속도에 추가하는 Hitter의 로드된”·“파워 패키지의 초기 가속을 / 만드는 것으로 간주해야 한다.” · 원문 “로드된”·“간주해야 한다.” 표기 그대로."
        },
        {
          "n": "CH 2 (7) 원문 표기 주의",
          "t": "CH 2 (7) 원문 표기 주의 — “Kinetics Energy”(p.116·117) · “휘는(Bent)”·“프레슈어 프레슈어”(p.118) · “스위어”·“숄더 틴”(p.119) · “손목 콕킹 조차도”(p.120) · “흉 근”·“활배근”·“왼쪽 이두근는”(p.121) · “미슬 파워”·“CHECKREIN ACTION”(p.122) · “로드된”(p.123)",
          "d": "원문 표기 그대로: p.116·117 “Kinetics Energy”(s 포함)·“\"1/2MV² \"인” · p.118 “휘는(Bent)”·“프레슈어 프레슈어 포인트가”(중복 인쇄) · p.119 “스위어”(스윙어의 오타로 추정)·“숄더 틴을”(숄더 턴의 오타로 추정)·“피벗 트러스트 만(스윙어)사용 할 경우” · p.120 “손목 콕킹 조차도” · p.121 “흉 근”·“활배근”(광배근의 오타로 추정)·“왼쪽 이두근는”(조사 오타) · p.122 “미슬 파워(히터)는”(Muscle의 오타로 추정)·“CHECKREIN ACTION” · p.123 “로드된” · p.124 “원 어깨 관계(지렛대)로”(왼의 오타로 추정)."
        },
        {
          "n": "p.124 경계 — CLUBHEAD LINE OF FLIGHT 디바이더",
          "t": "p.124 CHAPTER 2 CLUBHEAD LINE OF FLIGHT 디바이더 · 50단원은 p.124~부터 — 49단원은 p.116~123에서 깔끔하게 끊음",
          "d": "p.124 CHAPTER 2 CLUBHEAD LINE OF FLIGHT 디바이더(스윙 궤도 도해 + “클럽헤드의 움직임은 액션의 수직면(Vertical Plane)과 경사면(Inclined Plane)에 의해 만들어진다…”) — 50단원은 p.124~부터(CH 2 마지막 섹션) · 49단원은 p.116~123(디바이더 + #01~#07 · 8쪽)에서 깔끔하게 끊음."
        }
      ],
      "formula": "p.116 CHAPTER 2 BASIC POWER 디바이더 → #01 ENERGY-POTENTIAL AND KINETIC(p.117) → #02(p.118) → #03 GENERATORS / MUSCLES(p.119) → #04(p.120) → #05(p.121) → #06(p.122) → #07 BODY POWER(p.123) → p.124 CLUBHEAD LINE OF FLIGHT 디바이더",
      "extra": "CH 2 (7) — 원문에 특정 미스샷을 직접 언급한 문장이 없어 증상 미연결 · TGM 7판 CH 2 BASIC POWER p.116~123(#01~#07) · p.116 CHAPTER 2 BASIC POWER 디바이더 · p.124 CHAPTER 2 CLUBHEAD LINE OF FLIGHT 디바이더(다음 섹션 p.124~ · CH 2 마지막 섹션)",
      "line": "클럽헤드 파워는 운동 에너지 ½MV²예요 — 질량이 같으면 속도가 두 배일 때 파워는 네 배가 돼요. 그 속도는 “트러스트(미는 힘)”로 만들어지는데, 트러스트는 힘을 얼마나 빨리 주느냐와 상관없이 일정한 크기로 나와요. 근력으로 밀면 히터, 원심력으로 던지면 스윙어예요. 다만 원심력은 Drive Loading(10-19-A)을 쓰면 샤프트가 더 휘어지니, 임팩트까지 래그를 꼭 붙들고 가야 해요. 원심력(피벗)으로 어큐뮬레이터 #4를 밀어내는 건 파워 패키지의 딜리버리와 같은 일이고 — 피벗만 쓰면 오른팔 트러스트를, 파워 패키지만 쓰면 원심력의 모멘텀 전송을 잃어요. 둘 다 쓰는 건 드라이버뿐이에요. 손은 클럽을 팔에 붙인 “튼튼한 클램프”라고 생각하세요. 손목 근육이 하는 일은 “유지(holding on)”뿐이고, 손으로 파워를 내려는 가장 큰 위험은 “노력이 곧 파워”라고 믿는 거예요 — 아무리 힘줘도 몸의 최대 회전 속도를 넘길 수 없고, 클럽헤드는 “추월(Overtaking)”로 가속돼야 해요. 히터는 오른 삼두근(Extensor Action)과 어큐뮬레이터 #1로 파워를 만들고, 왼팔은 완전히 수동적으로 흉근과 삼두근에만 맡겨요. 스윙어의 피벗 트러스트는 수동적인 왼팔을 궤도로 밀어 넣는 “바디 파워”예요."
    }
  ]
};
