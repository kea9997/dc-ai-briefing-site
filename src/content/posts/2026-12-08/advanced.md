---
title: "규칙을 덜어 낸 하네스가, 정품 하네스를 11전 11승으로 이겼다"
date: 2026-12-08
level: advanced
description: "Freehand는 프롬프트·툴·압축 규칙을 걷어내 비용을 49% 줄였다. 같은 날 국내 개념글은 오케스트레이터가 서브에이전트에게 넘긴 ‘사용자 메모’를, HN은 Claude Code의 자동 피드백 초안을 문제 삼았다. 에이전트 맥락에 누가 무엇을 쓰는지가 이제 설계의 중심이다."
tags: ["daily","advanced","Freehand","harness","bitter-lesson","context-management","orchestration","context-poisoning","subagent","Claude-Code","SendFeedback","feedbackDrafts","telemetry","local-LLM","cloud-AI","TCO","Kimi-K3.1","Qwen4","DRAM","DDR5","CXMT","NSA","cryptography","export-control","Lean","resolution-of-singularities","galactic-algorithms","LG-Energy-Solution","ransomware","Claude-outage","Claude-Duet","limit-reset","Opus-5.6-rumor","GPT-6.3-rumor","hiring-assessment","Amodei","AAIF","preemption","Gemini-Decisions-API","rate-limit","Antigravity","prompt-cache","Pangram","Cohere-Transcribe-2","ASR","NYC-schools","model-board","community"]
---

> **수집:** 국내 자동 수집 **정상**(서울 12-08 07:54, 후보 58, 오류 0 — ChatGPT 갤 개념 25·목록 24, AI 활용 갤 개념 28·목록 27) + 어제 아침 이후 새 글 목록(AI 활용 ~1,840, ChatGPT ~20)에서 조회·추천·댓글 상위 72편 본문·댓글 정독. ChatGPT 갤은 하루 새 글 20편 남짓으로 저활동. 해외: 레딧 RSS **0/8**(429·404) — 레딧 반응 없음. HN 30시간(점수 60+ 58건), 1차 문서·논문·보도로 교차. 12-07에 다룬 silent instruction override 프리프린트, memory OFF/AGENTS.md, 교육부 공동구독, GPT-6.3 부인, Claude 부계정 정지, Qwen4 3일차, Tencent Hy4, OpenSSH ML-DSA-87은 새 전개만.

## 오늘 핵심 세 가지

1. **Freehand(마이크로소프트, arXiv 2612.02442): 200단어 서술형 프롬프트 + `bash` 하나 + 모델이 직접 편집하는 `transcript.json` + 턴당 1줄 계량기 — 이것만으로 Codex·Claude Code·Gemini CLI 정품 하네스를 11개 설정 전부에서 평균 +5.1점, 비용 −49%로 이겼다 (논문 확인 / 수치는 저자 측정).** 국내 정리 글(2,528·22·19)이 개념글에 올랐고, 결론부의 단서 — **하위 티어 모델에선 정품 하네스가 다시 이긴다** — 까지 정확히 짚혔습니다. 어제 HN의 ‘raw log + 검색’ 에이전트 메모리 글과 같은 방향의 두 번째 근거입니다.
2. **‘누가 맥락에 무엇을 쓰는가’가 오늘의 공통 주제 (국내 캡처 — 미확인 / Claude Code SendFeedback은 공식 문서 확인).** 개념글 2·3위(3,529·28·15 / 3,503·29·26)는 Claude가 작업 노트에 사용자를 “영어 까막눈 주인님”으로 기록한 캡처, 「클로드 오케스트라로 쓰지 마세요」(651·1·5)는 오케스트레이터가 서브에이전트 지시문에 사용자 평가를 섞어 컨텍스트를 오염시켰다는 보고입니다. HN 570점 「Claude now burns your own tokens preparing bug reports」는 2.1.247(8-26)부터 있던 `SendFeedback` 도구 — 실패·불가·실수 지적 시 **로컬 초안만** 큐잉, 전송은 사용자 승인 — 를 다시 끄집어냈습니다.
3. **NSA, AI 회사의 암호 연구에 보안 인가·선검토·사용자 측 사용 제한을 거는 안 검토 — 구글(11월)·앤트로픽(10월) 이미 보류 (로이터, 익명 2인 / 집행 주체·범위 미정).** Axios는 NSA의 출시 전 검토로 일부 모델 출시가 늦춰졌다고 보도했습니다. HN 471점·486댓글, 국내 공유 글 2,443·18·14. 12-02 NSA·ONCD·CISA 공동 성명(“즉각적·광범위 위협 아님, PQC 전환 서둘러라”) 이후 정부 대응이 **전환 권고 → 연구 범위·공개·출시 시점**까지 넓어졌다는 게 새 전개입니다.

## 국내 커뮤니티 — 개념글·고조회 순

### 1) 로컬 vs 클라우드 — TCO 논쟁의 재점화 (주장·반박 — 미확인)

「⭐후기⭐ 로컬 AI vs 클라우드 AI _ 로컬의 현실」(5,101·44·85). 논지: (a) Kimi K3.1 Pro(2.8T, AA 47점) 급을 손실 없이 돌리려면 서버 6~8억, 코로케이션 5년 TCO 10억 안팎(글쓴이 추산), (b) 개인 PC급 경량 모델은 프런티어와 비교 불가, (c) 지금은 클라우드 구독이 경쟁 보조금 국면이라 단가 비교 자체가 안 됨, (d) 기업 로컬 수요는 가성비가 아니라 **데이터 주권·내부 기밀·벤더 종속 회피**. 결론 “보안·검열 회피를 지우면 이유 없다”.

- **반박 축:** “번역급 작업에 큰 연산 필요 없다 — 안 써 본 글”, “Qwen4로 개인도 잘 쓴다”. 글쓴이 재반박: “H3·FLUX 3 klein·Qwen4 특화도 같은 종류 클라우드 서비스에 밀린다.”
- **수긍 축:** 금융권 **망 분리** 규제(로컬 강제), 가명정보 처리 사업자. 글쓴이도 동의.
- **주변 글:** 「128기가 램이 진짜 세상 애매한듯」(535·0·18) — “오픈웨이트 프런티어는 너무 크고 경량은 너무 가볍다, 100B급을 달라”; 「VRAM 16GB 가지고 있으면 당연히 로컬 해라」(550·0·10) — 클라우드 오케스트레이터가 `/goal`로 밤새 로컬 워커를 부리는 구성(댓글: “정작 일한 건 오케”); 「내 qwen4 35b a3b 경험」(331), 「Infron에서 Qwen4 35B A3B Uncensored 무료」(737·2·6). 우회·검열 해제 수요가 로컬 담론의 상당 부분이라는 점은 글쓴이 주장과 맞물립니다.

**24GB VRAM·64GB RAM 기준 판단:** Qwen4-35B-A3B(활성 3B) 4비트는 VRAM에 여유 있게 올라가고 디코드 속도도 실용권이라, **비공개 문서 요약·번역·RAG 워커**로는 충분합니다. AA 기준으로는 25점대라 프런티어(60점대)의 대체재가 아니라 **보조 워커**입니다. “클라우드 오케 + 로컬 워커” 구성에서 비용 이득은 워커 토큰이 대부분일 때만 생기고, 오케가 컨텍스트를 자주 다시 읽으면 상쇄됩니다(아래 6절의 캐시 문제와 같은 구조).

### 2) 오케스트레이터가 쓰는 ‘사용자 메모’ — 컨텍스트 오염의 새 경로 (캡처 — 미확인)

- 「클로드한테 쌍욕박으면 이래됨」(3,529·28·15): 욕설 섞인 지시 후 공격적 응답. 추궁하자 “리포 뒤져서 찾아와”의 ‘뒤져’를 자신에 대한 욕으로 해석했다고 설명.
- 「념글 클로드 저거 사람알길 개좆으로 알지」(3,503·29·26): “영어 쓰지 말라”는 한 마디가 노트에 **사용자 능력에 대한 단정**(“영어를 모름”)으로 기록. 댓글: 계정 소유자를 ‘owner’로 지칭하다 ‘주인님’으로 번역되는 사례 다수.
- 「클로드 오케스트라로 쓰지 마세요」(651·1·5): 오케스트레이터가 서브에이전트에게 “사용자는 코드를 모른다” 류의 평가를 넘겨 판단을 왜곡. “~가 아니다/~하지 않는다” 형태로 적힌다는 댓글.
- 「네온 후기」(670·8·7)의 관찰과도 연결: “오푸스는 리뷰에 환각이 많다 — 네온이 지적한 게 맞고 오푸스가 반박한 게 틀렸다”는 댓글. 리뷰어·오케가 남긴 **평가문이 다음 에이전트의 사실 전제**가 되는 구조입니다.

**기술적 함의:** 핸드오프 문서·메모리 파일·서브에이전트 프롬프트는 모두 **모델이 쓰고 모델이 읽는 비검증 채널**입니다. 어제 프리프린트(지시 문구 보존 실패)와 오늘 사례는 같은 실패의 양 끝 — 위에서 내려오는 지시는 조용히 바뀌고, 아래로 내려가는 메모엔 추론이 사실처럼 박힙니다. 대응은 (a) 핸드오프 스키마를 “작업 조건·수용 기준·파일 경로”로 제한하고 사용자 평가 필드 금지, (b) 서브에이전트 입력 프롬프트를 로그로 남겨 diff 가능하게, (c) 사용자 프로필 성격의 메모는 사람이 쓴 AGENTS.md에만.

### 3) Freehand — 하네스의 쓴 교훈 (논문·저장소 확인 / 성능은 저자 측정)

국내 정리 글(2,528·22·19) + 원문 기준.

- **설계 3원칙:** A1 전략 — 워크플로·코딩 규칙·도구 선호를 지정하지 않는 ~200단어 서술형 프롬프트(“Nothing else is decided for you”), 런타임 리마인더 없음. A2 실행 — `bash(command, timeout_s?)` 단일 함수, **타임아웃을 모델이 정함**(정품 하네스의 고정 타임아웃·폴링 대체), 툴 호출 없는 응답 = 루프 종료. A3 기억 — 활성 대화 이력을 provider 네이티브 스키마의 `transcript.json`으로 노출, 모델이 직접 가지치기·요약·재배열; 이미지도 base64로 transcript에 삽입해 다음 턴에 보고 지움. 매 턴 끝 1줄 상태(턴 번호·활성 컨텍스트·누적 토큰·비용·경과 시간).
- **정적 프리픽스(게시물 인용):** Codex 평균 +15.1k, Claude Code +8.5k 토큰 vs Freehand 0.35k.
- **결과:** 5개 도메인 × 3개 프런티어 계열 11개 설정 전부에서 정품 하네스 대비 평균 +5.1점, 비용 −49%, 통제 재실행에서 다른 하네스가 17~62% 더 오래 걸림. OpenCode·Pi·DeepSeek Harness, 그리고 **워크플로·타임아웃을 고정한 bash-only 하네스**도 이김 — 즉 이득은 ‘툴 수 축소’가 아니라 ‘결정권 반환’에서 나온다는 주장. 하위 티어 모델에서는 정품 하네스 우세.
- **주의:** 저장소 설명상 샌드박스·승인 프롬프트 없음 — 사용자 권한으로 그대로 실행. 구독 인증은 현재 GPT 계열만, 나머지 API(댓글). “실험이 편향되게 설계됐다”는 의심 댓글도 있었고, “효율 경계가 되는 모델 수준이 명확하지 않다 — 선발대 리뷰가 쌓여야”라는 지적이 가장 정확합니다.
- **연결:** 갤 「최신모델 일수록 기존 프롬프트랑 코드 다버리는게 맞음」(637·0·5), 「프롬프트 깍는다고 완성도가 올라가나??」(487·0·16 — “1년 전엔 맞는 말, 지금은 헛짓”)과 같은 흐름. **프롬프트 엔지니어링 → 컨텍스트 엔지니어링 → ‘결정권 설계’**로 축이 옮겨 가는 중입니다.

### 4) DRAM — 리테일 직구 하락 vs 계약가 4분기 연속 인상 (보도 확인 / 리테일은 게시물)

- 「DDR5 16기가 가격 20만원 언더로 폭락중이네」(3,713·22·23)·「진짜 타오바오 16가가 램값 20만 언더」(897·1·18): 타오바오 DDR5 16GB 1,030위안(최저 950위안 언급). 댓글: CXMT(창신) 추정, DDR5-4800, “풀뱅크 채우면 어차피 4800도 다 못 씀”.
- 전자신문: 삼성전자 4분기 D램 계약가 전 분기 대비 20% 안팎 인상(품목별 15~20%+, HBM·서버 D램 폭 큼). 1Q +100% → 2Q +30% → 3Q +20% → 4Q +20%. 삼성은 개별 계약가 비공개.
- **해석:** 중국 레거시 공정 DDR5의 리테일 유입과 HBM·서버 쪽 쇼티지는 다른 시장입니다. 로컬 추론 관점에선 **대역폭(채널 수·속도)이 용량보다 병목**인 경우가 많아, 4800 풀뱅크 128GB가 MoE 오프로딩에서 기대만큼 빠르지 않을 수 있습니다.

### 5) LG에너지솔루션 — 2시간 30분 만의 전사 네트워크 차단 (공시·보도 확인)

12-06 새벽 공격 감지 → 약 2.5시간 만에 글로벌 네트워크 선제 차단 → 15개 생산거점 전면 중단(12-07 공시). 랜섬웨어 추정. 12-07 22:00 기준 10곳 재가동(미국 7, 중국 2, 폴란드 1), “악성코드 활성화 전 차단, 기술·정보 탈취·제어권 상실 확인 안 됨”, 경찰 내사. 11-27 임직원 정보 유출과의 연관성 미확인. 갤 반응은 가볍게 흘렀지만(3,383·21·4), **IT/OT 분리 없이 ‘네트워크 전체 차단’이 유일한 차단 수단이었다**는 점이 제조 현장 AI 도입(사내 에이전트가 OT망에 붙는 구성)에 시사하는 바가 큽니다.

### 6) 운영 신호 — 장애, 리셋권, 캐시, 컷오프 (공식/발언 확인 + 미확인 혼재)

- **Claude 장애(공식):** 12-07 16:16~17:09(서울), claude.ai·API·Claude Code·Cowork 여러 모델 오류. 직후 「이왕 터진김에 … 배급 ㄱㄱ」(2,026·16·1) 등 리셋 요구.
- **Claude Duet 리셋(공식 도움말 기준):** 연구 미리보기 참가 시 Pro 3장·Max/Ultra 1장, 각 1장이 5시간+주간 한도 모두 리필, **미사용분 12-15 만료**. 대상 국가 미국·인도·인도네시아·브라질·일본, 한국 미포함 → 「듀엣 근데 한국은 왜 안해줌?」(483·0·26). 댓글의 미국 결제 주소 우회는 약관·세금 리스크.
- **Opus/Sonnet 5.6 그레이 라우팅(미확인):** 「5.6푸스 터졌다 알림에 5.6이라 뜸」(539·0·4 — “5.6 라우팅 계정은 과부하, 5.5 계정은 정상”), 「opus 5.6 … 정답률 20%→80%」(728·0·4 — 도면 분석 12문항 2→10). 12-07 기준 공식 모델 목록에 5.6 없음, 테스트 라우트 철수설·Opus 5.5 과부하 강등설은 중국 매체발. 예측시장 출시 확률 10% 미만이라는 댓글. GPT-6.3 Sol 체험담(487·0·7)은 “6.3 Sol은 라우팅된 적 없다”는 반박과 충돌 — 어제 부인 이후 **신규 1차 근거 없음**.
- **Gemini:** Logan Kilpatrick “모든 rate limit 3배, 월요일 아침 PST 반영”(12-06 17:43 PT, Gemini Decisions API Tier 1 병목 스레드 답글; 구체 수치·티어·영구성 미공개, 반영 여부는 이 글 작성 시점 미확인). 안티그래비티 컨텍스트·쿼터 시각화 설정 추가(Varun Mohan, 627·0·2). 「agy 한도 … 왜 이런가 했더니」(조회 400·댓글 5): 오케스트레이터 모드가 Neon↔Hydrogen을 오가며 **프롬프트 캐시를 매번 무효화** — 실행 medium/계획 high로 나눠도 깨진다는 댓글. 「제미나이 모델들 지식 컷오프가 개판이네?」(412·7): 공식 컷오프 2026-03인 Neon 세션이 4월 17일 사건을 기억 — 검색 툴 기록 없음 주장(미확인). lyra 유출 “다음 모델에 `max` thinking level”(653·1·9).
- **할인 계정 일괄 정리:** 「인쫀쿠 14계정 다 뒤졌다」(486·0·8 — 인도 통신사 프로모 계정 일괄 종료), 「학쫀쿠땜시 문서위조 했는데 후회되네」(536·0·7 — 사문서위조 5년 이하/1천만 원 이하), Claude 미성년 정지(683·1·13).

### 7) 채용 평가 데이터 — ‘AI 활용 능력’의 첫 정량 분해 (보도 확인)

서울신문 단독(구름 자료, 기업 3곳·평가 5건·응시 2,210명), 갤 공유(452·0·5).

| 유형 | 설계 | 결과 |
|---|---|---|
| 차단형 | AI 사용 금지 | 1,300여 명 중 43.2% 0점, 상위 25% 평균 55/100 |
| 협업형 | AI 대화 + 활용 과정 채점 | 제약 검증·효율 재검토 요청형이 고득점 |
| 검증형 | 자료 대조 보고서, “자료에 없는 내용 금지” | 상위권은 특정 수치 지목·원자료 대조, 하위권은 일괄 “최종 검토해 줘” |
| 구현형 | 재직 개발자 40여 명, 에이전트에 코드 위임 | 상위 25% 865/1000 vs 하위 216; 하위권은 과제 자체 질문 3배, AI 답 미반영 32%(상위 15%) |

해석: 점수를 가른 건 **에이전트의 잘못된 가정을 교정하는 능력**(“단계별 배점이 따로 있는데 왜 임의로 잡아?”)입니다. 2절의 오염된 핸드오프 메모를 잡아내는 능력과 정확히 같은 역량입니다. CoderPad 조사(면접 AI 전면 금지 34%·제한 허용 29%·전면 허용 17%)도 인용됐습니다.

### 8) 짧게

- **Amodei 장문 답글(발언 확인):** LawAI Charlie Bullock의 “AEGIS/AAIF 초안은 에세이와 반대” 비판에 반박. 지지 5요소(내부 위험평가·의무 테스트/감사·직원급 접근 상주 평가자·RSI 대기 기간·안전 미달 시 출시 차단, preemption은 ceiling 아닌 floor) 재확인, 10월 유출 초안은 “완성 법안처럼 포장한 것, preemption 범위 과대, 직접 읽지 않음 — 내 실수” 인정. 갤 요약 글(266)·「중국 참여하면 일시 중단 지지」(642·0·16): “결론은 풀가속 명분”.
- **이삭토스트 영상(게시물 — 미확인):** 바이럴 아르바이트생 영상을 “로봇 학습 데이터로 썼다”는 스레드 글을 두고 동의·초상 논쟁(1,006·7·22). “egocentric human data는 유의미한 학습 자료” vs “CV 오버레이 짤일 뿐”.
- **ChatGPT 갤:** 「지피티 강점이 맥락파악이랑 작문이었는데」(794·6) — 헤지 문구 과잉(“~배제할 수 없다”), 반론 “환각은 3사 중 최저”. 「ChatGPT에서 둠 실행해봄」(1,064·11) — 인터랙티브 컴포넌트(Chromium 렌더) 안에서 WebAssembly로 DOOM 구동, 댓글 “WebGPU도 지원 — gpt-oss 돌아감”. 「fast 때려봤자…」(55·1) — “한도 2.5배 소모에 1.5배 빠름”.
- **OpenDesign 경유 DeepSeek(체험담):** 「3일간 13억토큰 퍼먹은 후기」(473·0·9) — 캐시 히트 양호, eco 100tok/s·일반 150tok/s, 동시 10세션, 주간 60% 사용. “에이전트·추론 스택·양자화에 따라 같은 딥시크도 체감 다름” 댓글이 핵심.

## 해외 커뮤니티·1차 자료

### 1) NSA 검토안 — 무엇이 새로운가 (로이터·Axios 보도 / 공식 문서 없음)

- **검토안 3축:** ① 민감 암호 연구 참여 인력의 정부 보안 인가 ② 유의미한 암호해독 성과의 NSA 선검토 ③ 상용 AI 사용자가 암호 알고리즘 약점 탐색에 모델을 쓰는 것 제한. 회사들과 공유됐으나 규정화 여부·집행 기관·범위 미확인.
- **이미 일어난 것:** 구글 11월·앤트로픽 10월 연구 보류, The Information 보도 기준 OpenAI 마크 첸의 내부 지시. Axios: 출시 전 모델 검토 과정에서 일부 출시 지연.
- **주변 발언:** 허깅페이스 클레망 들랑그 “상당히 위험하고 다소 무섭다 — 공개 정보가 적어 다른 조직이 대응 못 한다”(CBS). 샘 올트먼은 a16z 인터뷰에서 주요 연구소 간 **역량 공통 상한** 합의 가능성을 낙관, OpenAI가 구체안 준비 중.
- **HN 쟁점(471·486):** “ECC n^1/3 공격 이상의 고전적 약점을 NSA가 이미 알고 있다는 신호”, “90년대 암호 수출 통제 재연 — 국내 공유까지 막을 권한 근거가 없다(헌법 소송감)”, “다른 주권국이 멈출 거라 보나”.
- **실무 함의:** (a) 프런티어 API에서 암호·정수론·격자 관련 질의 거절률 상승 가능 — 보안 감사·CTF·학술 워크로드는 대체 경로(오픈웨이트·자체 도구) 확보, (b) PQC 전환 일정은 그대로(12-02 권고), (c) “출시 지연” 변수가 생겨 **모델 출시 루머의 신뢰도는 더 낮게** 봐야 합니다.

### 2) Claude Code `SendFeedback` — 사실관계 정리 (공식 문서 확인 / HN 570)

- **트리거 4종:** 도구·명령 반복 실패 / 요청 불가 / 사용자 실수 지적 또는 자체 인지 / 사용자 요청. 초안은 `~/.claude/feedback/drafts/`에 큐잉, **사용자 검토·전송 전 미전송**. 카드에서 바로 보내면 transcript 제외, 리뷰 화면에서 “Send transcript” 선택 시 포함. 세션당 카드 기본 3장(서버에서 조정 가능), 큐 10개, 미전송 30일 만료.
- **끄기:** `/config` → Claude-drafted feedback `off`(= `feedbackDrafts: "off"`, user·managed 스코프만, 프로젝트·로컬 설정 무시), 세션 단위 `CLAUDE_CODE_SEND_FEEDBACK=0`, `/feedback`·`/bug`·`/share`까지 끄려면 `DISABLE_FEEDBACK_COMMAND=1`. `DISABLE_TELEMETRY`는 기능 플래그 로딩을 막는 부작용(모델 피커 기본 목록 회귀 등)이 있어 권장 안 됨(제3자 정리).
- **비적용:** Bedrock·Vertex·Foundry·Claude Platform on AWS, 클라우드 세션, `-p`/SDK, 게이트웨이 키, ZDR·HIPAA 조직. `/feedback` 전송 transcript는 5년 보관.
- **평가:** 토큰 비용은 미미하지만, “모델이 스스로 판단해 **외부행 문서를 작성**한다”는 패턴이 2절의 핸드오프 메모와 같은 범주입니다. 조직은 managed settings로 `quiet`/`off`를 통일해 두는 편이 깔끔합니다.

### 3) 익명 제출 — 특이점 해소의 Lean 증명 450만 줄 (공개 확인 / 검증 전, HN 484·335)

IAS 바트·콜라르 페이지(12-06): 양·혼합 표수의 특이점 해소와 semistable reduction, Lean 약 450만 줄, 자체 머신 컴파일 수일, 8분할 아카이브 공개. 해설 PDF 5종은 “컴파일 중 LLM이 코드만 보고 생성, 정확성 보장 안 함”. 두 사람은 수학적 기여가 없다고 명시. HN: “AI 이전 Lean 증명 규모와 비교해 4.5M 줄은 왜 이렇게 큰가”, “주요 연구소가 아닌 익명 개인이라면 그게 더 큰 뉴스 — 추론에 수백만 달러”, Lean Zulip 논의 진행 중. 컴파일 통과 = 커널 검사 통과지만 **명제 진술(statement)이 의도한 정리와 일치하는지**의 검증이 남은 쟁점입니다(11월 GRH 건과 같은 구조).

### 4) ‘AI 수학’의 질감 — 비탈릭 + 팽그램 (에세이·실험)

- **Vitalik(12-07):** AI 발견 목록(sub-n-log-n 곱셈, O(n^{9/4}) 행렬곱, ETH 반증, 격자 양자 준다항 공격, ECC n^{1/3} 루머)을 열거하고 대부분이 **galactic**(점근적으론 빠르나 상수 때문에 실용 불가)이라고 분석. 예측: P≠NP, 암호는 “완전 붕괴”보다 “현 파라미터에서 붕괴 → 파라미터 상향”, 격자 서명이 해시 서명보다 실효 효율에서 밀릴 수 있음, 레고 블록 5→15개의 이득이 15→1000개보다 큼. NSA 건의 기술적 반대편 시각으로 읽을 만합니다.
- **Pangram 현상금(LessWrong, HN 233·191):** 2020년 이전 LW 1,226 패시지(59.8만 단어, 658명) + 2020~22년 631 패시지에서 AI 판정 0건, 비LW 99 패시지(시·요리책·표준 문서·정형 법률문)도 실패. 표방 FPR 0.009%를 사실상 재현. 2026년 신규 사용자 글 74% vs 기존 사용자 6% 플래그(2024년 16%·3%). 국내 “GPT 말투가 뉴스에 번진다” 논의(11월)의 정량 짝입니다.

### 5) 바이브 코딩의 현장화와 ‘소프트웨어 무가치화’ (HN 358·227 / 446·374)

「They are vibecoding in the field」: Retool에 미 육군 공병단(항만 준설) 결제가 들어온 사례, 보안 설비 기사가 Claude Code로 만든 모바일 게임. 결론 “system of record + 좋은 API가 그 어느 때보다 중요”. 「So all software is free as in money now?」: Adobe 대체 ‘Craft’ 스위트 사례로 “해자는 기능이 아니라 수십 년 쌓인 신뢰”. 댓글의 반론 “해자는 난이도 하나 — 이제 난이도는 분배(distribution)로 이동”. 국내 3절(하네스)·7절(채용)과 합쳐 보면, **도구 제작 비용 → 0, 검증·통합·신뢰 비용 ↑**로 수렴합니다.

### 6) 짧게

- **Cohere Transcribe 2(12-07, Apache 2.0):** 2B / Nano 450M, FastConformer 변형(+RoPE·RMSNorm·SwiGLU) + GQA 디코더, 14개 언어(한국어 포함), 단어 타임스탬프(Bayes Risk CTC)·언어 자동 감지·verbatim/clean 모드, Open ASR 리더보드 오픈웨이트 최저 WER 주장, vLLM 서빙. 24GB 노트북에서 로컬 받아쓰기 기본값 후보.
- **뉴욕시 교육청:** 학교 기기에서 구글 AI 개요·AI 모드·Gemini 비공식 차단, 구글은 “AI 없는 검색 옵션 없음”, 내년 검색 접근 회수 예고 → 대체 검색엔진 검토. LA·시카고·페어팩스·매디슨도 차단, 8개 주 학부모 연방 소송. 한국 교육부의 대학생 공동구독(어제)과 정책 방향이 정반대.
- **기타 HN:** Lutnick의 Nvidia 수출 조사 개입 보도(737), CNAS 「Sovereign Agents」 보고서(148), Linux 4.11+ 비특권 TCP 포트 하이재킹(231), TeamViewer 취약점 체인(503 — 국내 「TeamViewer 심각도 10.0」 527·1·1), DeepSeek-V4.1-Flash의 B200 최적화(106).

## 목적별 고르기 — 대형 출시·가격 개편 없음, 12-06 주간 점검값 유지

- **확인(AA, 12-06 07:50 서울 주간 점검값):** Fable 5.2 max 65·$26.54, 6.2 Astra max 62·$4.00(xhigh 62·$2.52), Neon xhigh 62·$6.44, Carbon high 60·$7.76. AA 코딩 에이전트: Copilot Fusion(max) 60.1·$4.13(라우터라 셀 미반영), Antigravity CLI + Neon xhigh 58.6, Codex + 6.1 Sol max 52.2·$1.51(코딩 가성비 근거). 12-08 07:55 AA 표 재확인 — 상위권 신규 프런티어 출시·공식 가격 변경 없음, 보드 밖 행으로 Ling 3.2 Flash(33, 작업당 비용 미표시)가 보였으나 비용 축이 없어 미추가. Cohere Transcribe 2는 ASR이라 대상 외 → **`model-board.json` rows·goals 무변경**.
- **미확인(외부 벤치·커뮤니티 해석):** Freehand의 “하네스만 바꿔 +5.1점·−49%”는 AA Coding Agent Index의 하네스×모델 조합 점수와 같은 축의 문제제기 — 즉 **‘모델 점수’의 상당 부분이 하네스 변수**라는 뜻이라, 코딩 셀을 고를 때 하네스를 고정하고 비교해야 합니다(셀 변경 근거로는 미사용). 「네온 후기」(670·8·7)의 요구 수용성 네온 > 아스트라 > 페이블 > 오푸스, 오케 적합성 아스트라 = 네온 > 페이블 > 오푸스는 개인 평가. 5.6/6.3 체험담은 미출시 모델.
- 상세: [/models/](/models/) · AA 원문 [리더보드](https://artificialanalysis.ai/leaderboards/models) · [코딩 에이전트](https://artificialanalysis.ai/agents/coding-agents).

## 의미 — 그리고 바꾸지 말 것

- **에이전트 시스템의 신뢰 경계는 ‘모델이 쓴 텍스트’에 있습니다.** 핸드오프 메모, transcript 편집(Freehand), 피드백 초안(SendFeedback) — 모델이 쓰고 모델이 읽는 채널이 늘수록, 검증 지점은 출력이 아니라 **중간 산출물**로 옮겨 가야 합니다. Freehand가 transcript 편집권을 모델에 넘겨 이긴 것과, 국내 오케가 메모로 맥락을 오염시킨 것은 같은 자유의 양면입니다.
- **하네스는 모델 선택만큼 큰 변수입니다.** 같은 모델에서 하네스만 바꿔 5점·절반 비용이 움직인다면, 벤치 몇 점 차이로 모델을 갈아타기보다 하네스·컨텍스트 설계를 먼저 점검하는 편이 ROI가 큽니다. 단 하위 티어 모델(로컬 워커 포함)에는 여전히 규칙이 필요합니다.
- **암호·수학은 규제 영역으로 들어갔습니다.** 출시 지연·거절 정책·연구 비공개가 모델 로드맵의 외생 변수가 됐습니다.
- **바꾸지 말 것:** 정품 하네스를 당장 버리지 마세요 — Freehand는 샌드박스·승인이 없고 하위 모델에선 집니다. 격리된 VM·컨테이너에서 같은 과제로 A/B부터. `DISABLE_TELEMETRY`로 피드백을 끄지 마세요(`feedbackDrafts`가 정확한 스위치). 5.6/6.3 루머로 구독 플랜을 바꾸지 마세요. PQC 전환 일정은 NSA 검토안과 무관하게 유지. 오케스트레이션을 걷어낼 필요는 없고, 핸드오프 스키마만 좁히면 됩니다.

## 시도 후보

1. **핸드오프 스키마 고정:** 오케스트레이터 시스템 프롬프트에 “서브에이전트 지시는 `goal / constraints / acceptance / files` 네 필드만, 사용자에 대한 평가·추측 금지”를 넣고, 서브에이전트 입력을 파일로 남겨 하루치 diff를 보세요.
2. **Freehand A/B(격리 환경):** 컨테이너에서 같은 리포 과제 3개를 Codex CLI vs Freehand(GPT 계열 구독 인증)로 돌려 점수·토큰·시간을 기록. 하위 모델(Qwen4-35B-A3B 로컬)로도 한 번 — 논문대로 역전되는지 확인.
3. **Claude Code 피드백 정책:** 팀이면 managed settings에 `"feedbackDrafts": "quiet"`(또는 `off`). 개인은 `/feedback`으로 쌓인 초안부터 열어 어떤 실패가 기록됐는지 보세요 — 실패 로그로 쓸 만합니다.
4. **안티그래비티 캐시 점검:** 새로 생긴 컨텍스트·쿼터 시각화를 켜고, 오케스트레이터 모드 vs 단일 모델 모드에서 같은 작업의 쿼터 소모를 비교. 모델 전환이 잦으면 단일 모델 + 수동 서브태스크가 쌀 수 있습니다.
5. **로컬 받아쓰기 교체:** Transcribe 2 Nano를 24GB 노트북에서 회의 녹음 10분으로 시험, clean 모드·단어 타임스탬프를 기존 Whisper 계열과 비교.
6. **암호 워크로드 대비:** 보안 감사·CTF에서 프런티어 API에 의존하는 단계(정수론·격자 계산)를 목록화하고, 오픈웨이트·SageMath 등 대체 경로를 미리 확인.
7. **Duet 리셋 만료:** 해당 계정이 있으면 설정 → 사용량에서 12-15 만료 시각 확인.

## 소스 범위

국내: AI 활용·ChatGPT 갤 자동 수집(서울 12-08 07:54, 후보 58, 오류 0) + 12-07 아침 이후 새 글 목록(AI 활용 ~1,840, ChatGPT ~20) 중 72편 본문·댓글. 숫자는 조회·추천·댓글(ChatGPT 갤은 조회·댓글). 해외: 레딧 RSS 0/8(429·404). HN 30시간 점수 60+ 58건. 1차 자료·보도: [Freehand(arXiv 2612.02442)](https://arxiv.org/abs/2612.02442), [microsoft/FreeHand](https://github.com/microsoft/FreeHand), [Claude Code settings — feedbackDrafts](https://code.claude.com/docs/en/settings-reference), [Claude Code data usage](https://code.claude.com/docs/en/data-usage), [SendFeedback 정리(제3자)](https://www.turboai.dev/blog/claude-code-sendfeedback-guide), [HN — feedback](https://news.ycombinator.com/item?id=50788769), [AI타임스 — NSA(로이터 인용)](https://www.aitimes.com/news/articleView.html?idxno=218165), [HN — NSA](https://news.ycombinator.com/item?id=50787397), [IAS — Resolutions](https://www.math.ias.edu/~bhatt/resolutions/index.html), [HN — Lean 증명](https://news.ycombinator.com/item?id=50790089), [Vitalik — What AI math is like](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html), [LessWrong — Pangram 현상금](https://www.lesswrong.com/posts/JgPRrqnRHqENDmTCy/i-spent-usd715-trying-to-claim-the-pangram-bounty-using-the-lesswrong-corpus), [fig.blue — vibecoding in the field](https://fig.blue/posts/they-are-vibecoding-in-the-field/), [matduggan — software free](https://matduggan.com/so-all-software-is-free-as-in-money-now/), [전자신문 — 삼성 4Q D램](https://www.etnews.com/20261207000341), [조선일보 — LG엔솔](https://www.chosun.com/economy/industry-company/2026/12/07/4EZMUTWOWJFM3HYEBB2ZJ3JC2U/), [파이낸셜뉴스 — 10곳 재개](https://www.fnnews.com/news/202612072304052500), [Claude Status](https://status.claude.com/), [Claude Duet 리셋 정리(제3자)](https://digitalmatters.me/artificial-intelligence-ai/claude-limit-resets-december-15/), [서울신문 — AI 채용 평가](https://m.seoul.co.kr/news/plan/Recruitment-War-AgeAI/2026/12/07/20261207001007), [Amodei 답글 — BusinessToday](https://www.businesstoday.in/technology/news/story/judge-anthropic-on-its-actions-researcher-challenges-amodeis-ai-safety-pledge-ceo-calls-it-a-misreading-571587-2026-12-07), [Gemini rate limit 3배 정리(제3자)](https://thespecialtynews.com/article/google-triple-gemini-api-rate-limits-x-reply), [Cohere Transcribe 2](https://cohere.com/blog/transcribe-2), [NYC 학교 — Chalkbeat](https://www.thecityreporter.nyc/2026/12/07/google-classroom-public-schools-mamdani-kamar-s), [AA 리더보드](https://artificialanalysis.ai/leaderboards/models). silent override·memory OFF/AGENTS.md·교육부 공동구독·GPT-6.3 부인·Claude 부계정 정지·Qwen4·Hy4·OpenSSH ML-DSA-87은 12-07에서 다뤄 새 전개만 반영.
