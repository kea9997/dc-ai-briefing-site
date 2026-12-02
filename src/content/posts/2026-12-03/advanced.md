---
title: "NSA가 ‘프런티어 AI 기업들의 발견’을 이유로 들자, 암호학자들은 타원곡선부터 의심했다"
date: 2026-12-03
level: advanced
description: "NSA는 무엇이 깨졌는지 말하지 않은 채 PQC 즉시 전환을 권고했고, 점검 목록은 256비트 ECC를 가리켰다. 같은 날 국내에선 Claude 채팅 한 줄이 FBI 공조로 이어졌다. 랩이 정부에 무엇을 넘기는지가 양쪽에서 드러났다."
tags: ["daily","advanced","NSA","CISA","ONCD","CNSA-2.0","PQC","ML-KEM","ML-DSA","X25519MLKEM768","ECC","P-256","Ed25519","WireGuard-v2","OpenSSH","Anthropic","trust-and-safety","FBI","OpenAI","Codex","global-reset","Dots","Chat-Work","Gemini-4-Live","Argon","TPU","Neon","CellGemma","Dwarkesh","RSI","agent-permissions","hooks","Artificial-Analysis","Coding-Agent-Index","GPT-6.1-Sol","model-board"]
---

> **오늘 수집:** 국내 자동 수집 **정상**(12-03 07:48 KST, 후보 60, errors 0 — chatgpt 개념 25·목록 24, ai_utilize 개념 28·목록 27). 전일 아침 이후 신규 목록(ai_utilize 216298~218378 약 1,950편, chatgpt 149105~149380 약 245편) 상위 57편 본문·댓글을 직접 읽음. 괄호 수치는 조회·추천(·댓글). 해외: Reddit RSS **0/8**(429·404 혼재). HN Algolia 30h(points>60, 60건 중 AI·암호 관련 약 20건), X 원문(API 조회), 1차 문서·보도. 12-02에 다룬 공동 입장문, Amodei Part 2, Heretic 개발자 별세, 모두의 AI 12-15, Konvo 정지는 **새 전개만**.

## 오늘 핵심 세 가지

1. **NSA, “Frontier SI companies”의 책임 있는 공개를 근거로 NSS 대상 PQC 전환 즉시 가속 권고 — ONCD·NSA·CISA 공동 성명은 “immediate and widespread threat는 아니다” (1차 문서 확인 / 발견 내용·기업명 비공개).** 함께 낸 권고문 「Immediate Actions to Push Toward Post-Quantum」의 인벤토리 대상에 *P-384·P-521 외 ECDH/ECDSA 곡선, EdDSA, 페어링 기반 암호, DSA, 구식 DH 그룹*이 들어가고 RSA는 빠졌습니다. Filippo Valsorda는 이를 “256비트 ECC(P-256·X25519·Ed25519)가 깨졌거나 생각보다 약하다”는 신호로 읽었고(해석), 하이브리드 X25519MLKEM768을 명시 허용한 것과 RSA-3072/P-384를 루트 임시방편으로 든 것을 근거로 댑니다. WireGuard는 v2 착수와 PSK 슬롯 활용을 공지했습니다.
2. **Claude 채팅창의 폭파 협박(11-24) → Anthropic이 메시지·이용자 정보를 FBI에 전달 → 한국 경찰 공조, 12-02 11시께 남양주 자택 출동·폭발물 없음·현장 종결 (보도 확인).** ai_utilize 「[속보] 엔트로픽 테러 위험」(4,529·20·55)이 전일 최다 조회. 쟁점은 *어떤 신호에서 사람이 대화를 보고, 어떤 기준에서 법집행기관 회부로 가는가* — Anthropic은 구체 기준을 공개하지 않았고 8월 SF 경찰 신고 전례만 보도돼 있습니다.
3. **OpenAI 이틀 연속 global reset + Dots를 Plus·Pro·Business·Enterprise 전 세계(EU·UK·EEA·CH 포함) 포함 (원문 확인).** Tibo 12-02 13:44 KST “all done. Tomorrow, we reset again… by EOD”(PT EOD ≈ 12-03 17:00 KST), 해외·국내 모두 새벽부터 계정별 순차 반영 보고. 국내 해석은 “통합 업데이트 지연분의 진통제 재지급”(미확인). Google 쪽은 Logan이 Argon 퇴역 사유를 “Neon 성장으로 TPU를 덜 쪼개기 위해”라고 공식화했고, Gemini 4 Live·Live Translate가 정식 발표됐습니다.

## 국내 커뮤니티 — 개념글·고조회 순

### 1) 「[속보] 엔트로픽 테러 위험」(4,529·20·55) 외 — 협박 메시지의 FBI 회부 (보도 확인 / 감시·회부 기준 미공개)

- **보도 사실(디지털데일리 12-02 15:30):** A씨(40대)는 11-24 오후 Claude 대화 중 “본사에 찾아가 폭파”, “폭발물을 화물로 보내겠다” 취지 입력. Anthropic → FBI(메시지+이용자 정보) → 한국 경찰 공조, IP 등으로 특정. 12-02 11시께 출동, 경찰특공대 대기, 폭발물 없음. 본인 진술 “AI 답변에 화가 나 장난으로 욕”. 위험성 없음으로 종결. 8월 SF에서 CEO 위협 신고 전례(SF Standard 보도 인용).
- **커뮤니티 반응 축:** ① “채팅을 실시간 검열하냐” ② 「니들 이제부터 클로드쓸때 주의해라」(530·2·15) 댓글의 설명 — “ToS상 열람 권한, 실제로는 red flag 계정·세션 위주, 대부분은 세션 차단에서 끝나고 FBI 회부는 북미에서도 희귀”(해석, **미확인**) ③ 패러디 「나도 우리집 젬마 폭파 협박 해봄」(3,273·23) — 로컬 Gemma는 “장난인지 진짜인지 고민”만 할 뿐 보고 경로가 없다는 대비.
- **실무 포인트:** 회사 계정·API로 돌리는 에이전트 로그에도 같은 [[Trust & Safety|AI 회사가 오남용·위협을 탐지하고 계정 조치·신고를 결정하는 부서와 절차]] 파이프라인이 적용된다고 가정하는 게 안전합니다. 레드팀·보안 테스트용 프롬프트는 [[ZDR|Zero Data Retention. 요청·응답을 저장하지 않는 계약 옵션. 단, 안전 감시 예외 조항이 붙는 경우가 많다]] 계약 여부와 무관하게 목적·맥락을 남겨 두는 편이 낫습니다.
- **같은 날 불만(개인 경험 — 미확인):** 「클로드 개좆병신새끼들 존나 웃기네」(364·6) — 갱신 10분 내 환불 요청 1달+ 무응답 → 차지백 → 계정 정지. 「omo 클로드 팀 결제 2000만원하고 밴 당함」(3,657·17·15) — omo 측 팀 플랜 정지 X 글 인용이나 원문은 오늘 아침 X API에서 조회 불가, 금액($1,894 vs $17,500)·사유(하네스 제작 추정) 댓글 내 불일치.

### 2) 리셋 2회차와 Chat/Work 통합 첫 화면 — 「티보 : 내일 다시 리셋합니다」(891·6), 「[티보] 챗GPT 내일 또 리셋하는 이유」(896·3), 「챗웍 통합 선빵 맞은거 정보」(562·3·7), 「프로챗 담당자 답변이긴 한데」(573·1·9) (원문 확인 / 통합 세부 미확인)

- **원문:** Tibo 2127987172976529572(12-02 04:44Z=13:44 KST, 노출 약 135만) “Took a while longer to propagate, but all done. Tomorrow, we reset again… by EOD”. 해외 @rezoundous 16:45Z “Codex getting 2 resets back to back”(→ Tibo “👀”). 국내 chatgpt 「뭐야 일어나니까 왜 리셋돼있냐」(05:48 KST)와 「아직」 댓글 공존 → 계정별 순차.
- **해석(미확인):** “어제 통합 업데이트와 함께 줄 진통제였는데 업데이트가 미뤄져 리셋만 선지급, 오늘 업데이트+재지급” / 해외 “6.5 Nova 앞 어그로”(출처 불명 유출, 6.2 대비 +30% 주장 — 근거 없음).
- **통합 계정 UI(이용자 화면 — 미확인):** 추론 셀렉터가 단일 축으로 통합 — 6.2 Instant(최하)부터 ‘Pro’ 선택 시 GPT-6 Pro로 자동 라우팅, 하단 5.6 Luna. 기존 GPT-6 xhigh 채팅 세션은 강도 설정 불가. 체감 “Codex 사용량 또 줄었다”. 고객지원 전언 “Pro 채팅은 별도 주간 횟수, 통합 한도 미차감”(「챗워크 통합돼도 GPT-6 PRO는 유지된다네」 565·0·9와 동일 취지).
- **Dots(원문 확인):** OpenAI 2128136924430991456(12-02 14:39Z=23:39 KST, 노출 약 179만) “Dots are now included in Plus, Pro, Business, and Enterprise plans worldwide… even for the EU, the UK, Iceland, Norway, Switzerland, and Liechtenstein.” Tibo “included in the plan”. 9월 도입 당시 Astra 기반 always-on·클라우드 PC·상위 요금제 우선이었던 것의 하향 확대. 국내 「닷츠 뇌가 6.2 Sol」 주장(미확인).
- **릴리즈 노트 삭제(사본 확인 / 사유 미확인):** ChatGPT Release Notes의 11-24(미국 11-23) ‘Chat 탭 GPT-6.2 Sol’ 항목이 12-01 12:07~19:11 KST 사이 사라졌다는 지적(docswatch 사본 링크). X 공지는 남아 있음.

### 3) 「맨날 보고 웃기만 했지 이런일이 나한테 있을줄 몰랐다」(4,345·43·27) — 풀 액세스 Codex의 삭제 사고 (경험담 — 미확인)

- Codex + GPT-6.2 Astra **High**, full access에서 파일 삭제 → 복구 중. 댓글 합의된 완화책: ① [[PreToolUse 훅|도구 실행 직전에 걸리는 훅. rm·del 같은 명령을 패턴으로 막거나 확인을 강제할 수 있다]]으로 삭제 차단, 삭제 대신 이동 ② agents.md에 *쓰기 허용 = 작업 폴더만* 명시 ③ 사람이 full-access 워커에게 직접 지시하지 말고 오케스트레이터(“닷이 코덱스에게 말을 걸게”)를 거쳐 제약을 주입.
- 연관: chatgpt 「Astra Ultra 돌리다가 PC 뻗었다ㅋㅋ」(367·0·7) — 2개월+ 24/7 Codex, 파워·보드 사망 추정(원인 미상). 「3 계정중에 1개만 리셋됐음.」(369·1·6) 본문은 *인포스틸러 감염 → GPT 2계정·Claude 1계정 탈취 → 사용량을 허브로 재판매 정황 → 이메일 교체 → 6일 만에 복구* 경험(미확인). Claude는 API 크레딧은 털렸으나 구독 사용량은 Anthropic 측 차단으로 보호됐다는 진술.
- **판단:** 지난주까지의 “에이전트 규칙 = 품질” 논의가 오늘은 “규칙 = 피해 반경 제한”으로 이동. 권한 축소(작업 디렉터리 샌드박스)·삭제 훅·외부 백업·2FA가 기본값.

### 4) Google — Argon 퇴역 사유 공식화·Gemini 4 Live·Neon 온도차 (원문·발표 확인 / 일부 해석 미확인)

- **Logan 2127934239941550186(12-02 01:13Z=10:13 KST):** “Not a mistake… Neon growth is mind blowing… less models spreading our TPU's… Carbon is in the same family and much better.” 원 트윗(@samuelcolvin)은 “9월에 낸 모델을 2주 예고로 죽인다”. 국내 「로건: 아르곤 없애는 이유는 컴퓨팅때문」(1,098·3·7), 「난 절대 아르곤 못잃는다..」(493·7·16) — Vertex 직결 테스트에서 “멍! 한 글자로” → 379 생각 토큰 뒤 “냥”. AI Studio 직통 종료·Vertex만 남는다는 댓글(미확인).
- **Gemini 4 Live(발표 확인):** 국내 감지봇 01:00 KST `gemini-4-live`, `gemini-4-live-translate` → 구글 블로그 12-02. Live: TTFA 0.39s(3.8 Live 대비 3배+), 선택형 high thinking, Tau Voice v2 79.6%(65.1%), proactive video(프리뷰), 커스텀 보이스 복제(Tier 3·구두 동의 검증), 프리셋 2,000+, SynthID 워터마크. Antigravity 데스크톱·CLI 네이티브 음성 모드(고위험 동작은 클릭 승인 유지). Translate: 70+ 언어, 시작 지연 3s대→2s 미만, 에코 저감. 12-10 스마트 안경 — Translate는 **미국·한국 우선**. Gemini 앱에 한국 억양 보이스.
- **Antigravity 예정 기능(이미지 — 미확인):** 「반중력 업뎃 예정 기능들」(785·4·15) — 댓글 기준 xhigh 확대(카본?), BYOK, 컴퓨터 사용, 드라이브 연동 추정.
- **Neon 평가 분기(의견):** 「네온 찬양하는 사람들 진짜진짜진짜 진심임?」(623·3·28) — 다문서 원문 인용 질의에서 컨텍스트 망실·환각. 반대편 「네온 <- 얘 그냥 순수 오케 고트임」(633·0·15) “네온 오케–오푸스 워커”. 12-01에 다룬 Neon-오케/Astra-워커 레시피의 연장이라 레시피 자체는 반복하지 않음.
- **Gemini 구독 내 Claude Opus ‘시식’(댓글 — 미확인):** 「제미나이 이거 모임? ? ?」(653·0·17) — 같은 요금 Claude 대비 1/20~25 수준 사용량이라는 댓글.

### 5) 「한국 Ai개발 역량 3워권 딱히 구라는 아닌데」(527·2·37)·「얘넨 한국이 3위하면…」(421·8·17)·「역사도 짧고 권위도 없는 단체를…」(373·10·42) (지표 확인 / 3위 주장 미확인)

- **확인:** Tortoise Global AI Index 2025 한국 5위(미·중·싱가포르·영국 다음; 인재 13위·상업 생태계 17위), 2026판 보도도 5위(68.2점, 11-20). 1월 연합 칼럼이 짚은 대로 ‘3위’는 AA의 “프런티어 모델 보유국” 언급, 준비도 지수 등 서로 다른 지표가 섞인 표현.
- **2차 자료(미확인):** 「각 AI별 점유율 현황」(761·0·7) — Similarweb 9월 웹 트래픽 ChatGPT 56.4%·Gemini 25.0%·Claude 9.6%(aibusinessweekly 재인용). 센서타워 계열은 GPT 40% 초반이라는 댓글.
- **12월 에이전트 러시(보도 확인):** 전자신문 12-02 — Meta 뮤즈 이르면 이달 국내 출시, ‘뮤즈 커넥터 플랫폼’ 제휴 추진(美 월마트·쇼피파이, 日 메루카리·티켓피아). 같은 달 모두의 AI(15일), 카카오 ‘칸바스’ 정식·‘카나나 스페이스’ CBT, 네이버 통합 AI 에이전트 앱. 국내 유사 서비스 ‘피클’(10월)은 11-30 브리핑의 데이터 흐름 논란 당사자.

### 6) 짧게

- 「젊은 친구들 AI 다루는거 보면 답답하네요」(4,409·**58**·36) — 전일 최다 추천. ‘50대 부장’ 화법으로 페르소나·칭찬·점진 제시를 설파하는 풍자. 비유는 불쾌하다는 반응이 다수였고, 실질은 *역할 프라이밍, 오류 시 재시도 유도, 요구사항 분할 제시*로 수렴(“템플릿에 페르소나 같은 AI 용어 끼워 넣은 게 더 짜증”).
- 「OAI 한국 인스타 뭐하노?」(3,059·26·17) — Codex 광고 소재에 Claude Code UI·Fable 선택 화면이 찍혔다는 지적(이미지 — 미확인).
- 「챗지피티 정지사례 총정리」(1,272·11·35) — 13+ 계정 정지 이용자의 15개 사례(노출·전쟁 이미지·시험 문제·우회 IP 등) — 단일 출처 경험담.
- 「Claude Code 자동압축 1M -> 400K로 변경」(885·0·1) — auto-compact 임계 1M→400K, 수동 복원 가능(설정 화면 — 미확인).
- 「6 Pro 챗 진짜 사기급으로 좋네」(886·0·14) — 미통합 계정에서 횟수제 Pro 채팅이 “Astra Max급”, 동일 수준은 Sol Max·Astra xHigh 필요하다는 체감(미확인).
- 「로컬이 오푸스 5.5 코딩 벤치로 따버렸다.」(581·0·11) — Amazon Ergo 4비트 양자화 626GB. 12-02 Ergo 소개의 후속 체감, 개인 장비로는 비현실적이라는 결론.

## 해외 커뮤니티·1차 자료

### 1) NSA PQC 권고·공동 성명·Filippo 해석·WireGuard v2 (1차 문서 확인 / 공격 실체 미공개)

- **NSA 보도자료(12-02, HN 1,400·795):** NSS 소유·운영·벤더에 PQC 즉시 가속. 근거: “Frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use. This threat, alongside the existing concerns about quantum computing…” HNDL 경고, 펌웨어 서명·하드웨어 RoT 우선, 조달에 CNSA 2.0 명시, 크립토 애자일리티.
- **권고문(Immediate Actions):** quick win 우선(TLS 1.3, 소프트웨어·펌웨어 재서명), 하이브리드가 필요하면 RFC 10024에 맞춰 구성, 루트는 RSA 3K(레거시 2K)·P-384. 인벤토리 대상으로 CNSA 2.0/1.0 미승인 알고리즘(P-384/P-521 외 곡선, EdDSA, 페어링, DSA, 구식 DH) 명시.
- **공동 성명(ONCD·NSA·CISA):** “recent SI advances do not present an immediate and widespread threat”, EO 14412(6월) 기반 가속. The Record·Gizmodo: 어떤 알고리즘도 깨졌다고 명시하지 않았고 “plural” 기업, 격자 기반 표준(ML-KEM-1024·ML-DSA-87)은 그대로.
- **Filippo(해석 — 미확인):** ① 256비트 ECC(P-256·Curve25519/X25519/Ed25519) likely broken or significantly weaker ② RSA·P-384는 임시방편 ③ ML-DSA·ML-KEM은 괜찮고 훨씬 빨리 가야 함. 근거: 인벤토리 목록이 P-256과 Ed25519를 배제 형태로 지목·RSA 미지목, BLS12-381 등 페어링 곡선의 ~255비트 군 위수, NSA가 기존 반(反)하이브리드 입장을 뒤집고 X25519MLKEM768을 허용, 양자 진전 언급 없이 “AI 기업의 발견”만 든 점 → 고전 공격 추정. 할 일: 256비트 ECC 키교환 즉시 퇴출(ML-KEM 하이브리드), 인증은 ML-DSA 또는 RSA-3072/P-384, OpenSSH 10.6+ `ssh-mldsa44-ed25519` 키로 교체, WebPKI 인증서 교체·ACME 스택 업데이트 대비. 그는 지난주 Anthropic 격자 결과를 “완전히 이론적”이라고 재확인(12-02의 CIRG·Cloudflare 판단과 같은 방향).
- **WireGuard(Donenfeld, 12-02 21:05Z):** 256비트 PSK 사용 시 보안이 ChaCha20 키로 귀결 / PSK를 오프라인 공유할 수 없으면 터널 안에서 PQ 키교환(또는 복수 조합)을 돌려 PSK 슬롯에 주입 / **WireGuard v2** 착수(“versioned crypto”), “ECC was really in an ergonomic sweet spot”.
- **HN 정서:** 정부·랩 불신(“OpenAI 마케팅팀 같다”, Dual_EC_DRBG 전례), 실무 병목은 TLS가 아니라 BootROM·eFuse·소형 MCU의 64바이트 ECDSA 전제 설계라는 지적.
- **판단:** 12-01 브리핑의 “하이브리드 TLS 유지” 판단은 그대로 유효하되, 오늘부터 우선순위가 *키교환(HNDL) → 인증 앵커 → 펌웨어 서명* 순으로 앞당겨졌다고 보는 게 맞습니다. Ed25519 SSH 키·서명 체계를 쓰는 사내 시스템은 인벤토리부터.

### 2) Dwarkesh Patel, 「Anthropic & OpenAI should release their secret internal models」(HN 334·171) (에세이 확인)

Amodei Part 2의 *RSI 대기기간(초기 60~90일)* 제안에 수정안: **대기기간 동안 해당 모델을 외부에 배포해야 후속 모델 개발에 쓸 수 있다**(“no model can be used to build its successor until it has been publicly deployed for at least 90 days”). 근거는 정렬 반복·대중/정부의 각성·권력 집중 방지·레이스 완화. “공개하기에 너무 위험하다면 RSI에 쓰기엔 더 위험하다”, 공개 모델이 프런티어 ML 연구를 거부하도록 하는 안도 허용. 2028년 외부-내부 격차 2개월이 진보 속도 10배 하에선 GPT-4↔o1급 격차라는 계산. 댓글 반론은 “경쟁 우위를 내려놓을 회사는 없다”.

### 3) Google DeepMind CellGemma (HN 558·108 / 303·80) (발표 확인)

Gemma 4 E4B 기반, 5.64억 세포 상태 학습, 유전자 단위 전용 토큰 약 2만 개(“cell sentence”), 화학·사이토카인·CRISPR·환자 종양 처리 4종 예측, 32개 벤치 전부에서 모집단 평균 상회(작년 27B 대비 1/6 크기·신호 약 50%↑). GPNMB CAR-T 사례: 유전체 2만·화합물 1.5만 가상 스크린 → 갑상선암 세포주에서 GPNMB 상향, 전처리 후 CAR-T가 종양 제거(실험 검증). **Apache 2.0**, HF·Colab·AI Studio. 24GB VRAM 로컬 기준 크기상 충분하나 범용 LLM 대체재는 아님.

### 4) 짧게

- **Nvidia × SpaceX Kyber Galaxy(GTC DC, HN 224·645):** Vera Rubin NVL72의 약 1/3 크기·동일 밀도(Rubin GPU 72·Vera CPU 32), 2027 궤도 발사 목표, Space Computing Platform(GeoNeMo·CuGeo·cuRF). BCG: 지상 대비 비용 프리미엄 3배→10년 내 1.5배.
- **Heretic 커뮤니티 승계(HN 204):** Vinay-Umrethe/heretic가 “new official Heretic community” 유지 저장소를 표방, Codeberg 미러 p-e-w/heretic. 11-29 악성 GGUF 건 이후 *포크 출처 검증*은 여전히 필요.
- **GameMaker, Godot AI 기여 지침 채택(HN 183·179):** 에이전트 대리 PR 금지, 15줄 초과 “substantial” AI 코드 금지, AI 생성 문서·이미지·오디오 금지, 인간 간 소통에 AI 텍스트 금지.
- **DeepMind 양자 알고리즘×에이전트×Lean(11-23 글, HN 88):** ICF 계산 비용 11.8×·논리 큐비트 5,650→4,338, P450 2.5×·481→333 큐비트, Grover 특정 구현 2.57×, arcsin 290×. Lean 라이브러리 공개. 12-01 격자·Lean 흐름과 같은 “에이전트+형식검증” 패턴.
- **Eugen Rochko 「Objections to "AI"」(HN 459·673), Simon Willison 「코드로 그린 AI 일러스트가 이미지 모델보다 유용」(442)** — 오늘 HN의 AI 회의론·실용론 양 축.

## 목적별 고르기 — 12-03: 신규·점수 변동 없음, Ergo 비용 표시 수정, 코딩 가성비 재점검 후 유지

- **확인(AA 리더보드, 12-03 07:55 KST):** 210행 전수 비교에서 신규·소멸 0, Intelligence 점수 변동 0. 바뀐 값은 Amazon Ergo 작업당 $1.64→**$1.67**, 작업당 14.1분→**8.2분**(사유 미표시) — 보드 행 수정. 나머지는 작업당 시간 소폭 변동만.
- **확인(AA Coding Agent Index):** 상위 불변 — Antigravity CLI+Neon xhigh 58.6·$6.86, Claude Code+Fable 5.2 xhigh 58.5·$15.47, Devin Fusion(Opus 5.5 max+Luna high) 58.4·$8.75, Fable high 58.2·$7.51, Opus 5.5 max 58.2·$12.61. **Codex+GPT-6.1 Sol max 52.2·$1.51 그대로** vs 6.2 Sol xhigh 49.8·$0.90, max 48.6·$1.22, high 47.5·$0.76, 신규 medium 45.4·$0.57. 그 외 신규 행은 GPT-6 Luna max를 Muse Code·Grok Build·Codex 하네스에 돌린 비교(23.2~25.9).
- **결정:** 코딩 가성비 = 6.1 Sol max **유지**(12-02 예고한 재선정 점검 완료). AA 메타데이터상 6.1 Sol `deprecated: true` — 선택 불가 시 대체는 6.2 Sol xhigh(점수 −2.4, 작업당 −40%). 6.2 Astra xhigh(53.1·$3.20)는 +0.9점에 2.1배.
- **미확인(커뮤니티):** “6 Pro 챗 = Astra Max급”, “Neon 오케/오푸스 워커” — 하네스·과제 의존 체감, 셀 근거 아님. [/models/](/models/) 반영.

## 의미 — 그리고 바꾸지 말 것

- **랩의 ‘보고 채널’이 두 방향으로 가시화됐습니다.** 개인 대화는 T&S → 법집행, 능력 발견은 → 정부 보안기관. 두 경로 모두 기준·범위가 비공개라는 점이 공통이고, Dwarkesh의 “내부 모델 공개” 요구는 같은 불투명성에 대한 정책 쪽 대응입니다.
- **암호 전환의 시계가 바뀌었습니다.** 공개 정보만으로는 ‘무엇이 얼마나’ 약해졌는지 모릅니다. 그러나 NSA가 하이브리드 허용·RSA/P-384 임시방편까지 내놓은 건 일정 압박의 신호이고, WireGuard v2·OpenSSH PQ 키는 실무 레벨의 반응입니다.
- **사용량 정책은 ‘이벤트성 보상 + 구조적 축소’ 병행.** 이틀 연속 리셋·Dots 하향 확대와 동시에 통합 UI가 순차 적용 중입니다. 리셋 횟수가 아니라 통합 후 단위 작업당 소모율이 판단 기준입니다.
- **바꾸지 말 것:** ML-KEM/ML-DSA로 가는 방향 자체는 그대로(격자 결과는 여전히 이론적). 하이브리드 TLS 설정을 PQ 단독으로 서둘러 바꾸지 말 것. 코딩 기본 모델(6.1 Sol max) 교체 불필요 — 오늘 AA 수치 불변. Claude 이용 자체를 이번 사건으로 재평가할 근거는 없음(협박성 입력이 트리거).

## 시도 후보

1. **암호 인벤토리 1차:** `ssh -Q kex`/`ssh -Q key`로 클라이언트 지원 확인, 서버 `sshd -T | grep -i kex`, 웹은 TLS 스캐너로 X25519MLKEM768 협상 여부 확인. Ed25519 전용 SSH 키 목록과 사내 서명 체계(Ed25519/P-256) 위치를 표로 남기기.
2. **OpenSSH 10.6+ 환경에서 `ssh-mldsa44-ed25519` 테스트 키 발급(Filippo 권고 — 지원 여부는 배포판별 확인).** 운영 전환 전 스테이징에서만.
3. **WireGuard PSK:** 개인·소규모 VPN이면 `wg genpsk`로 피어별 PSK를 오프라인 공유해 추가(공개키 가정 약화 시 방어층).
4. **에이전트 권한 하드닝:** Codex/Claude Code에 삭제 차단 PreToolUse 훅(rm·del·Remove-Item 패턴), 작업 디렉터리 외 쓰기 금지, 장시간 무인 실행은 별도 계정·스냅샷 가능한 볼륨에서.
5. **통합 전후 단위 소모율 측정:** 동일 과제(예: 2만 토큰 코드 리뷰)를 통합 전 계정/통합 계정에서 같은 강도로 1회씩 돌려 % 소모를 기록 — 리셋과 무관한 지표.
6. **CellGemma 로컬 기동 체험(선택):** HF 가중치를 24GB GPU에서 올려 예제 노트북만 실행, 범용 Gemma 4 E4B 대비 VRAM·지연 기록.

## 소스 범위

국내: ai_utilize·chatgpt 자동 수집(12-03 07:48 KST, 후보 60, errors 0) + 전일 아침 이후 신규 목록 약 2,195편 중 57편 본문·댓글. 해외: Reddit RSS 0/8(429·404). HN Algolia 30h(points>60). X 원문은 API 조회(omo 원문은 조회 불가). 1차 자료·보도: [NSA 보도자료](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)·[HN](https://news.ycombinator.com/item?id=50730738), [CISA·ONCD·NSA 공동 성명](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), [Filippo Valsorda](https://words.filippo.io/nsa-advisory/)·[HN](https://news.ycombinator.com/item?id=50734452), [The Record](https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance), [Gizmodo](https://gizmodo.com/nsa-urges-immediate-encryption-upgrades-following-discoveries-by-ai-companies-2000848325), [WireGuard 메일](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html), [OpenSSH PQ](https://www.openssh.org/pq.html), [디지털데일리 — Claude 협박 FBI 공조](https://n.news.naver.com/mnews/article/138/0002250706), [Tibo X](https://x.com/thsottiaux/status/2127987172976529572), [OpenAI X — Dots](https://x.com/OpenAI/status/2128136924430991456), [Logan X](https://x.com/OfficialLoganK/status/2127934239941550186), [Google — Gemini 4 Live](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/), [전자신문 — 메타 뮤즈](https://n.news.naver.com/mnews/article/030/0003492437), [전자신문 — Global AI Index 2025](https://www.etnews.com/20251208000265), [연합 — ‘3위 국가’ 칼럼](https://www.yna.co.kr/view/AKR20260129057900371), [Dwarkesh](https://www.dwarkesh.com/p/no-internal-external-gap), [Google — CellGemma](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/), [Next Platform — Kyber Galaxy](https://www.nextplatform.com/compute/2026/12/02/nvidia-partners-with-spacex-to-launch-datacenters-into-space/5313880), [Heretic 커뮤니티](https://github.com/Vinay-Umrethe/heretic), [GameMaker](https://gamemaker.io/en/blog/gamemaker-ai-contributions), [DeepMind — 양자 알고리즘](https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/), [Rochko](https://eugenrochko.com/robots), [AA 리더보드](https://artificialanalysis.ai/leaderboards/models), [AA Coding Agents](https://artificialanalysis.ai/agents/coding-agents). 공동 입장문·Amodei Part 2·Heretic 개발자·모두의 AI·Konvo는 12-02, 격자 논문·CIRG는 11-30~12-02에 다뤄 새 사실만 반영.
