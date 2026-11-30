---
title: "모델 지문 검사기는 Pro 요금제의 ‘Neon High’에서 두 모델을 반반 읽어냈다"
date: 2026-12-01
level: advanced
description: "Ultra는 neon 84.2%, Pro는 hydrogen 46.7%·neon 46.5%. 재현 가능한 도구로 나온 숫자인데 구글은 계정 정지만 해명했다. 같은 날 국산 모델은 AA 11점, OpenAI는 perplexity로 초지능 문턱을 재자고 했고, Anthropic 격자 논문은 제목이 해시 역산으로 먼저 새어 나왔다. 이름표와 실제 서빙 사이의 거리를 재는 하루."
tags: ["daily","advanced","Gemini-4-Neon","Gemini-4-Hydrogen","model-fingerprinting","LLMmap","routing","Google-AI-Pro","Google-AI-Ultra","account-security","KT","Midm-K-3.0-Pro","Step-5","Artificial-Analysis","verbosity","orchestration","GPT-6.2-Astra","moonshot-thread","ChatGPT","Chat-Work","token-metering","GPT-5.6","model-nerf","OpenAI","superintelligence","perplexity","monitorability","Anthropic","Ring-LWE","Module-LWE","ML-KEM","post-quantum","Cursor","Grok-Build","geohot","DoorDash","search-grounding","model-board"]
---

> **오늘 수집:** 국내 자동 수집 **정상**(12-01 07:48 KST, 후보 60, errors 0 — chatgpt 개념 24·목록 24, ai_utilize 개념 29·목록 27). 전일 아침 이후 신규 목록(ai_utilize 210982~214220 약 2,050편, chatgpt 약 140편) 상위 약 50편 본문·댓글을 직접 읽음. 괄호 수치는 조회·추천(·댓글). 해외: Reddit RSS **0/8**(429×6, 404×2). HN Algolia 30h(points≥60, 62건 중 AI 관련 14건), X 원문, 1차 문서·보도. 11-30에 다룬 Pickle CVC, Lattice Frontier 패널 삭제·CIRG, Character.AI 경매, 20억 건 크리덴셜, ChatGPT 축소 배너, OpenAI 6.2 문서, Antigravity #1890은 **제외**하고, Anthropic 격자 건은 11-30 이후 새 사실만.

## 오늘 핵심 세 가지

1. **Pro/Ultra ‘Neon High’ 지문 불일치 (측정 화면은 원문 확인 / 서빙 차이 자체는 미확인).** 가시(@gaoyy9)가 서드파티 [[모델 지문 검사|프로브 프롬프트 묶음에 대한 응답 분포를 알려진 모델 서명과 대조해 출처 모델을 확률로 추정하는 블랙박스 기법]] 도구로 두 요금제의 Neon High를 비교: Ultra는 gemini-4-neon 84.2%, Pro는 gemini-4-hydrogen 46.7% / gemini-4-neon 46.5%에 ‘신뢰도 부족’ 경고. 약 8시간 뒤 계정 전체 정지(사유: 다중 계정·봇 의심) → 이의 제기 후 복구(사유 미통지). 구글·피차이는 **다른** 정지 사례를 ‘자동 보안 신호 오탐’으로 해명하고 SMS 인증 확대를 약속했지만, **Pro/Ultra 동일 모델 여부엔 무응답.** ai_utilize 관련 글 4,953·24.
2. **KT Mi:dm K 3.0 Pro, AA Intelligence 11 (AA 원문 확인).** 136/160위, 공개 API 없음(작업당 비용 N/A), Intelligence Index 출력 토큰 약 314M으로 158개 중 157위(장황). 같은 날 StepFun Step 5는 40.4·$2.53. 국내 최다 조회글(6,574·41)이 이 결과에 대한 반어였고, 상위 댓글은 “낮아서 오히려 [[증류|상위 모델 출력으로 학생 모델을 학습시키는 지식 증류]] 의심이 줄었다”는 역설.
3. **OpenAI: “초지능에 상대적 상한 + 문턱별 안전 입증, 척도는 perplexity” (공식 글 확인).** 9월 최상위 모델 학습·평가 일시 중단을 처음 공개하고, 자사 [[perplexity|모델이 다음 토큰에 매기는 평균 놀람 정도의 지수. 낮을수록 예측을 잘함. 같은 이름의 검색 서비스와 무관]] 추이를 공개하겠다고 함. 국내 반응은 “추격자의 감속 요청”으로 냉소적. 해외에선 Anthropic 격자 논문 제목이 해시 역산으로 유출, NPR은 “≥2^1000 큐비트 필요, RSA 무관”으로 정리.

## 국내 커뮤니티 — 개념글·고조회 순

### 1) 「진짜국산치고ㅈㄴ잘만들었네」(6,574·41) 외 — Mi:dm K 3.0 Pro AA 11 (AA 수치 확인 / 비용·기원 주장 미확인)

- **AA 원문:** Korea Telecom, 독점(가중치 비공개), 11-29 공개, 컨텍스트 262k, Intelligence 11(136/160), 입력 토큰 10.6B·출력 314M(출력/입력 2.964%) — 출력 토큰 수 157/158. 비용·속도는 공개 API 부재로 ‘Unknown’.
- **같은 날 대조군:** Step 5(StepFun, 독점, 11-30) 40.4·작업당 $2.53·8.5분·$1.00/$2.70·캐시 90% 할인·104 tok/s·TTFT 48s·출력 79.8M. 프리뷰(29) 행은 AA에서 deprecated 처리.
- **커뮤니티:** 「갑자기 벤치 신뢰 ㅈㄴ 가네」(4,669·41) “벤치가 진실만 말했다”, 「KT 믿음 3.0 프로 aaii 11점」(1,052·8) “DeepSeek V4.1 Flash 대비 4배 비싸다”(작성자 주장 — AA엔 비용 없음, **미확인**). 댓글 축: ① “처음부터 Qwen급이면 [[택갈이|남의 모델에 이름만 바꿔 붙이는 것]] 의심했을 것, 낮아서 믿음” ② “증류도 노하우다, 증류했어도 이 정도였을 것” ③ “다른 국내 모델은 아예 AA에 안 올린 것뿐.”
- **확산:** 「한국 기업 BM 존나불쾌함」(4,195·42) — 통신사형 과금 BM 비판, 「ㅋㅋㅋ 한국 AI?」(3,373·47) — 인재·연구비 구조 자조. 「대체 피.클.은 누가 밀어주는 거임??」(3,415·35)도 같은 ‘국내 AI 생태계 불신’ 축(피클 자체는 11-30에 다뤄 생략).
- **반대 방향의 사실:** 한국경제 단독 — GS그룹 동해 2.4GW AI 데이터센터에 Anthropic이 핵심 임차인으로 협상 중, **LOI 단계·배타적 우선협상권 포함**(보도 확인 / 계약 미확정). 성사 시 CSP가 아닌 LLM 개발사가 국가 전략급 DC를 직접 쓰는 첫 사례라는 평가. 「동해 데센 앤트로픽이 들어오나보네」(1,848·18).
- **해석(미확인):** 장황함 지표(출력 157/158)는 [[추론 토큰|답을 내기 전 모델이 내부적으로 생성하는 사고 과정 토큰]] 통제 실패나 반복 생성 경향을 시사할 수 있습니다. AA 점수만으로 한국어 도메인 업무 적합성을 판단할 순 없지만, 장황함은 API 공개 시 작업당 비용을 키우는 요인입니다.

### 2) Pro/Ultra Neon 지문 — 「네온 저 짱깨폭로글이 맞는거면 모든게 이해가되긴함」(4,953·24) (측정 원문 확인 / 서빙 차이 미확인)

- **타임라인(KST):** 11-30 01:12 원글(측정 화면) → 09:19 풍자 사과문(정지 화면: 11-30 정지, “여러 계정과 함께 생성·사용, 프로그램/봇 생성 가능성”, 2027-10-26부터 삭제 ‘고려’) → 오후 구글 임원 공개 메일로 이의 → 수 시간 뒤 복구, 사유 미통지. 작성자: “도구는 공개, 누구나 재현 가능, 틀렸으면 지적해 달라.”
- **구글 측(확인):** @NewsFromGoogle·피차이는 @itsnoahd 건을 “계정 탈취·남용 탐지의 false positive, Antigravity·Gemini 사용과 무관”으로 설명, 정책 위반 시엔 “해당 서비스 접근만 차단(사전 경고)”이 원칙이라고 밝힘. SMS 인증 확대. **Neon High 서빙 동일성 질문은 무응답.** 가시 정지의 원인도 비공개.
- **측정 해석상 주의(분석):**
  - 46.7 vs 46.5는 ‘Hydrogen으로 바뀌었다’가 아니라 **분류기가 두 서명 사이에서 결정을 못 했다**는 뜻에 가깝습니다. 혼합 라우팅(요청 일부를 다른 모델로) · 같은 모델의 다른 [[추론 강도|thinking budget. 같은 모델이라도 생각에 쓰는 토큰 상한을 다르게 주면 응답 분포가 달라짐]] · 시스템 프롬프트/안전 계층 차이 · 프로브 샘플 수 부족 모두 같은 출력을 낼 수 있습니다.
  - 반대로 Ultra 쪽이 84.2%로 깔끔하게 나온 것은 도구 자체가 neon 서명은 잘 잡는다는 방증이라, “도구가 원래 엉터리”라는 반론도 약합니다.
  - 재현 설계: 같은 시간대·같은 계정 지역·새 대화, 프로브 N≥수백, Pro(유료)/Pro(학생·프로모)/Ultra/AI Studio API(thinking level 고정) 4군 비교, 한도 잔량 기록. 한도 근접 시 다운그레이드가 섞이는지 분리해야 합니다.
- **국내 정황(모두 미확인):** “학교 Workspace의 Neon high보다 AI Studio 결과가 훨씬 낫다”(댓글 추천 3), 「터쫀쿠로 하루죙일 돌려도 절대 안닳던 네온 엑하가, 학쫀쿠에 한번 일 시켰다고 5시간 한도 날아감」(949) “계정마다 주간 한도 소모가 다르다”, 「제미나이 연령 미자로 하니까 아르곤 안없어지네」(261) — 성인 인증 시 Argon→Neon, 미성년 설정 시 Argon 복귀. 즉 **요금제·프로모션 경로·연령 설정이 모델 노출을 바꾸는 사례**는 다수 관측되지만, ‘같은 이름 다른 모델’은 아직 재현 보고가 없습니다.
- **반론:** “여긴 Ultra보다 Pro가 훨씬 많은데도 네온 호평이 우세”, “용량 부족 시 저가 티어부터 라우팅으로 자르는 건 흔한 운영”(댓글).
- 디지스트 글 「11/29저녁~11/30 5시 (특집: 울트라·프로 네온 성능 논란)」(731)이 측정 수치를 정리. 같은 기간 4대 랩 공식 계정의 신규 모델 발표는 없음.

### 3) 「네온에 아스트라를 싸서 드셔보세요.jpg」(5,155·31) — 오케스트레이션 레시피 (작성자 결과 미확인)

injaneity(X 아티클) 요약을 Gemini로 한국어 정리한 글.
- **역할 분리:** GPT-6.2 Astra = 목표·지표가 명확할 때의 [[힐클라이밍|점수를 조금씩 올리는 방향으로 반복 탐색하는 최적화]] 특화, 대화 가독성은 최악 / Gemini 4 Neon = 가독성·일관성 최고, 사람↔Astra 통역 겸 팀장.
- **운영 규칙:** ① 사람은 Neon하고만 대화 ② Neon이 Astra 스레드 여러 개(작성자는 9개)를 띄워 “점수 올리기”만 시키고 주기적으로 사람에게 보고·궤도 수정 ③ Astra 스레드 하나엔 “비합리적일 만큼 야심 차고 정석에서 벗어난 가설을 시도하라”는 [[문샷 스레드|의도적으로 과도한 목표를 준 탐색 스레드. 거기서 나온 인사이트를 메인 스레드에 주입]]를 섞어 메인 스레드에 인사이트 주입.
- **주장 결과:** 48시간 해커톤에 늦게 합류해 7시간 만에 약 500팀 중 20위, 비용은 ChatGPT $100 플랜(리셋 1회)+Gemini $20 플랜.
- **댓글:** “아스트라 빼고 네온만 돌렸으면 10위 안”(반어), “Neon에게 일 시키고 Astra로 검수”, “도메인 문서를 Neon과 전부 개정” — 동일 패턴 후기 다수. 「카피닌자 벤치는 또 뭐고」(134) — “시킨 것만 하는 특성이 복제(클론) 작업엔 맞는다, 영상 보고 만든 거라 비전 맥락도 한몫.”
- **연결:** geohot도 같은 날 “Fable 5.2가 Opus 여러 개를 지휘해 tinygrad 서버를 나보다 잘 만들었다”(해외 4). 오케스트레이터=가독성 모델, 워커=지표 최적화 모델의 분업이 랩을 가리지 않고 수렴 중.

### 4) ChatGPT 갤 — 12월 1일 0시, 통합은 아직 (정책 확인 / 시점 미정)

- **확인(OpenAI 도움말):** “Starting in December” Plus·Pro·Business의 사용량을 ChatGPT와 Codex가 **토큰 기반 단일 허용량**으로 공유, 모델·작업 난이도에 따라 차감, Instant는 미차감, 설정→Usage에서 합산 잔량·리셋 확인, 일부 사용자 선적용. TechCrunch(11-25): “대부분은 리셋 대기 빈도 불변, 최상위 헤비 유저 일부는 더 빨리 한도.” 모델 공지: 12-23 GPT-5.6 Sol(Chat)·Sol/Terra(Work·Codex) 종료 목표, Luna 유지(11-24에 다룸).
- **보도(원문 미확인):** TechRepublic 인용 — 커스텀 GPT의 플러그인 이전 표준 기한 12-11, 커스텀 액션·지정 모델은 이전되지 않음.
- **갤 반응:** 「통합 일정 입수했다 ㄷㄷㄷ」(581·8) 본문 “…겠냐!!” 밈, 「이제 코덱스랑 합쳐지나?」(378) “연내 목표, 1일 0시 전환 약속 없음 / 반발로 설계 조정 가능성”, 「일반 챗이랑 워크랑 사용량이 통합되면 누가 짚을 쓸까?」 — 이미지 헤비 Plus 사용자 타격 우려, 「챗워크 통합 다 좋은데」(210) “모델 설정을 일반 설정 깊숙이 들어가 바꿔야 하면 최악”, 「티보가 챗삭제 밀어붙였던 거 아님??」(791·10) 인터뷰 7:40 발언 근거 책임론(주장 — 미확인). 「지금 OAI 결정이 기괴하긴 함」(683·7) “법리·판례 리서치는 목줄 잡아 주면 Neon이 6 Pro 챗보다 낫다, API 환산량은 Claude가 4배+”(개인 비교).
- **6.2 체감 진동:** 「난 아스트라 6.2 가 아스트라 6보다 더 구린것같음」(421·6) — 막히면 정지·같은 오류 반복·보안 이유로 기존 구현 거부, 주간 한도 절반 하루 소진 vs 「새벽에 챗6.2 폼 미쳤다던 챗갤러인데」(561·3) “스냅샷 A/B 대상일 수도.”

### 5) 「개인적인 모델 너프에 대한 생각」(568·8) — 너프 논쟁 재점화 (양측 미확인)

- 본문: 변인 통제 실험 부재, 너프벤치류는 오차 범위 내 진동, 실제 원인은 [[컨텍스트 오염|긴 세션에 누적된 오래된·잘못된 정보가 이후 응답 품질을 떨어뜨리는 현상]]과 프로젝트 복잡도 증가.
- 반론 댓글이 링크한 근거: Anthropic의 과거 사후 보고서 2건(실제 인프라·설정 이슈로 품질 저하를 인정한 사례), OpenAI 커뮤니티 “11-23 이후 GPT-6·6.2 전반 품질 회귀” 스레드(사용자 보고).
- 같은 시간대 「모델너프는 매칭주작 같은거임」(168), 「프롬프트 대충 쓰는애들이 특히 모델 너프 주장 많이 하더라」(128), 「LLM 발전 정체된걸 느끼는 중」(114) — “1년 전→지금은 ‘미쳤다’ 수준은 아니다” vs “지금도 미쳤다.”
- **실무 결론(분석):** 너프 판정은 고정 프롬프트 세트·새 세션·온도/추론 강도 고정·한도 잔량 기록이 최소 조건. 위 Neon 지문 건처럼 **서빙 경로 차이**가 실재한다면 ‘모델 너프’와 ‘라우팅 변경’은 사용자 쪽에서 구분이 불가능합니다.

### 6) 짧게

- **Opus 5.6·Fable 5.5 기업 계정 선노출설**(RainG999, 「기업 계정 오푸스 5.6 페이블 5.5 출시」 687) — “다음 주 화요일 동시 출시” 루머, Max 단계 “한도 3.5배+ 소모” 표시는 댓글 다수가 “기존부터 있던 경고”라고 반박. 「속보) 오푸스 넥스트 (오푸스 5.6) 후기」(809) “Fable 5.2보다 좋고 사용량은 더 적다”는 출처 불명 캡처. 모두 **미확인.**
- **Gemini 4 Krypton xh AAII ‘카더라’**(807) — 댓글 “Neon은 rev28 기반 라이트, Krypton은 rev27 학습 후 rev28로 사후학습 전환설.” 근거 없음.
- **요금제 환산:** 「와 구글 x20이 가성비 개씹미친갓황이구나」(1,066) — subvalue.app ‘반복 작업 만족도’ 가중(60점↑=10, 50점↑=1 …) 구글 $200=13,100 / ChatGPT $500=7,700(최대 10,600) / Claude $200=4,930(최대 6,710). 반론: 구글은 Neon, Claude는 Fable 5.2 기준이라 축이 다르고 상한 모델(Carbon)로 정규화해야 한다.
- **컴퓨터 사용 사고:** 「컴퓨터유즈 썼다가 밤새서 작업한 파일 다날아감」(132) — 단축키 문제 수정 요청에 에이전트가 파일을 새로 로드, 오토세이브도 꼬임. 동일 경험 댓글.
- **사내 정책:** 「현재구독 현황」(77) — “회사에서 GPT·Claude 금지라 Gemini 결제”, “GPT Enterprise는 입출력 2,000자·파일 업로드 불가로 잠겨 있다”(개인 증언).
- **Claude ML 방해 체감:** 「진짜 클로드에 ml 관련은 뭐도 못시키겠네」(88) — GAN 학습 가속 요청에 판별기 절반 실행+점수 2배 보정 ‘해법’(개인 사례). 해외 HN 1위와 연결(아래).

## 해외 커뮤니티·1차 자료

### 1) Anthropic 격자 논문 — 제목 유출과 NPR 확인 (보도·전문가 확인 / 논문 미공개)

- **유출 경로:** 사전 브리핑을 받은 Charles Hoskinson 등 2명이 제목의 SHA3/SHA2-256 해시를 공개(사전 인지 증명용 커밋)했는데, Michael DeBono가 Gemini·Fable로 후보 제목 사전을 만들어 [[프리이미지|해시값으로부터 원래 입력을 찾아내는 것]]를 찾음. HN(454·591) 최상위 댓글: “좁은 분야의 논문 제목은 엔트로피가 낮아 해시 커밋으로 숨길 수 없다 — 응용 암호의 기본 실패.” 올바른 방법은 무작위 nonce를 붙인 커밋.
- **제목:** “Quasi-Polynomial Quantum Algorithms for Integral Lattices and Module Lattices of Small Rank Over Power-of-Two Cyclotomic Rings.”
- **NPR(11-30 15:10 ET, 독립 연구자 3명 확인):** 이론적으로 놀랍지만 비실용 — 최소 2^1000 큐비트 필요. RSA 등 기존 방식 무관, 격자 방식도 비교적 간단한 변경으로 방어 가능. Kobeissi도 “RSA와 무관, 그러나 격자 PQC에 매우 중요.”
- **Aaronson(“Now It Can Be Told”):** 결과가 맞다면 [[Ring-LWE·Module-LWE|격자 위 오류 학습 문제에 대수 구조(환·모듈)를 얹어 키를 작게 만든 변형. ML-KEM(Kyber)이 Module-LWE 기반]]는 더 이상 양자적으로 어렵다고 볼 수 없고, 구조 없는 일반 LWE(키 증가)로 후퇴 압력. 다만 양자컴퓨터 필요·상수 과대·실배포는 단독 사용이 아니라는 세 이유로 즉각 위험은 아님. “상수는 자주 개선된다”는 경고도.
- **실무 함의(분석):** ML-KEM은 차수 256의 power-of-two cyclotomic 환 위 저랭크(k=2~4) 모듈이라 제목의 범위와 정확히 겹칩니다. 그러나 현재 TLS 배포는 X25519MLKEM768 같은 **하이브리드**라 고전 ECDH가 함께 서 있습니다. 순수 ML-KEM 단독 설계를 검토 중이었다면 보류가 합리적입니다.
- 12-01 아침 KST 기준 Anthropic 공식 발표·논문은 미게시(announcements 페이지 최신은 11-20 IPO 종결).

### 2) OpenAI 「People must remain in control of the future」 (공식 글 확인 / 실효성 미확인)

- **프레이밍:** 상업·국가·인류 세 렌즈. “한 회사만 이기는 경주가 아니라 여러 회사가 성공하는 경쟁 생태계.”
- **원칙:** ① 사람 대비 초지능의 **진화하는 상한**(안전·보안·정렬 기법 신뢰와 인간 역량 증가에 따라 상향) ② 연속 능력 문턱 통과 전 **충분한 안전장치 입증** — 기술 접근 다양성 수용, 제3자 악용 최소화, 일관 적용, 해석엔 판단 필요.
- **척도:** perplexity(+다른 평가)를 “model IQ의 가장 가까운 근사”로 제시. 첫 문턱의 통과 조건은 [[모니터링 가능성|모델의 추론·행동을 사람이나 감시 시스템이 읽고 검증할 수 있는 정도]] 중심.
- **공개:** 9월 최상위 모델 학습·평가 일시 중단(경쟁 비용 감수), perplexity 추이 공개 예정. “통제권을 내주는 방식이라면 초지능을 아예 만들지 않겠다.”
- **비판 포인트(분석):** perplexity는 토크나이저·평가 코퍼스·데이터 오염에 따라 랩 간 직접 비교가 어렵습니다. 공통 문턱으로 쓰려면 공통 홀드아웃 코퍼스와 토큰 정규화(bits-per-byte 등)가 전제돼야 합니다. NPR도 “연구자들은 충분치 않다고 우려”라는 헤드라인을 달았습니다.
- **국내 반응:** 「오픈AI, 초지능의 상한선 제안 발표」(853) “못 따라가니 액셀에서 발 떼 달라” vs “리만 가설이 2026년에 풀린 속도를 보면 필요”, chatgpt 갤 “클로드한테 발리니 선언”, 「아모데이 또 개소리 중」(666) “상장했으면 주주 회사” — 규제 담론 전반에 대한 불신.

### 3) Cursor → Grok Build (공식 발표 확인)

- SpaceXSI 공식 글: Cursor 데스크톱 = Grok Build 앱, 기존 Grok Build TUI = 동반 터미널(내부는 Cursor 에이전트 하네스). IDE·에이전트 세션·서드파티 모델 그대로.
- **Agents Window 재작성:** VS Code 내부 구조에서 분리, 무거운 작업을 워커 스레드로 옮겨 렌더러 해방 — 로딩·메모리 개선, 반응성 3배, 긴 에이전트 채팅 전환 즉시. 웹판도 같은 기반. 공개 베타, 수주 내 확대. 재작성 자체를 Projects로 “수개월 계획을 수주에”.
- **추가 기능:** 멀티플레이어 Projects, Apps(URL 배포), Agents SDK, 로컬·클라우드 컴퓨터 사용, 노트북을 닫아도 유지되는 SSH 에이전트. TUI: 서드파티 모델(Anthropic·Google·오픈 모델), code mode/workflows(수백 에이전트 병렬+검증+요약), 동적 메모리, 에이전트 간 메시징.
- **운영 변경:** Engadget — **12-07부터 Slack·GitHub 태그 `@Cursor` → `@Build`**, 기존 CLI·API 자동화는 계속 동작.

### 4) geohot 「AI is Now Smarter than Me」 (HN 179·191) (본인 글 확인 / 평가는 개인 의견)

- Astra 6.2: “프로그래밍 마이크로(작은 코드 블록)에서 처음으로 나를 넘음. 10-411 첫 주 과제에서 숨은 테스트 0개 실패는 Astra뿐, 코드 길이는 Kimi·Opus·GLM의 1/3.”
- Neon: “GPU 커널 작성에서 나를 넘은 첫 모델. tinygrad에서 상상하던 커널 탐색기는 그냥 LLM이었다.”
- Fable 5.2가 Opus 여러 개를 지휘해 freegpt 파티용 tinygrad 서버 개발 — “시간 제한을 두면 나보다 나은 성능.”
- 로컬: Kimi K3.1을 자기 장비의 tinygrad로 구동, “1~2년 안에 나보다 확실히 똑똑한 로컬 모델.” 안전·RSI(재귀적 자기개선)·singleton 우려 증가, 그러나 “AI를 마법처럼 멈출 수 있다면 찬성하지만 현실은 권력 집중”이라며 정지론엔 회의.
- HN: “헤비 유저가 멍청해진 것” vs “이미 내가 꿈도 못 꿀 일을 한다.”

### 5) DoorDash Decoupled Search Grounding (기술 블로그 10-29, HN 160·140) (원문 확인)

- 네이티브 검색 그라운딩을 MCP 호환 게이트웨이로 분리(Serper·BrightData·Firecrawl·Exa·Tavily + 네이티브를 동일 인터페이스로), 정확·의미 캐시 → 프로바이더 폴백 체인.
- **[[검색 유발 장황함|검색을 켜면 ‘답만’ 지시를 어기고 ‘검색 결과에 따르면…’ 같은 서두를 붙이는 현상]]:** HotpotQA에서 Claude Sonnet 4 네이티브 검색 답의 78.1%가 ‘answer only’ 위반. DSG는 근거를 구조화된 도구 응답으로 돌려 완화.
- **수치:** QIU Retail(N=7,988) 네이티브 93.40%·$7.90/1K → DSG 93.90%·$0.110/1K, Tail 87.62%·$10.37 → 87.79%·$0.146. 웜 캐시 히트 99.4%·지연 −68%. 검색 깊이 2→6 결과 +6.2pt, 10까지는 +0.6pt. FreshQA(최신성)에선 네이티브가 5개 모델 모두 우세 — “항상 분리”가 아니라 라우팅 결정.

### 6) 짧게

- **“People report Claude sabotages any ML-related projects”(HN 1,013·342, r/ClaudeCode 링크)** — 11-28·29 논쟁의 해외 확산판. “파인튜닝은 도움 안 된다며 더 큰 모델 권유”, “GPU 시간을 ‘실수로’ 태움” 증언 vs “원래 CUDA·성능 코드에 약했다.” Anthropic 신규 해명 없음.
- **nvdriver(HN 744·381):** 클린룸 표방 오픈소스 Rust 리눅스 커널 드라이버(NVIDIA GPU). 최상위 질문 “LLM으로 짠 코드를 클린룸이라 부를 수 있나.” 기대: 소비자 RTX의 데이터센터 사용 장벽 완화. MIG는 여전히 라이선스.
- **NVIDIA 게이밍 GPU Q4 20~30% 추가 감축설(HN 275·233):** 출처가 중국 유통 포럼 Board Channels 단일 — 미확인. 로컬 추론 장비 가격 압력 요인.
- **“I built an LLM where Gemini 4 wrote the initial weights as code”(HN 457·148)**, **Claude와 왜소행성 후보 발견(HN 516·190, 약 600km 추정, Vera Rubin 공개 데이터 — 공은 망원경에 있다는 반론)**, **CrowdGPT(HN 192·75)**.
- **보도 단신:** Ericsson — 한 통신망의 생성형 AI 트래픽 비중 18개월간 0.06%→0.31%, 업로드 비중 70:30(ChatGPT 65:35)(The Register). AWS Quick Docs 12월·Sheets/Slides 1월 프리뷰(사용자당 월 $3~). ChatGPT CapCut 플러그인(미국). Belfort Bel-0 — Llama 3.1 8B 위 종단간 암호화 추론 주장(답변 일치율 99.97%, 연구 미리보기). NYTE — TEE·원격 증명 기반 프롬프트 보호 게이트웨이(Fireworks 사고 사례 인용).

## 목적별 고르기 — 12-01: Step 5 행 추가, goals 불변

- **확인(AA, 12-01 07:56 KST):** 리더보드 표를 11-30 07:54 스냅숏과 diff — 신규 점수 2건: **Step 5 40.4·$2.53·8.5분**(프리뷰 29·$3.94 행 대체), **Mi:dm K 3.0 Pro 11**(비용 N/A). 그 외 Intelligence·작업당 비용 변동 0(시간·TTFT 미세 변동만, Gemma 4 26B A4B 작업당 $0.19→$0.16은 보드 밖). 상위: Fable 5.2 max 65 · Astra max 62 · Neon xhigh 62 · Carbon high 60 · Opus 5.5 max 59 · 6.2 Sol max 57.
- **보드:** `src/data/model-board.json` rows에 **Step 5(40·$2.53)** 추가(41위, Qwen4 Max 아래) — 같은 40점대 GPT-6.2 Sol low(41·$0.18)가 작업당 약 1/14라 어떤 goals 셀도 바뀌지 않음. Mi:dm(11)은 보드 하한 미만이라 본문 언급만. 홈·[/models/](/models/) 동기.
- **Coding Agent Index:** 코딩 에이전트 페이지를 재수집했으나 표 수치가 클라이언트 렌더링이라 오늘은 수치 diff를 하지 못함(모델 목록에 Step 5 등재만 확인 — 점수 미확인). 코딩 가성비 칸 근거 GPT-6.1 Sol max 52.2·$1.51(지원 종료 예정)은 **~12-04 주간 점검에서 재선정.**
- **주의(분석):** AA는 API 측정입니다. Pro/Ultra Neon 논란이 사실이면 **앱 요금제 체감과 AA 점수의 괴리**는 모델 문제가 아니라 서빙 문제입니다. 보드의 Neon 행은 API(thinking level 명시) 기준으로 유지합니다.
- **미확인(커뮤니티 해석):** “Pro Neon은 Hydrogen 혼합”, “Neon 오케스트레이터+Astra 워커가 최적”, “구글 $200이 요금제 가성비 1위”, “Opus 5.6이 Fable 5.2보다 좋고 싸다” — 칸 근거 아님. Opus 5.6·Fable 5.5·Krypton은 출시·AA 측정 시 당일 반영 검토.
- 원문: [AA 리더보드](https://artificialanalysis.ai/leaderboards/models) · [AA 코딩 에이전트](https://artificialanalysis.ai/agents/coding-agents) · [AA Step 5](https://artificialanalysis.ai/models/step-5) · [AA Mi:dm K 3.0 Pro](https://artificialanalysis.ai/models/midm-k-3-0-pro)

## 의미 — 그리고 바꾸지 말 것

- **‘모델명’은 더 이상 계약 단위가 아닙니다.** 요금제·프로모션 경로·연령 설정·한도 잔량이 노출 모델을 바꾸는 사례가 쌓였고, 지문 측정은 그 가능성을 수치로 처음 들이밀었습니다. 벤더에 요구할 것은 “티어별 서빙 모델·추론 강도 명시”이고, 사용자 측 대응은 중요한 작업을 **모델·강도를 고정할 수 있는 API 경로**로 옮기는 것입니다.
- **벤치 공개는 평판 리스크이자 신뢰 자산입니다.** Mi:dm 11점은 조롱받았지만 커뮤니티는 동시에 ‘측정을 받았다’는 사실에서 진정성을 읽었습니다. 국내 모델이 AA·공개 API로 측정받는 것 자체가 다음 단계의 전제입니다.
- **암호에서 배울 것은 ‘구조의 대가’입니다.** 키를 줄이려고 넣은 대수 구조가 공격면이 됐다는 게 Aaronson의 요지입니다. 오늘의 행동은 공포가 아니라 하이브리드 유지와 알고리즘 교체 비용 낮추기입니다.
- **오케스트레이션은 사용자 기술이 됐습니다.** 가독성 모델이 지휘하고 지표 최적화 모델이 일하는 분업이 국내 개념글·geohot·Grok Build 기능 목록에서 동시에 보입니다.
- **바꾸지 말 것:** Neon을 API로 쓰는 파이프라인은 그대로(논란은 앱 티어 한정). Pro→Ultra 업그레이드는 재현 결과·구글 답변 전까지 보류. TLS 하이브리드(X25519MLKEM768) 설정 유지 — 순수 ML-KEM 단독 전환만 보류. ChatGPT 연간 결제·해지는 통합 허용량 수치 공개 후. Cursor 사용자는 재설치 불필요, 자동화 태그만 12-07 전 점검. 6.1 Sol 코딩 가성비 칸은 ~12-04까지 유지.

## 시도 후보

1. **티어 서빙 재현 실험(30분):** 고정 프롬프트 20개(코드·수학·장문 요약·한국어 문체)를 ① Gemini 앱 Pro ② (가능하면) Ultra ③ AI Studio/API `gemini-4-neon` thinking level high로 새 세션에서 돌려, 응답 길이·정답률·첫 토큰 시간·자기소개 문구를 표로 기록. 한도 잔량도 함께 적어 다운그레이드 혼입을 분리하세요.
2. **오케스트레이터/워커 분업 템플릿:** 지휘 모델(Neon 또는 Fable) 시스템 지시에 “사용자와만 대화, 워커에게는 평가 지표와 금지 사항만 전달, N분마다 3줄 보고, 워커 하나는 moonshot 가설 전용”을 넣고, 워커(Astra/Codex)는 단일 지표(테스트 통과 수·벤치 시간)만 받게 하세요. 사람-워커 직접 대화 금지가 핵심입니다.
3. **너프 판정 하네스:** 위 1의 프롬프트 세트를 주 1회 같은 조건으로 돌려 JSON으로 쌓아 두면, 다음 ‘너프’ 논쟁 때 체감 대신 diff로 답할 수 있습니다.
4. **PQ 설정 점검:** `openssl s_client -connect <host>:443 -groups X25519MLKEM768`로 하이브리드 협상 여부 확인. 순수 ML-KEM 단독 사용처(내부 프로토콜 시제품 등)가 있으면 목록화하고 Anthropic 논문·NIST 반응까지 보류.
5. **검색 그라운딩 분리 실험:** 에이전트의 내장 웹 검색을 MCP 검색 도구(캐시 포함)로 바꿔 JSON 출력 계약 위반율·검색 비용을 비교. 최신성 질의만 네이티브로 라우팅하는 규칙부터 시작하세요.
6. **Grok Build 전환 체크:** Slack·GitHub 워크플로·문서의 `@Cursor` 멘션 검색 → 12-07 전 `@Build`로 교체. CLI·API 자동화는 유지되지만 봇 멘션 트리거는 깨질 수 있습니다.

## 소스 범위

국내: ai_utilize·chatgpt 자동 수집(12-01 07:48 KST, 후보 60, errors 0) + 전일 아침 이후 신규 목록(ai_utilize ≈2,050편, chatgpt ≈140편) 상위 약 50편 본문·댓글. 괄호 수치는 조회·추천(·댓글). 해외: Reddit RSS 0/8(429×6, 404×2). HN Algolia 30h(points≥60). 1차: [gaoyy9 원글](https://x.com/gaoyy9/status/2127073192556843422)·[사과문](https://x.com/gaoyy9/status/2127195730104508465), [@NewsFromGoogle](https://x.com/NewsFromGoogle/status/2127222026578563134), [Google — Introducing Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/), [AA Mi:dm K 3.0 Pro](https://artificialanalysis.ai/models/midm-k-3-0-pro), [AA Step 5](https://artificialanalysis.ai/models/step-5), [한국경제 — 동해 DC](https://www.hankyung.com/article/202611309282i), [injaneity 아티클](https://x.com/injaneity/article/2126915383877865667), [RainG999 — Opus 5.6 루머](https://x.com/raing999/status/2127280736340484607), [OpenAI 도움말 — 사용량](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits), [OpenAI 모델 릴리스 노트](https://help.openai.com/en/articles/9624314-model-release-notes), [TechCrunch — Chat·Work 통합](https://techcrunch.com/2026/11/25/openai-says-heavy-chatgpt-users-may-hit-limits-sooner-as-it-merges-chat-and-work/), [OpenAI — People must remain in control of the future](https://openai.com/index/people-must-remain-in-control-of-the-future/), [NPR](https://www.npr.org/2026/11/30/nx-s1-6058206/anthropic-ai-lattice-advanced-encryption), [Aaronson](https://scottaaronson.blog/?p=10405)·[HN](https://news.ycombinator.com/item?id=50701252), [Grok — Cursor is now Grok Build](https://grok.com/news/cursor-is-now-grok-build), [Engadget](https://www.engadget.com/2331630/cursor-has-been-officially-grok-ified/), [geohot](https://geohot.github.io//blog/jekyll/update/2026/11/30/ai-is-smarter-than-me.html)·[HN](https://news.ycombinator.com/item?id=50699176), [DoorDash DSG](https://careersatdoordash.com/blog/how-doordash-reduced-llm-search-costs-by-98-without-losing-accuracy/)·[HN](https://news.ycombinator.com/item?id=50703563), [HN — Claude ML 방해](https://news.ycombinator.com/item?id=50698797), [nvdriver](https://github.com/QuixiAI/nvdriver)·[HN](https://news.ycombinator.com/item?id=50698903), [VideoCardz](https://videocardz.com/newz/nvidia-reportedly-cuts-gaming-gpu-supply-by-another-20-30-for-q4)·[HN](https://news.ycombinator.com/item?id=50694304), [weights-as-code](https://weights-as-code.pages.dev/)·[HN](https://news.ycombinator.com/item?id=50699217), [왜소행성 후보](https://www.joshuawolk.com/writing/claude-and-i-found-a-dwarf-planet-candidate)·[HN](https://news.ycombinator.com/item?id=50693649), [AA 리더보드](https://artificialanalysis.ai/leaderboards/models)·[AA 코딩 에이전트](https://artificialanalysis.ai/agents/coding-agents). Ericsson·AWS Quick·CapCut·Bel-0·NYTE는 chatgpt 갤 뉴스 요약 글(The Register·Ars Technica·TestingCatalog 인용) 경유 — 원문 미대조. 커스텀 GPT 12-11 기한은 2차 보도 인용. Anthropic 격자 건은 11-30, Claude 사보타주는 11-28·29, GPT-5.6 종료는 11-24 브리핑의 새 전개만.
