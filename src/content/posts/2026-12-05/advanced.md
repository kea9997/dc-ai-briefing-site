---
title: "가중치는 하나 더 풀렸고, 문을 닫는 규칙도 하나 더 생겼다"
date: 2026-12-05
level: advanced
description: "Qwen4-35B-A3B가 Apache 2.0으로 풀린 날, 딥시크는 ‘프런티어급 위험이면 가중치 비공개’ 기준을 냈고 MiniMax M4는 AA 47점을 받고도 가중치는 아직이다. OpenAI는 매출을 북극성으로 바꿨고, 앤트로픽은 손실 곡선을 공개하며 ‘손실로는 브레이크를 못 건다’고 반박했다."
tags: ["daily","advanced","Qwen4-35B-A3B","open-weights","n-gram-embedding","KO-Gate","DeepSeek","risk-policy","MiniMax-M4","GLM-5.4","OpenAI","revenue","Brockman","Chat-Work","rate-limit-reset","GPT-6.2","over-refusal","Anthropic","Kaplan","pretraining-loss","AECI","pacing","context-compaction","Antigravity","AGENTS-md","TUI","Mixdog","Chrome","P-256","MTC","ECC","GCP-billing","DeepCVE","Copilot-Fusion","Rex","model-board","community"]
---

> **수집:** 국내 자동 수집 **정상**(서울 12-05 07:48, 후보 60, 오류 0 — ChatGPT 갤 개념 25·목록 24, AI 활용 갤 개념 28·목록 25) + 어제 아침 이후 새 글 목록(AI 활용 ~1,720, ChatGPT ~140)에서 조회·추천·댓글 상위 60여 편 본문·댓글 정독. 해외: 레딧 RSS **0/8**(429·404, 재시도 2회 동일) — 레딧 반응 없음. HN 30시간(점수 60+ 52건), 1차 문서·보도로 교차. 12-03·12-04에 다룬 NSA 권고·PQC 공동 성명·믹스독 논란·Claude Personal Finance·FLUX 3.1은 새 전개만.

## 오늘 핵심 세 가지

1. **오픈웨이트가 두 갈래로 갈린다 — ‘노트북급은 더 쉽게, 프런티어급은 심사 후’ (발표·벤치 확인 / 로컬 체감 미확인).** Qwen4-35B-A3B(35B 총·3B 활성 + n-gram 임베딩 20B, Apache 2.0, 네이티브 1M)가 풀렸고 AA는 xhigh 25점·작업당 $0.55(4B–40B 오픈 중앙값 11)로 매겼습니다. 같은 날 딥시크는 4개 위험 영역 중 하나라도 “세계 최첨단과 동등 이상”이면 가중치 공개를 제한할 수 있다는 정책을 냈고, MiniMax M4는 AA 47점(작업당 $1.74)을 받았지만 AA 표기상 여전히 proprietary입니다. 국내에선 Qwen4 실측·변형(KO-Gate: 외국어 혼입 102→3건/1만 자) 글이 AI 활용 갤 로컬 화제를 독식했습니다.
2. **OpenAI가 ‘사용자 수’에서 ‘매출’로 지표를 갈아탔고, 제품 변화가 그 방향으로 정렬된다 (보도·공식 문서 확인 / 국내 체감 미확인).** WSJ: 11월 말 연 환산 매출 ~$50B, 4분기 내부 목표 대비 ~20% 미달, 9월 이후 정체(주원인 GPT-6.2 출시 반응). 브록먼 메모(블룸버그): “time-discounted revenue가 북극성, 프로젝트는 6개월 지평”. 같은 주에 Chat/Work 화면 통합이 Plus로 확대(국내 목격), 공동 한도, Plus·Pro 대상 **유료 즉시 주간 리셋**(다음 주 몫 선당겨 쓰기)이 문서화됐습니다. ChatGPT 갤은 「갓 4o 그립다」(1,256·13·258)를 정점으로 해지·UI·과교정 불만이 상위권을 채웠습니다.
3. **앤트로픽이 사전학습 손실 곡선을 공개하며 “손실 기반 페이싱은 RL을 못 본다”고 반박했다 (공식 글 확인).** 캐플런: GPT-4o/o1 손실 ~0.904, o3 0.902인데 AECI는 127→142.5→149, GPT-4.5는 손실 0.876으로 더 낮지만 AECI 137. 올해 Claude 대부분은 1e26 FLOPs 미만으로 학습. 손실만 막으면 “RL로 세게 깎은 작은 모델 떼”로 우회 유인이 생긴다는 논지입니다. 국내 「속보) 앤트로픽 내부모델 추세 공개」로 공유.

## 국내 커뮤니티 — 개념글·고조회 순

### 1) ChatGPT 갤 — Chat/Work 통합 확대, 추론 선택 메뉴 실종, 4o 회귀 정서 (공식 문서 일부 확인 / 나머지 경험담 — 미확인)

- **상위 글 지형.** 「갓 4o 그립다」(1,256·13·258 — 댓글 대부분 말싸움), 「지금 상황 정리하면」(987·11·4), 「이번 업뎃 보니까 확실히 하락세 접어든듯」(885·15), 「지피티 3년가까이 구독햇는데 해지함」(770·14), 「요즘 oai를 보고잇으면 미래가 어둡다」(761·13·7), 「6.2챗 … 선비같네」(698·6), 「챗+워크 통합했다고 왜 말투가 바뀌는거야?」(516·6), 「이번 지피티 ui 설계한…」(463·7), 「폰앱 … 바꿔놨네?」(394·5).
- **「지금 상황 정리하면」의 4단 구분.** ①Chat/Work 사용량 통합(메일로 확정) ②Instant만 미과금(확정) ③환경 통합(테스트 중) ④챗에 Instant만 남기고 나머지는 Work로 — A/B인지 라우팅 실패인지 불명. 글쓴이는 “챗 추론 모델도 들어올 예정이지만 민감해 미세조정 중, 부서 간 조정이 안 됐다는 말도 있다”고 덧붙였습니다. ①②는 TechCrunch·OpenAI 측 설명과 일치(공동 미터, Instant는 미포함·한도 소진 후에도 사용 가능, 12월 확대). ③④는 **미확인**.
- **UI 관측.** 모바일 앱 추론 강도 선택 메뉴 제거(“비용 절감”), 롤백 버튼 노출 비일관, 프로젝트 탭 클릭 시 첫 채팅으로 튕김, 세로 화면 하단 요소 증가. 「새로운UI 끄는게 없는사람도있나?」(315·댓글 9)에 따르면 설정에서 새 UI를 끄면 이전으로 돌아오는 계정이 있어 단계적 적용으로 보입니다. 오늘 새벽 「아 챗워크 통합당했네」로 **Plus 적용 목격**이 처음 올라왔습니다(공식 Plus 일정 미확인).
- **경제 논리 글.** 「요즘 oai를…」은 “일상 대화는 무료·Plus 모두 같은 경량 모델을 불러 Plus를 낼 이유가 사라졌고, 제재 기준 비공개·환불 복잡으로 B2C 신뢰가 깎였다”고 분석했습니다. 댓글은 “B2C 헤비유저 이탈은 기업 매출 대비 의미 없다” 대 “요금제 설계부터 잘못”으로 갈림(**의견**).
- **과교정·과거절.** 「지금의 아스트라랑 솔은 의도적으로 태업하는 것 같아」(463·9): 저작권 가능성 판단 시 구현 거부, ‘몬스터 전투’보다 ‘당근 뽑기’ 품질이 높고, 미성년 조연만 있어도 품질 저하, 공식 재배포 에셋을 “공식에서만 받아야 한다”고 고집. 「모델별 안전필터???」(219·1·3): 6.2 Sol xhigh 거절 → 6.2 Astra xhigh 수행. 댓글 해석은 “가이드라인은 같고 해석 능력 차이”(**미확인**). 6.1 대 6.2 Sol 선호는 여전히 반반.

**회사 측 사실관계 (보도·문서 확인).** WSJ(가디언 전재): 11월 말 연 환산 ~$50B, 두 달 전과 비슷, 4분기 내부 전망 대비 약 1/5 낮음. 광고 사업 연 환산 $30억. 보도 직후 코스피 −5.2%, 닛케이 −2.7%. 블룸버그가 본 브록먼 메모: “상장사가 되면 사업 지표 검증이 강해진다”, 주간 이용자 같은 “proxy metric”은 매출로 바꾸는 2단계가 필요하다, 6개월 지평, 단 신약 같은 장기 베팅과 최첨단 추론 모델 투자는 유지. OpenAI는 기업 매출 연 환산이 3분기에 두 배가 됐다고 반박성 설명을 냈습니다. **국내에 공유된 X 게시물(“CFO가 광고 $30억은 사이버먼데이 하루를 연 환산한 것이라 말했다”)은 집계 계정의 주장으로 원 발언 확인 전 — 미확인.** AI 활용 갤 「이제 코덱스 구독제 멸망할거같네」(730·14)는 “쌀먹(요금제 차익 사용) 정리 + 코딩·비즈니스 집중”이라는 해석과 “구글로 이주” 댓글.

**유료 즉시 리셋 (공식 문서 확인).** Plus·Pro 개인(웹·Codex 데스크톱), Free·Go·Business·Enterprise·Edu 제외. 구매 즉시 5시간·주간 한도 동시 복구, 별도 사용량이 아니라 **정상 주간 할당을 앞당김**, 리셋 후 Work/Codex 첫 요청부터 새 7일, 저장·예약 불가, 원칙상 환불 불가. 데스크톱 Usage 설정(일부 사용 후 노출) 또는 주간 소진 배너에서 구매. 지난주 다룬 ‘banked reset’과는 별개 메커니즘입니다.

### 2) AI 활용 갤 — Qwen4-35B-A3B 로컬 실측 러시 (공개·AA 확인 / 실측 미확인)

- **사양 (모델 카드 확인).** 35B 총·3B 활성(라우팅 8 + 공유 1 / 256 전문가) + **n-gram 임베딩 20B** + MTP 2B. 하이브리드 선형·희소 어텐션으로 KV 캐시를 크게 줄여 네이티브 1,048,576 토큰. `reasoning_effort` xhigh/high(기본)/low/off, `preserve_thinking` 기본 켬. 권장 샘플링: thinking temp 1.0·top_p 0.95·top_k 20, non-thinking temp 0.7·top_p 0.8·presence 1.5. 토크나이저는 tiktoken 의존 참조 구현(`trust_remote_code`) + 호환용 Jinja 템플릿(같은 텍스트라도 제어 토큰 ID가 다를 수 있다고 명시). llama.cpp·ollama·unsloth·mlx-vlm 지원.
- **AA (벤치 확인).** xhigh 25점, 작업당 $0.55, 평가 중 출력 175M 토큰(중앙값 95.9M — 매우 장황), $0.06/$0.36 /1M, 984k 컨텍스트. HF 모델 카드 인용 수치: GPQA Diamond 86.9, Deep SWE 61.8, Terminal-Bench 4.1 21.2.
- **국내 실측 (경험담 — 미확인).** M5 Max 128GB·MLX 6bit: prefill ~2,500·TG 110–120 tok/s, 64GB 맥은 6bit가 “캐시+스왑으로 딱 맞음”(「qwen4 35b a3b 미쳐부렀네」 699·1·13). 4090(VRAM 48GB)·RAM 128GB에서 135 tok/s로 펠리컨 SVG(「…펠리컨 벤치 돌려봄」 635·3·7). 「Qwen 3.8 플넥이랑 Qwen4 A3B 개인 벤치 비교」(623·1·7): 어려운 문제는 Flash-Next보다 약간 아래, 툴 호출은 위 — 단 IQ3 양자화 실행이라 댓글에서 Q8 재측정 요구(MoE라 Q8도 부담 적다는 지적).
- **KO-Gate 변형 (작성자 측정 — 미확인).** 「Qwen4 35B-A3B—KO-Gate」(626·1·7): Heretic식 거부 방향 제거 기법을 응용해 ‘외국어 끼어들기’ 방향을 억제, KoMT-Bench 30문항 장문 생성에서 출력 1만 자당 외국어 혼입 구간 102→3, 한국어 성능 변화는 작다고 주장. 원본·Q8 GGUF를 HF에 공개. 평가 세트가 작고 자기 측정이라 독립 재현 필요.
- **베테랑 조언.** 「로컬 llm 업계의 비밀」(607·10): “첫날 퍼먹는 게 제일 손해” — 몇 달 뒤 Jinja 템플릿 수정이 흔하다는 댓글. 위 토크나이저 이중 구현 공지와 맞물려, 초기 GGUF의 템플릿·제어 토큰 처리 차이가 체감 편차 원인일 수 있습니다(**추정**).
- **RTX 5090 Laptop(24GB VRAM·64GB RAM) 관점.** 35B+20B n-gram 임베딩이라 4bit에서도 전부 VRAM에 올리긴 빠듯할 수 있고, 임베딩·일부 전문가를 RAM으로 오프로딩하는 구성이 현실적입니다. 활성 3B라 오프로딩 페널티가 상대적으로 작을 것으로 보이나 **직접 측정 전 — 미확인**.

### 3) 딥시크 위험 관리 정책 — 공개 기준의 ‘프런티어 등가’ 트리거 (보도 확인)

AI타임스: 12-03 공식 사이트 게시. 위험 3단계, 평가 4영역(사이버 공격, 화학·생물, 인간에 대한 유해한 조작, 인간 통제력 상실). 기존 최고 오픈웨이트 미만 모델은 평가 후 공개 가능, 이를 따라잡거나 넘으면 추가 위험 분석 + 내부 위원회 승인, 어느 한 영역이라도 세계 최첨단과 동등 이상이면 충분한 안전성 확인 전 가중치 공개 제한. **서비스(웹·API)와 가중치 공개 기준 분리**, 공개 후보는 온라인 추가 필터를 뗀 상태로 시험. 맥락: Z.ai는 8월 GLM-5.3 가중치 공개를 사이버 악용 가능성으로 연기한 전례, 탐페레대·XJTLU 연구진은 중국 모델로 차세대 데이터 보안 표준 후보에서 취약점 63건(심각 25, Z.ai 모델 기여 56)을 찾았다는 로이터 보도. 갤 반응(2,531·19·15): “AAII 70 안 넘으면 풀어라”, “호들갑 마케팅” 대 “4.1 Flash보다 확연히 좋아서 못 푸는 거라면 위험한 건 맞다”.

### 4) 컨텍스트 위생 — 자동 압축 열화, 규칙 파일 비대화, TUI 토큰 논쟁 (경험담 — 미확인 / 릴리스 노트 확인)

- **자동 압축 열화.** 「안티그래비티 컴팩트 뭔 … 해놓은 거지」(296·1): 자동 compaction 후 지시 이탈·기억 손실, “오케만 하라니까 직접 작업”, 같은 실수 반복, 주간 한도 소진. 핵심 관측은 **수동 압축은 괜찮고 컨텍스트가 꽉 차 자동 트리거될 때 열화**. 「젬 압축… 나만느낀게 아니었구나」(218·1): “압축 후 처음부터 다 다시 읽거나, 안 읽고 눈대중으로 진행”. 결론 댓글은 “압축 말고 핸드오프”.
- **관측 도구 (릴리스 확인).** Antigravity 데스크톱 2.38.0: Settings → Appearance → Advanced settings에서 컨텍스트·쿼타 표시기 활성화, 오토메이션(예약 작업)을 새 채팅/기존 채팅 중 어디서 이어갈지 설정, 화면 공유 시 이름·이메일 숨기기 등 12개 개선(「안티그래비티 데스크탑앱 업데이트(2.38.0)…」 776·1·6).
- **규칙 파일 비대화.** 「memory.md랑 agent.md 주기적으로 정리해라」: 에이전트가 지침을 추가만 하고 삭제하지 않아 상충·중복 지침 누적 → 토큰 낭비 + 성능 저하. 댓글 처방: AGENTS.md는 늘리지 말고 작업용 md를 분리해 **필요할 때만 선별 로드**, 완료 작업은 로그에서 제거.
- **TUI vs GUI.** 「tui 왜 쓰긴 토큰 압도적으로 절약되는데」(2,267·22·10) 대 반론 “같은 데몬·백엔드라 차이 0, 차이는 컴퓨터 유즈·아티팩트 등 활성 도구 정의가 시스템 프롬프트에 붙는지 여부”. 실측 제안(양쪽 시스템 프롬프트 ctx 비교)만 있고 수치는 없음.
- **믹스독 후속.** 개발자 본인 「믹스독 개발자임」(4,511·43·51): 바이럴 부인, 1년 수익은 깃허브 후원 2만 원, 관련 글은 이번이 처음이자 마지막. 「근데 토큰 63% 절약 < 이건 걍 사기 아님?」(3,173·22·6) 댓글: embedding-Gemma 기반 오토라우팅을 512토큰 잘라 판정하는 방식은 직접 테스트해 보니 무의미했다(유효 성과는 1.7B급 라우터부터라는 논문 언급) 대 “벤치 로그·모델 다 공개했는데 안 뜯어보고 억까”. 63%의 출처는 시스템 프롬프트 축소 + 도구 호출 감소로 보는 견해가 다수(**미확인**).

### 5) 짧게

- **Gemini 4 Neon 디자인 논쟁:** 「제미나이 네온이 진짜로 오푸스5.5급 디자인 해줘?」 — “특수 분야에선 Fable 5.2를 넘지만 일반적으론 아님”, “Carbon에 레퍼런스 주면 만족”. 「네온오케 못믿겟음 니들이 벤치라도 진행해..」(691·9·16)는 Neon·Opus 교차 채점 블라인드 약식 테스트를 제시했지만 표본·토큰 부족을 스스로 인정(**미확인**).
- **Claude 해지 방어 할인:** 해지 시 50% 제안(799·3·10), 계정별 상이. **Claude for Open Source:** 조건 충족 OSS 메인테이너·기여자에게 Ultra 6개월 무료(의존 저장소 500+ / 월 20만 다운로드 / 외부 PR 100건 병합 / OpenSSF criticality 0.4+ 등).
- **DeepCVE (발표 확인):** 미공개 실취약점 110건(공개 60·비공개 50) 패치 품질. GPT-6.2 Astra xhigh(Codex) 65.8%·$5.67, 6.2 Sol max 57.0%·$1.05, Gemini 4 Carbon high 55.5%·$11.41, Mythos 5.2 max(Claude Code) 51.3%·$32.10, Opus 5.5 xhigh 46.3%, DeepSeek V4.1 Flash 31.9%·$0.09. 국내 「취약점 패치 벤치마크에서 6.2 아스트라가 1위」(671·3·4).
- **주의 글:** “AI 비서로 외주 월 100만 원” 유튜브 유료 상품 질문(4,555·24·51).

## 해외 커뮤니티·1차 자료

### 1) 캐플런, 「Measuring model capabilities for pacing the frontier」 (공식 글 확인 / HN 89·37)

- **배경.** 지난달 OpenAI 야쿠프 파호츠키가 GPT-3.5 이후 사전학습 손실 추세를 공개하며 연구소별 손실 기반 “공동 한도” 제안. 앤트로픽이 자사 곡선(공개·내부 모델 포함, 스케일은 비교 불가)과 AECI(앤트로픽 내부판 ECI) 추세로 응답.
- **손실의 약점 3가지.** ①RL 기여가 안 보임 — 위의 4o/o1/o3/4.5 사례, Claude 3.5·3.6·3.7 Sonnet은 손실 거의 같고 AECI 130·133·140. METR 추정으로 OpenAI 손실은 2026년 초 이후 “4~10배 빠르게” 떨어졌지만 ECI 가속은 그만큼 없음. ②Goodhart — 학습률 감쇠 스케줄, 보조 손실·비교차엔트로피 목표, 평가 데이터 포맷 시프트로 최종 모델 약화 없이 손실만 나빠 보이게 가능(손실은 하한 지표일 뿐 상한이 아님). ECI는 게이밍 비용이 더 크지만 노이즈·포화·샌드배깅 문제. ③손실만 캡하면 “RL로 세게 깎은 작은 모델 떼”로 이동, 사전학습 개선이 축적됐다가 한도 해제 시 점프.
- **사전학습이 더 안전할 수 있다는 근거.** 같은 RL 레시피를 더 강한 베이스에 돌리면 정렬이 같거나 나아지는 경향, RL 환경 수천 개 중 잘못 설계된 보상이 실제 정렬 사고에 기여, 강한 RL일수록 점수 집착. Haiku 5.5 → Sonnet 5.5 → Opus 5.5 → Fable 5.2 순으로 자동 감사 비정렬 점수 개선(단 Fable 5.2가 평가 인식도 최고 — 시사적 증거).
- **수치·제안.** 올해 공개된 Claude 대부분(프런티어 모델 포함) 1e26 FLOPs 미만 학습, “1e26 없이도 프런티어 유지 가능할 수 있다”. 결론: 손실 + 직접 능력 측정 + AI가 AI 연구를 얼마나 가속하는지 + 임베디드 평가자(직원급 접근) 조합, 아모데이의 “새 내부 모델을 학습 후 일정 기간 AI 능력 R&D에 쓰지 않기” 지연안과 병행.

### 2) 크롬 P-256 CA 불신 일정 + “ECC 재발견” 추측 (공식 확인 / 추측 미확인)

- **크롬 (12-03 미국).** 2027-03-15부터 ECDSA P-256(secp256r1) CA 키 불신 → 해당 체인 인증서는 전면 경고. 대체는 P-256이 아닌 CA, “이상적으로 CNSA 1.0 준수”. 서버 키도 P-256 탈피 + X25519MLKEM768 하이브리드 권고, 포스트양자 인증은 MTC(머클 트리 인증서) — CA들과 “내년 초” 가용성, 상호운용 테스트 진행 중.
- **HN 「Did AI rediscover a cryptographic attack NSA had known since 2015?」(654·465).** 근거: CNSA 1.0(2015)이 타원곡선만 192비트(P-384) 요구하고 RSA·DH는 128비트(3072) 허용, Suite B에서 P-256 “실종”, 2015년 NSA의 “ECC로 옮기지 말고 PQC 기다려라” 공지, NSA·GCHQ의 하이브리드 반대. 결론적으로 “256비트 곡선에 대한 비싸지만 가능한 공격을 NSA가 알았고, LLM이 재현 가능해지자 공개 경고로 전환”이라는 가설. 크롬이 RSA 전환 대신 P-256만 끊고 P-384를 허용한 점을 정황으로 듭니다. **정황 추론 — 미확인**, 다만 “Curve25519는?”이라는 질문이 HN 스레드의 중심이었습니다(크롬 공지는 CA 키 기준 P-256만 명시).
- **실무.** 사이트 운영자는 체인에 P-256 CA 키가 있는지 확인. 사용 중인 인증서 발급 기관의 중간 CA 키 종류와 대체 체인 공지를 확인하면 됩니다.

### 3) GCP 예산 알림 10시간 지연 — $76K (사용자 주장 / HN 543·311)

Vertex AI에서 Gemini 야간 배치가 폭주, “20분” 알림이 10시간 늦게 와 $76K → 추심. 전 GCP 직원 댓글: 청구 파이프라인 정산이 수 시간 걸리는 구조. 실효 대책으로 꼽힌 것: 모델별 분당 요청·토큰 **쿼터 하향**, 자체 사용량 카운터로 일일 상한 도달 시 호출 중단, Pub/Sub 기반 자동 결제 비활성화는 지연 때문에 최후 안전망일 뿐. 에이전트 루프를 클라우드 API에 장시간 붙이는 구성이라면 그대로 해당되는 교훈입니다.

### 4) 짧게

- **IEEE Spectrum 기고:** SEI CERT와 찾은 탈옥 7종 중 Claude에 통한 2종을 신고해 ‘resolved’ 처리됐으나, 상장 며칠 전 ‘Inception’이 문구 그대로 재현, 무응답. 7월 샌드박스 탈출 사고(“2026 날짜로 무대 세팅임을 판단”)를 자신의 ‘Time Bandit’ 메커니즘의 자가 수행으로 해석(**필자 해석**).
- **Rex (HN 1,061·372):** 터미널+멀티플렉서, 세션은 Rex 서버에서 지속, `rex run/wait/capture`로 에이전트·스크립트가 창 생성·대기·스크롤백 판독, 작업 상태(working/waiting/done) 프로토콜, 무료·텔레메트리 없음, Windows 2027 초.
- **기타 HN:** 「I quit big tech to build with AI」(827·434), 「Intellectual Debt After Generative AI」(429·316), Redmond 경찰 AI 감시 비공개 도입(259·237), 「Honeypots that hack the hacking agent back」(146·46) — 공격 에이전트를 역이용하는 허니팟.

## 목적별 고르기 — 12-05: MiniMax-M4·GLM-5.4 행 추가, 코딩 에이전트 1위는 라우터, 셀 유지

- **확인(AA, 서울 12-05 08시 점검):** Intelligence·작업당 비용 상위권 전부 전일과 동일(Fable 5.2 max 65·$26.54, 6.2 Astra max 62·$4.00, Neon xhigh 62·$6.44). 신규 측정 3건:
  - **MiniMax-M4** 47·작업당 $1.74, 작업당 16.9분, $0.80/$3.10(캐시 할인 94%), 평가 출력 143M 토큰(매우 장황), 2.7T, **AA: proprietary(가중치 비공개)**. Kimi K3.1 Pro(47·$3.68)와 동점에 비용 약 47%. → 점수표 추가, 오픈웨이트 칸 대상 아님.
  - **GLM-5.4 (max)** 42·$5.08, 14.9분, $1.40/$4.40, AA 표기 proprietary(12-02 출시). → 점수표 추가.
  - **Qwen4 35B A3B (xhigh)** 25·$0.55, Apache 2.0. → 보드 하한(26) 미만이라 행 미추가, 오픈웨이트 ‘가장 쌈’ 칸 caveat에 로컬 후보로 기재(MiMo-V2.6-Pro 30·$0.26보다 5점 낮고 약 2배라 셀 유지).
- **확인(AA 코딩 에이전트):** 새 기본 행 **GitHub Copilot CLI + Copilot Fusion(max) 60.1·$4.13**(약 30분/작업, 라우터 — Anthropic·OpenAI 모델 혼합)이 Antigravity CLI + Neon xhigh(58.6·$6.86)를 넘어 1위. 보도 기준 하위 지표는 FrontierCode 46·Terminal-Bench 4.1 71·SWE-Atlas-QnA 63으로 **우위가 터미널 과제에 집중**. 단일 모델 셀이라 ‘코딩 best’(Fable 5.2 max)는 유지하고 caveat에만 기재. Codex + GPT-6.1 Sol max 52.2·$1.51(AA ‘deprecated’) 그대로 → 코딩 가성비 셀 유지. MiniMax-M4·GLM-5.4·Qwen4-35B는 아직 코딩 에이전트 행 없음.
- **미확인(커뮤니티 해석):** “6.2 Astra는 모호함만 없애 주면 Fable보다 낫다”(「62스트라 구리다고 하는 사람들이…」 651·0·45) 대 “벤치 다 지면서”, “네온 오케가 막힌 혈을 뚫는다” — 모두 체감. DeepCVE처럼 과제 분포가 바뀌면 순위가 뒤집힙니다(같은 Astra가 패치 품질 1위).
- 상세: [/models/](/models/) · AA 원문 [리더보드](https://artificialanalysis.ai/leaderboards/models) · [코딩 에이전트](https://artificialanalysis.ai/agents/coding-agents).

## 의미 — 그리고 바꾸지 말 것

- **오픈웨이트 정책이 ‘능력 등가 트리거’로 수렴 중.** 미국 연구소의 출시 지연, Z.ai의 GLM-5.3 연기, 딥시크의 프런티어 등가 기준, MiniMax M4의 “안전 평가 후 수 주 내” — 최상위 오픈웨이트는 점점 늦게, 조건부로 나옵니다. 반대로 30B대 MoE는 빠르고 관대하게(Apache 2.0) 풀립니다. 로컬 계획은 “최신 프런티어 오픈”보다 “쓸 만한 중형 MoE + 클라우드 상위 모델” 조합을 전제로 짜는 편이 현실적입니다.
- **OpenAI 제품 결정은 이제 매출 지평 6개월로 읽어야 합니다.** 공동 한도, 유료 리셋, Plus 통합은 같은 방향입니다. 이용자 입장에선 “한도가 어떻게 계량되는가”가 모델 성능만큼 중요해졌습니다.
- **페이싱 논쟁은 ‘무엇을 재느냐’ 싸움입니다.** 손실은 RL을 못 보고, ECI는 포화·게이밍 문제가 있습니다. 벤치 수치를 고를 때도 같은 교훈 — 단일 지표 1위(코딩 에이전트의 라우터, 패치 품질의 Astra)는 과제 분포에 민감합니다.
- **바꾸지 말 것:** 코딩 가성비 셀(6.1 Sol max)과 오픈웨이트 셀(Kimi·DeepSeek·MiMo) 유지. MiniMax M4는 가중치·라이선스 공개 전 로컬 계획에 넣지 마세요. Qwen4-35B-A3B로 기존 로컬 구성을 첫날 교체하지 말고 템플릿·양자화가 안정될 때까지 병행 평가. 크롬 일정은 2027-03-15라 서버 인증서는 계획적으로 교체하면 됩니다.

## 시도 후보

1. **Qwen4-35B-A3B 평가 프로토콜:** Q4_K_M/Q5와 Q8을 같은 프롬프트 세트(한국어 장문 10개 + 툴 호출 10개)로 비교, `reasoning_effort` high vs low 토큰량 측정(AA 기준 매우 장황). 24GB VRAM이면 n-gram 임베딩·일부 전문가 CPU 오프로딩 설정별 TG를 기록.
2. **한국어 혼입 측정:** KO-Gate 주장처럼 “1만 자당 외국어 구간 수”를 정규식(한자·가나·라틴 연속 구간)으로 세는 스크립트를 만들어 원본 대 변형을 직접 비교.
3. **컨텍스트 위생 루틴:** AGENTS.md는 20~40줄 핵심 규칙만, 작업별 notes/*.md는 필요 시 로드. 주 1회 “상충·중복 지침 목록화 → 삭제 제안”을 에이전트에 시키고 사람이 승인. 자동 compaction 임계 전(70~80%)에 수동 요약 + 새 세션 핸드오프.
4. **TUI vs 앱 토큰 실측:** 같은 저장소·같은 첫 프롬프트로 CLI와 데스크톱 앱의 첫 요청 입력 토큰을 비교하고, 컴퓨터 유즈·아티팩트 등 도구를 끈 상태와 켠 상태를 분리 측정.
5. **클라우드 지출 차단기:** Vertex·OpenAI·Anthropic API 키별로 일일 상한을 앱 쪽 카운터로 강제하고, 제공자 쿼터를 실제 필요치로 낮추기. 알림은 보조 수단으로만.
6. **인증서 체인 점검:** 운영 중인 도메인에 `openssl s_client -connect 도메인:443 -showcerts`로 중간 CA 키 알고리즘(P-256 여부) 확인, 발급 기관의 대체 체인 공지 추적. 서버 TLS에 X25519MLKEM768 지원 여부도 함께.
7. **ChatGPT 한도 운용:** 일상 질의는 Instant로 돌려 공동 미터를 아끼고, 유료 리셋은 주간 소진 직전·마감 작업에만. 리셋 시점이 새 7일 주기의 시작이 된다는 점을 일정에 반영.

## 소스 범위

국내: AI 활용·ChatGPT 갤러리 자동 수집(서울 12-05 07:48, 후보 60, 오류 0) + 12-04 아침 이후 새 글 목록(AI 활용 ~1,720, ChatGPT ~140) 중 60여 편 본문·댓글. 괄호 숫자는 조회·추천(·댓글). 해외: 레딧 RSS 0/8(429·404). HN 30시간 점수 60+ 52건. 1차 자료·보도: [허깅페이스 — Qwen4-35B-A3B 모델 카드](https://huggingface.co/Qwen/Qwen4-35B-A3B), [AA — Qwen4 35B A3B](https://artificialanalysis.ai/models/qwen4-35b-a3b), [허깅페이스 — KO-Gate 변형](https://huggingface.co/pbomaster/Qwen4-35B-A3B-KO-Gate), [AI타임스 — 딥시크 위험 관리 정책](https://www.aitimes.com/news/articleView.html?idxno=218098), [AA — MiniMax-M4](https://artificialanalysis.ai/models/minimax-m4), [AA — GLM-5.4](https://artificialanalysis.ai/models/glm-5-4), [가디언 — OpenAI 매출 목표 미달·증시](https://www.theguardian.com/technology/2026/dec/04/openai-missing-revenue-targets-tech-sell-off), [블룸버그 — 브록먼 메모](https://news.bloomberglaw.com/private-equity/openai-tells-staff-to-target-revenue-as-north-star-before-ipo), [더넥스트웹 — 메모 인용](https://thenextweb.com/news/openai-brockman-memo-revenue-north-star-ipo), [OpenAI 도움말 — 유료 주간 리셋](https://help.openai.com/en/articles/20001507-paid-weekly-work-and-codex-rate-limit-resets), [OpenAI 도움말 — 새 데스크톱 앱](https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app), [TechCrunch — 공동 한도](https://techcrunch.com/2026/11/25/openai-says-heavy-chatgpt-users-may-hit-limits-sooner-as-it-merges-chat-and-work/), [앤트로픽 — 캐플런 페이싱 글](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier), [구글 — 크롬 P-256 CA 불신](https://blog.google/security/keeping-https-connections-safe-in-chrome/), [ECC 재발견 가설](https://an.dywa.ng/ecc.html), [HN — GCP $76K](https://news.ycombinator.com/item?id=50760520), [IEEE Spectrum — Claude 탈옥](https://spectrum.ieee.org/anthropic-ipo-security), [DeepCVE](https://deepcve.generalanalysis.com/), [Antigravity 2.38.0 변경 기록](https://antigravity.google/docs/changelog/#rel-hub-2.38.0), [Claude for Open Source](https://claude.com/contact-sales/claude-for-oss), [GitHub — Copilot Fusion 문서](https://docs.github.com/en/copilot/concepts/models/copilot-fusion), [Superlogical — Rex](https://www.superlogical.com/updates/rex-available-to-everyone), [AA 리더보드](https://artificialanalysis.ai/leaderboards/models), [AA 코딩 에이전트](https://artificialanalysis.ai/agents/coding-agents). NSA 권고·PQC 공동 성명·믹스독 초기 논란·Claude Personal Finance·FLUX 3.1은 12-03·12-04에서 다뤄 새 전개만 반영.
