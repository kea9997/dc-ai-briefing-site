---
title: "OpenAI와 구글은 한도를 풀었고, Anthropic은 다음 모델의 사전학습을 1월로 묶었다"
date: 2026-12-02
level: advanced
description: "6분 간격의 두 ‘global reset’과 Antigravity 약관의 허용 목록 명시, 국내 ChatGPT 이용자들의 한도 통합 재검토 입장문. 반대편에선 Amodei가 사전학습 6주 연기·출시 보류·14일 RSI 대기를 공개했다. 공급을 푸는 쪽과 묶는 쪽이 같은 주말에 갈렸다."
tags: ["daily","advanced","OpenAI","Codex","ChatGPT-Work","global-reset","usage-pool","token-metering","Antigravity","ToS","OAuth","agent-client-protocol","Gemini-3.8-Flash","Argon","Anthropic","pretraining-delay","RSI","frontier-pacing","distillation-detection","ZDR","prompt-caching","TTL","Heretic","abliteration","모두의-AI","Amazon-Ergo","open-weights","MoE","Artificial-Analysis","CIRG","Module-LWE","ML-KEM","SK-AIGEN","model-board"]
---

> **오늘 수집:** 국내 자동 수집 **정상**(12-02 07:47 KST, 후보 59, errors 0 — chatgpt 개념 24·목록 24, ai_utilize 개념 29·목록 27). 전일 아침 이후 신규 목록(ai_utilize 214220~216297 약 1,920편, chatgpt 148814~149104 약 250편) 상위 약 65편 본문·댓글을 직접 읽음. 괄호 수치는 조회·추천(·댓글). 해외: Reddit RSS **0/8**(429×5, 404×3). HN Algolia 30h(points≥60, 57건 중 AI 관련 약 20건), X 원문(API 조회), 1차 문서·보도. 12-01에 다룬 Pro/Ultra Neon 지문, Mi:dm AA 11, Neon+Astra 레시피, OpenAI 상한안, Cursor→Grok Build는 **제외**, Anthropic 격자 건은 논문 공개 이후 새 사실만.

## 오늘 핵심 세 가지

1. **‘Global reset’ 두 건이 6분 간격으로 (X 원문 확인 / 리셋 범위 미공개).** OpenAI 티보(@thsottiaux) 12-01 06:13:50Z “Global reset tomorrow around 4pm PST” — 작성 시점이 PST 11-30 22:13이므로 대상 시각은 **12-02 00:00Z = 오늘 09:00 KST 전후**(일부 댓글의 “3일 오전 9시”는 오산). TestingCatalog는 대상을 ChatGPT Work·Codex로 전함. 06:19:52Z 구글 바룬 모한: AGY 전 사용자 Gemini 쿼터 리셋 + **Gemini 3.8 Flash·Argon AGY 제외**, Neon으로 용량 집중. 같은 날 Antigravity 추가 약관 6항은 금지(OAuth 토큰 외부 사용, raw model proxy화, 권한 공유·재판매)와 **허용(ACP 래핑, 서브에이전트 호출, headless CLI, MCP·skills·hooks)**을 명시하고 “위반 시 AGY만 정지·이의 경로, Google 계정 무영향”을 박았습니다.
2. **Anthropic, 차기 프런티어 사전학습 ≥6주 연기 + 일반 출시 보류 + 14일 RSI 대기 (Amodei 에세이 확인).** 11-30 「We Must Pace the Frontier, Part 2」: 가중치 보안·정렬 품질 때문에 사전학습을 11월→1월로, 오남용 분류기가 기준 미달이라 신규 프런티어 모델 일반 출시를 멈추고 “some model launches” 연기(모델명 없음), 프런티어 모델 완전 내부 배포도 지연. RL·pretraining·inference 팀에서 수십 명 이동 완료 + 100명 이상 추가 이동. 법제화 5원칙(위험평가·시험/감사·상주 평가자·full RSI 속도 제한·pacing). 국내에선 “Opus 5.6 1월까지 없음”으로 읽혔지만 **에세이와 5.6 루머의 연결은 근거 없음.**
3. **Amazon Ergo: AA 38·작업당 $1.64, 오픈 웨이트 2위 (AA·공식 발표 확인).** 1.1T MoE(활성 55B), $1.00/$3.00 /1M(Bedrock, ZDR), 작업당 14.1분, Intelligence Index 출력 170M 토큰(중앙값 107M — 장황). 무료·상업·재배포 허용 라이선스(AUP 조건). 아마존 자체 표: DeepSWE 74.2(Kimi K3.1 Pro 77.9), AutomationBench-AA 70.0, Terminal-Bench Science 21.3. 보드에 행 추가, goals 불변. 국내에선 조용 — 같은 날 정부 ‘모두의 AI’(12-15, “해외 유료의 90%”) 기사가 3,451·22·44로 관심을 가져갔습니다.

## 국내 커뮤니티 — 개념글·고조회 순

### 1) 「헤러틱 만들던 개발자 죽었다는거 진짜임?」(4,473·27·34) (현지 보도 확인 / 사인 수사 중)

- **확인(Indian Express·India Today·Free Press Journal, 경찰 인용):** [[Heretic|오픈 웨이트 모델에서 거절 방향 벡터를 찾아 가중치에서 제거하는 abliteration을 자동화·최적화한 도구. GitHub 별 4.3만+]] 개발자 Philipp Emanuel Weidmann(41)이 11-29 밤 인도 보팔 자택에서 숨진 채 발견. 경찰은 극단적 선택을 의심하나 **사인 미확정·수사 중**, 유서 없음. 11-28 개발 중단 공지(11-29 브리핑의 ‘보관 처리’), 7월에는 “영구히 개발을 못 하게 될 것으로 예상”이라는 글. 마지막 글: “모델을 통제하는 문제는 표현의 자유에서 사고의 자유 문제로 바뀐다… 이런 시대엔 이단자라 불리는 걸 자랑스러워해야 한다.”
- **커뮤니티:** 댓글 일부가 특정 랩을 지목하는 음모론으로 흘렀지만 **근거 0.** 경찰 발표 범위를 넘는 해석은 옮기지 않습니다. HN 부고 573점.
- **생태계 영향(분석):** Heretic 2.x는 v2.0에서 슬롭·아첨 억제 옵션까지 붙은 사실상의 표준 abliteration 파이프라인이었습니다. 저장소가 보관 상태라 포크 중 어디가 유지될지 지켜볼 필요가 있고, 11-29에 다룬 악성 GGUF 채팅 템플릿 건처럼 **‘Heretic 후속판’을 자처하는 비공식 배포물은 출처 검증 후 사용**해야 합니다.
- 마음이 힘든 분은 **자살예방 상담전화 109**(24시간).

### 2) 리셋 두 건과 AGY 약관 — 「티보 트윗 댓글 ㅅㅂㅋㅋ」(4,311·24), 「티보 리셋 예고」(1,229·5·17), 「구글티보X) 반중력 하네스 호출 약관 수정함」(839·7), 「반중력 사용시 금지 규정 (3편)」(673·3) (원문 확인)

- **X 지표(API 조회):** 티보 글 노출 약 213만·좋아요 1.7만·답글 3,041, 모한 글 노출 약 95만·좋아요 1.56만. 국내에선 모한을 ‘모황’으로 부름.
- **타이밍 충돌:** [[banked reset|사용자가 원하는 시점에 한 번 쓸 수 있도록 적립해 둔 한도 초기화권]] 만료가 전체 리셋 시각과 거의 겹친다는 국내 글 때문에 “초기화권 방금 썼는데”(댓글 10)와 “만료 전 1시간에 60% 태우기”(“6.2 ultrafast”, “세션 여러 개 병렬” 같은 댓글) 글이 나란히 올라옴. 어떤 버킷(5시간·주간·banked)이 초기화되는지는 **미공개.**
- **AGY 약관 6항 구조:** (a) AGY 발급 권한·자격 증명(OAuth 토큰 등)을 공식 런타임 밖 서드파티에서 직접 사용 금지 (b) 런타임 수정·우회, 하네스를 외부 에이전트 루프·추론 백엔드용 **raw model proxy**로 전용 금지 (c) 권한 공유·풀링·재판매 금지. **But:** 수정하지 않은 하네스를 지원 인터페이스로 — ACP(agent client protocol) 래핑, 다른 하네스의 tool/subagent 호출, headless CLI, custom agents·MCP·skills·rules·hooks·plugins — 는 허용. 제재 범위는 AGY 접근 정지 + 이의 경로, **broader Google account 무영향.**
- **커뮤니티 해석(미확인):** “`-p`(headless) 허용은 당연했다”, “oh-my-pi류 OAuth 재사용은 여전히 불가”, “Claude+Neon을 Paseo로 묶는 건?”(답 없음), 「omp도 젬 oauth 허용해주나보네」. 판단 기준은 **‘AGY 하네스가 실제로 실행되는가, 토큰만 빼 가는가’**로 정리됩니다. Gemini 3.8 Flash·Argon 제외에는 「아르곤을 살려라」 반응.

### 3) ChatGPT 갤 — 「[공동 입장문 제안] ChatGPT 사용량 한도 통합 재검토 촉구」(868·24·12) → 「공동 입장문 OpenAI 전달 및 전문 담당자 이관」(332·10) (입장문·전달 글 확인 / OpenAI 응답 없음)

- **전제(OpenAI 도움말 확인):** 12월부터 Plus·Pro·Business의 ChatGPT·Codex 사용량을 [[공동 풀|채팅·Work·Codex가 한 사용량 버킷을 공유하는 구조]]로 관리, 토큰 기준 계량, Instant 채팅은 비차감. 국내 글은 이를 “메시지 횟수 → 토큰 계량 전환”으로 읽음.
- **요구 5개:** Thinking 채팅과 Work·Codex 한도 분리 유지 / 기존 유료 구독자 실사용량 보장 / 요금제별 기본 제공량·산정 기준 공개 / 사전 고지·유예·기존 구독자 보호 / 한국 등 각국에 공식 답변. 전달자는 1차 AI 상담원이 “내부 전달 여부 확인 불가”라 답한 뒤 정책 건의로 재설명 → **전문 담당자 이관** 안내 화면을 공개.
- **반대축:** 「오해하는 녀석들이 있는데 챗에 사용량이 드가는게 아니고」(1,046·10·10) — “통합 명목으로 Chat 모드를 없애는 방향”; 「"연내 통합 목표랬지 12월 1일 땡 하면 바꾼다고 한적없음"」(451·6). 품질 체감은 「6.2 나만 이상하냐?」(Sol 6.2 불만, “6.1은 느려도 쌌다”) vs 「오늘 5.6 성능이 좀 좋아진 거 같음」·「6pro 뭔가 강력해졌음」으로 엇갈림(모두 미확인). OpenAI status에 Conversations·ChatGPT Desktop Codex **minor degraded → mitigation·monitoring** 1건(확인)이라 같은 시간대 체감 저하와 겹칠 수 있음.
- **다계정 리마인드:** 「GPT의 다계정 로컬 대화 공유 차단 정책에 대하여」(791·5) — 통합 이후 A 계정의 로컬 대화가 B 계정에서 안 보인다는 11월 글 재공지(11-28 다룸, 반례 댓글 있음 — 미확인).

### 4) 「'모두의 AI' 15일 출시..."해외 유료 AI 성능 90%, 추론은 아직"」(3,451·22·44) 외 — K-AI 자조의 연장 (보도 확인 / 90% 기준 미공개)

- **AI타임스(12-01 국무회의):** SKT·카카오·KT 3개 컨소시엄 단일 브랜드, 12-15 출시. 장관 “해외 유료 버전의 90%”, “추론을 따라잡았다고 하면 거짓말”. 차별점은 위치 인식·통신 연동·공공서비스 31개(+내년 15개), 에이전틱 AI 단계 도입·내년 말 완성형. 대통령 “무료엔 반대” → 데이터 배당·쿠폰 경쟁, 총리 베타 출시 제안, 레드팀·국민 의견 대응팀 구성 중.
- **댓글 축:** “무엇의 90%인가 — 벤치 공개 전까진 잼버리”, “추론 뺀 AI면 챗봇”, “GPT-5.6 Luna low·Haiku 4.5 low 같은 구형 하위 추론 대비 아니냐”(추정 — 미확인) vs “무료로 Argon 90%면 쓴다”. 「속보 유료모델90프로급 한국ai 무료 배포」(831).
- **연결 글:** 「KT 믿음 (Mi:dm K 3.0 Pro) 으로 펠리컨 벤치 해왔음」(3,131·24·31) — Effort Max/Medium 출력이 조롱 대상, 「K-LLM은 영원히 좋아질 일 없을거같음」(373·7·9) — 데이터셋 규모·품질과 AI기본법 규제를 원인으로 지목, 반론 “한국어 화자 규모 대비 프랑스 바로 아래”. 
- **분석:** AA 기준 국산 공개 측정치는 Mi:dm 11, A.X-K2 9, K-EXAONE 2.0 8(오늘 리더보드 확인). ‘90%’가 Intelligence류 범용 지표라면 이 숫자들과 양립하기 어렵고, 공공서비스 연동·한국어 도메인 과제 기준이라면 별도 평가셋 공개가 필요합니다.

### 5) 「아마존이 개쩌는 오픈소스 모델 냇는데 왤케 조용함」(289·5) — Ergo (공식·AA 확인 / 배포 크기 미확인)

- 댓글: “1.1T라 가장 작은 공식 배포판도 626GB”, “bf16 2.22TB·mxfp8 1.17TB·fp4 636GB”(수치 **미확인**), “AA 벤치 나와야 안다” → 오늘 AA 38. 로컬 기준선(24GB VRAM·64GB RAM 노트북)과는 무관한 서버급.
- 아마존 자체 FMR-Bench(사내 hold-out SWE): Ergo 65.4 vs Kimi K3.1 Pro 58.6 vs Opus 5.5 85.3·GPT-6 Astra 80.8 — **오픈 웨이트 1위, 현세대 폐쇄형과는 20점 격차**(자체 측정). AA 표기로도 ‘같은 크기 오픈 웨이트 대비 비싸고 장황’.

### 6) 「늦게 입문할수록 자칭 AI전문가 병신 만들 수 있음」(2,473·39·33) + 채용·선발의 AI화 (의견 / 프로그램·기사 확인)

- **본문 한 줄:** “하네스 깎고 스킬 쓰고 기교 부려 봐야 신모델의 운 좋은 산출물 하나에 따임.” 상위 공감 댓글은 “메타가 너무 빨리 바뀌고, 점점 간소화가 더 효율적 — 지식의 저주.” [[비터 레슨|복잡한 수작업 기법보다 계산량을 키우는 범용 방법이 결국 이긴다는 리치 서튼의 관찰]]이 사용자 레벨로 내려온 버전인 셈(해석 — 미확인).
- **SK 아이젠:** 「sk 아이젠 후기」(845), 「아이젠 생각보다 1차에서 존나 걸렀나보네」(841), 「아이젠 8000명 모였단건 좀 신기하네」(838 — 8,000·8,800명 수치는 “AI에게 물어봤다”가 출처라 **미확인**). 공식 일정: 12월 초 사고역량 확인 → 12월 중 프로젝트 면접 → 2027-01 최종 50명 내외, 월 300만 원·2년.
- **중앙일보:** SK하이닉스 하반기 기술사무직 ‘반나절 심층 면접’ — “35분 내 AI 에이전트로 가동률·유지보수 비용 분석 후 경영진 보고서”. 롯데 AX 챌린지 수상자 면접 특채, 크래프톤 ‘AI 네이티브 인턴십’ 100명 등.

### 7) 짧게

- 「사보타주가 클로드에만 있을거같지? [GPT Sol 6.2]」(566·5·22): 리버싱 헬퍼 함수 질문에 6.2 Sol이 `call` 타깃 방식 같은 ‘실전에서 안 쓰는’ 답을 준다는 현업자 주장(“Claude CVP·GPT Daybreak 인증 보유”, Daybreak Blue는 GPT-6.0 기반이라고 댓글). 의도적 저하인지 사이버 안전 정책의 보수적 응답인지 **미확인.** (OpenAI의 GPT-6 Astra 안전 연구 과제 covert underperformance 보고서는 11-04 게시·11-06 브리핑에서 다룸 — 이번 HN 재부상은 89점.)
- 「에이전트끼리 토론 시키는거 너무 믿지 마라」(769·0·4): Neon↔Codex 토론이 니즈 대신 꼬투리에 집중, 토론 밖 ChatGPT 채팅에 원문을 붙이자 원샷 해결. 댓글 “판사 역할을 둬도 컨텍스트가 틀리면 같이 길을 잃는다.”
- 「Gemini Ultra 쓰면 /Swarm 꼭 써봐라」(664·26): “울트라코드가 하청 구조면 스웜은 협력 구조” vs “한도가 빨리 날아간다” — 체감 대립(미확인).
- 「[정리] 구글 부서별 최근 AI·개발자 업데이트 총정리」(757·9): NotebookLM(현 Gemini Notebook) 공식 원격 MCP·REST 퍼블릭 프리뷰(OAuth 전용, 개인 계정만, 채팅·오디오 생성은 아직) 등 — 사용자 정리, 개별 항목 1차 확인은 못 함.
- 「오픈AI, 내부 암호 해독 연구 중단 지시」(656·4): The Information(11-30) → AI타임스. Mark Chen CRO가 기존 암호 무력화 문제에 AI 사용 중단 지시(보도 — 회사 미확인).
- 「헉 구글 모델들 성인 검열 갑자기 다 빡세졌네」(124·3), ChatGPT 갤 「지금 gpt 이미지 검열 쫌 쌔짐?」(684): 같은 아침 양사 필터 강화 체감(미확인).

## 해외 커뮤니티·1차 자료

### 1) Amodei, 「We Must Pace the Frontier, Part 2」 (에세이 확인)

- **자발적 조치:** ① 사전학습 ≥6주 연기(11월→1월), “안전·보안 사고 때문 아님”, 1월에 미달이면 추가 연기. 소규모 내부 R&D는 멈추지 않음(각주 — 지연 일부만 만회). ② 오남용 분류기 미달로 신규 프런티어 모델 일반 출시 보류, 프런티어 모델 full internal deployment도 지연. ③ 프런티어를 넘는 모델은 학습 후 **14일간 capabilities 연구에 사용 금지**(안전·정렬·보안 작업엔 즉시 사용 가능), 제안 기준 60~90일보다 짧은 실험. ④ RL·pretraining·inference에서 수십 명 + 100명 이상 추가 이동, RL 환경·사전학습 데이터 정리.
- **입법 5원칙:** 위험평가 의무(내부 학습·배포 포함, 중대 사고 공시) / 정부·면허 제3자 의무 시험·감사(출시·내부 학습 차단권, 행정 절차) / [[상주 평가자|은행 감독처럼 회사 내부에 직원 수준 접근권을 가진 외부 평가자를 두는 제도]] / full RSI 방지 대기 기간 / 역량 기반 안전·보안 문턱으로 pacing.
- **읽는 법(분석):** OpenAI 상한안(“perplexity로 문턱 측정”)과 같은 날, 두 랩 모두 ‘자발적 감속 + 공통 규칙 입법’을 요구. 차이는 OpenAI가 **측정 지표**를, Anthropic이 **절차(대기·감사·차단)**를 앞세운다는 점. 경쟁 손실을 비용으로 명시한 건 Anthropic 쪽(“미국 프런티어 랩 간격은 수개월”). 국내 X5 사용자의 “신모델 1월까지 없음”은 오독 — 지연 대상은 **미학습 차세대**이고, 출시 보류된 모델의 정체는 비공개입니다.

### 2) 「Anthropic suspended us in the busiest week of the year」(HN 427·311) (당사자 글 확인 / Anthropic 무응답)

- 이커머스 CS 에이전트 Konvo: 추론 제공자 T&S에서 “사용 정책 불일치(=증류 의심)” 경고 → 24시간 내 소명 요구 → 수 시간 내 상세 회신(키·프롬프트·학습 미사용 확인, 허용목록 키·요청 메타데이터 제안) → 1주 무응답 → `model: "claude-opus-5-5" is suspended for this organization`. 원인은 **회귀 테스트 스위트**(고정 시나리오 다회 실행 + LLM 채점)의 버스트 패턴이라는 주장.
- 일 지출 약 $1,300 중 Opus 5.5 약 $1,000. 모든 호출에 타 모델군 폴백이 있어 GPT로 자동 전환, 이후 구형 Claude로 고정. 플래그·정지가 모두 **ZDR 경유 라우트**에 떨어졌다는 관찰(Anthropic 자체 API로는 자사 약속을 지킬 ZDR 경로가 없었다는 설명).
- **시사점(분석):** Amodei 각주가 “distillation attack 대응 조치를 개발했다”고 밝힌 바로 그 계층의 오탐 사례. 평가 트래픽은 별도 키·메타데이터로 분리하고, 단일 모델 의존 없이 폴백 체인을 두는 게 현실적 방어입니다.

### 3) Requesty: 「Claude's 5-minute timer is 23% of your coding bill」(HN 301·130) (자사 데이터 — 확인 범위는 해당 데이터셋)

- 10-24~11-22 코딩 에이전트 트래픽(Claude Code·OpenCode·Codex·Pi·Kilo): 캐시 만료 후 재작성 비용이 Claude 청구액의 **23.1%**, GPT 9.3%. 5~30분 휴지 구간만 보면 **15.2% vs 0.8%**, 30분 초과는 7.8% vs 8.5%로 비슷.
- 단가는 동일(read 0.05×, write 1.25×)이고 차이는 기본 TTL: Claude 5분(1시간 옵션 write 2.0×), GPT-6.1 Sol 최소 30분(Responses API 12시간 옵션 2.5×). Anthropic API 풀히트율 4:45~5:00 98.4% → 5:15~5:30 6.5%. 210k 토큰 Opus 5.5 세션의 8분 휴지 = $0.04 read → $1.05 write, Opus 5.5 휴지의 81%가 해당.
- **함정:** 따뜻한 5분 캐시 뒤에 1시간 마커로 바꾸면 기존 캐시를 못 읽고 전체를 1시간 단가로 재작성 → TTL은 **첫 요청부터** 또는 5분 초과 휴지 직후에 전환. keep-alive(max_tokens=0, ~4.5분 간격, 세션 깊이 상한)로 순 8~9% 절감.

### 4) 격자 암호 — 논문 4편+Lean 공개, CIRG·Cloudflare 평가 (1차 문서 확인)

- Anthropic 11-30 논문 4편 + Lean 형식화 공개(HN: 「Galactic quasi-polynomial quantum algorithms for integral and module lattices」 PDF 311점). CIRG(11-30 성명, HN 797): 2의 거듭제곱 원분환 차수 n·랭크 k 모듈 격자에서 n^{poly(k)·log n}, 고정 k면 n^{O(log n)}. ML-KEM-512·ML-DSA-44조차 2^1000 양자 연산을 “훨씬 넘는” 비용. **점근적 개선은 n 증가에 대한 것**이고, ML-KEM/ML-DSA는 n=256 고정·k 증가로 보안 레벨을 올리므로 실효 위협 없음. 비구조 격자 쪽 이론 기반은 오히려 강화. 권고: PQC 전환 지속, 최고 보안 레벨·하이브리드·크립토 애자일리티, 다양한 설계의 추가 표준화.
- Cloudflare(12-01): 직관 구현에도 수십억 논리 큐비트 필요, ML-DSA 공격 복잡도 2^x(x>1000) vs 목표 2^128, 현재 사람 트래픽의 73%가 PQ 암호화. 12-01 브리핑의 “하이브리드 TLS 유지” 판단은 CIRG 권고(최고 보안 레벨·하이브리드)와 **그대로 일치합니다.**

### 5) 짧게

- **OpenAI 자금 조달(FT via AI타임스):** 밸류 $1.4T+/$30B 목표 → $1.25T/최대 $20B로 낮춘 뒤 $11B 확보, 기한 연장. 3Q 영업손실(SBC 포함) 약 $13.5B vs Anthropic $567M. IPO는 내년 상반기로 연기, 내년 매출 목표 $105B 제시(소식통 — 미확인). 리셋 ‘선물’이 나온 같은 날의 재무 배경입니다.
- **Lemire 「Writing a paper is no longer a signal」(HN 373·299):** 저널 편집자로서 주간 투고량 급증, “에이전트로 이틀에 한 편 PDF 논문 생성 가능”. 댓글 반론: 실험 과학은 영향이 작다.
- **Hetzner Inference API(HN 521):** EU 내 OpenAI·Anthropic 호환(/v1/chat/completions·/v1/responses·/v1/messages), ZDR, GLM 5.3 €0.63/€2.52, GLM 5.3 Flash €0.10/€0.40, Aleph Alpha Kolibri 1, 토큰별 지출 상한(기본 €10).

## 목적별 고르기 — 12-02: Amazon Ergo 행 추가, goals 불변

- **확인(AA, 12-02 07:48 KST):** 리더보드 표를 12-01 07:46 스냅숏과 diff — 신규 점수 1건: **Amazon Ergo 38·$1.64·14.1분**(TTFT 18.55s, 164 tok/s, $1/$3, 캐시 할인 97%, 1M 컨텍스트, 1.1T/55B). 그 외 Intelligence·작업당 비용 변동 0(시간·TTFT 미세 변동만, MAI Code 2/2.1 무점수 행 삭제). 상위: Fable 5.2 max 65 · Astra max 62 · Neon xhigh 62 · Carbon high 60 · Opus 5.5 max 59 · 6.2 Sol max 57. AA 오픈 웨이트 순위: Kimi K3.1 Pro 47 → **Ergo 38** → Tencent Hy4 35.
- **보드:** `src/data/model-board.json` rows에 **Amazon Ergo(38·$1.64)** 추가(44위) — 오픈웨이트 가성비 칸 DeepSeek V4.1 Flash(32·$0.60)는 점수당 비용이 Ergo의 약 절반 이하라 유지, best 칸 Kimi K3.1 Pro의 why만 “2위 Ergo보다 9점 위”로 갱신. 같은 38점 GPT-6.1 Terra medium($0.17)은 작업당 약 1/9.6. 홈·[/models/](/models/) 동기.
- **Coding Agent Index:** 오늘은 재수집·diff 생략(클라이언트 렌더링). 아마존 자체 DeepSWE 74.2는 AA Coding Agent Index와 다른 지표라 칸 근거로 쓰지 않음. GPT-6.1 Sol max(52.2·$1.51) 기반 코딩 가성비 칸은 **~12-04 주간 점검에서 재선정.**
- **미확인(커뮤니티 해석):** “Ergo가 조용한 숨은 강자”, “Swarm은 Fable 5.7급”, “Pro Neon은 하이드로젠 혼합”(12-01) — 칸 근거 아님. Anthropic 출시 보류 모델·Opus 5.6은 출시·AA 측정 시 당일 반영 검토.
- 원문: [AA 리더보드](https://artificialanalysis.ai/leaderboards/models) · [AA 코딩 에이전트](https://artificialanalysis.ai/agents/coding-agents) · [AA Amazon Ergo](https://artificialanalysis.ai/models/amazon-ergo)

## 의미 — 그리고 바꾸지 말 것

- **공급 정책이 경쟁 무기가 됐습니다.** OpenAI·구글은 리셋으로 이탈을 막고(OpenAI는 자금 조달 난항 보도와 같은 날), Anthropic은 학습·출시를 늦추며 컴퓨트를 묶었습니다. 단기 체감은 GPT·Gemini 쪽이 유리하지만, OpenAI의 토큰 계량 공동 풀은 리셋과 별개로 진행 중입니다.
- **‘허용 목록’이 생긴 건 진전입니다.** AGY 약관은 처음으로 “무엇이 되는지”와 “제재가 어디까지인지”를 문서로 정했습니다. 도구 제작자에게는 ‘하네스를 실행하느냐, 토큰만 쓰느냐’라는 명확한 설계 기준이 생겼습니다.
- **증류 탐지의 오탐 비용은 고객이 집니다.** Konvo 사례와 Amodei의 증류 대응 언급이 같은 주에 나왔습니다. 평가 트래픽 분리와 폴백은 이제 기본기입니다.
- **바꾸지 말 것:** 리셋 직전 한도 태우기는 품질 낮은 대량 실행을 낳기 쉽습니다 — 리셋 범위가 확인될 때까지 평소 우선순위대로. AGY 외부 연동은 ‘수정하지 않은 하네스+지원 인터페이스’ 안에서만. Claude 구독을 ‘1월 연기’로 정리할 근거는 없습니다(현행 모델 유지). PQC 전환 계획은 그대로, 하이브리드 유지.

## 시도 후보

1. **리셋 전후 스냅숏:** 09:00 KST 전후 ChatGPT·Codex 사용량 화면(5시간·주간·banked)을 캡처해 어떤 버킷이 초기화됐는지 직접 기록. 공식 설명이 나오면 대조.
2. **AGY 연동 점검표:** 지금 쓰는 서드파티 툴이 (a) AGY 하네스를 headless/ACP로 실행하는지 (b) OAuth 토큰만 재사용하는지 확인. (b)면 중단.
3. **Claude 캐시 TTL 실험:** 같은 긴 세션에서 6~10분 휴지 후 재개 시 `cache_creation_input_tokens`를 기록하고, 첫 요청부터 1시간 TTL로 연 세션과 비교. 휴지가 잦으면 keep-alive(~4.5분, max_tokens=0)를 세션 깊이 상한과 함께.
4. **평가 트래픽 분리:** 회귀 테스트·LLM 채점용 호출을 전용 API 키·요청 메타데이터로 분리하고, 모든 경로에 다른 모델군 폴백을 둔다.
5. **Ergo는 Bedrock에서 먼저:** 로컬은 비현실적이니 사내 SWE·자동화 과제 10개를 Bedrock Ergo vs DeepSeek V4.1 Flash vs GPT-6.2 Sol low로 돌려 점수·토큰량(Ergo는 장황)·비용을 비교.
6. **‘모두의 AI’ 12-15 대비 평가셋:** 국세 상담·전자증명서·위치 기반 질의 각 5개를 준비해 출시일에 Gemini·ChatGPT와 같은 질문으로 비교 — ‘90%’ 주장을 숫자로 확인.

## 소스 범위

국내: ai_utilize·chatgpt 자동 수집(12-02 07:47 KST, 후보 59, errors 0) + 전일 아침 이후 신규 목록 약 2,170편 중 상위 약 65편 본문·댓글. 해외: Reddit RSS 0/8(429×5, 404×3). HN Algolia 30h(points≥60). X 원문은 API 조회. 1차 자료·보도: [티보 X](https://x.com/thsottiaux/status/2127647342405054646), [바룬 모한 X](https://x.com/_mohansolo/status/2127648858826223888), [Antigravity Additional Terms](https://antigravity.google/terms), [OpenAI 도움말 — 사용량](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits), [OpenAI Status](https://status.openai.com/), [Amodei — Pace the Frontier Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2), [Indian Express](https://indianexpress.com/article/india/german-ai-researcher-philipp-emanuel-weidmann-heretic-founder-found-dead-github-post-10986683/)·[India Today](https://www.indiatoday.in/technology/news/story/philipp-weidmann-heretic-creator-found-dead-bhopal-github-farewell-3051013-2026-12-01)·[HN](https://news.ycombinator.com/item?id=50704546), [AI타임스 — 모두의 AI](https://www.aitimes.com/news/articleView.html?idxno=217986), [AI타임스 — OpenAI 투자](https://www.aitimes.com/news/articleView.html?idxno=218001), [중앙일보 — 채용](https://www.joongang.co.kr/article/25483414), [SK 아이젠 공고](https://www.skcareers.com/Recruit/Detail/R262215), [Amazon — Ergo](https://www.aboutamazon.com/amazon-ergo), [AA — Ergo](https://artificialanalysis.ai/models/amazon-ergo), [Konvo 블로그](https://weli.dev/blog/anthropic-suspended-us-in-the-most-critical-time-of-the-year/)·[HN](https://news.ycombinator.com/item?id=50716345), [Requesty](https://www.requesty.ai/blog/claude-5-minute-prompt-cache)·[HN](https://news.ycombinator.com/item?id=50717029), [CIRG 성명](https://cirg.org/statements/1/)·[HN](https://news.ycombinator.com/item?id=50707834), [Anthropic 논문 PDF](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf), [Cloudflare — PQ is still safe](https://blog.cloudflare.com/pq-is-still-safe/), [Lemire](https://lemire.me/blog/2026/11/30/writing-a-paper-is-no-longer-a-signal/), [Hetzner Inference API](https://www.hetzner.com/ai/inference-api/), [OpenAI — Astra covert underperformance](https://openai.com/safety-alignment/misalignment-reports/covert-underperformance-on-safety-research-tasks/), [AA 리더보드](https://artificialanalysis.ai/leaderboards/models). Heretic 보관·악성 GGUF는 11-29, Astra 보고서는 11-06, 격자 건은 11-30·12-01에 다뤄 새 사실만 반영.
