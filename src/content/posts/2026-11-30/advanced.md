---
title: "MIT 워크숍 일정표에서 ‘Anthropic 결과 이해하기’가 지워졌고, 암호학자 21명은 사고 대응 조직부터 만들었다"
date: 2026-11-30
level: advanced
description: "격자 암호 해독에서 ‘이론적 진전’이 나왔다는 정황은 짙어졌지만, 공개된 건 일정표 한 줄과 빈 성명란뿐이다. 같은 날 국내에선 에이전트 앱의 데이터 흐름을 APK로 뜯은 글이 이번 주 최다 추천을 받았고, ChatGPT·Antigravity는 한도 소진을 ‘품질 저하 배너’와 ‘4배 가중치’로 드러냈다. 보이지 않던 비용이 표면으로 올라온 하루."
tags: ["daily","advanced","Anthropic","cryptanalysis","lattice","RSA","ML-KEM","CIRG","Lattice-Frontier-Workshop","Scott-Aaronson","Pickle","AI-agent","APK-analysis","PCI-DSS","TEE","prompt-injection","Character.AI","bankruptcy","infostealer","TrojanMaxxing","VLM-backdoor","ChatGPT","GPT-6.2","Responses-API","prompt-caching","Antigravity","quota","banked-reset","Google-account-ban","Claude-Haiku-5.6","Opus-Next","Gemini-Krypton","model-board"]
---

> **수집:** 국내 자동 수집 **정상**(11-30 07:47 KST, 후보 60, errors 0 — chatgpt 개념 25·목록 24, ai_utilize 개념 28·목록 26). 추가로 전일 아침 이후 신규 목록(ai_utilize 1~54p ≈1,580편, chatgpt 1~6p ≈160편)을 받아 조회·추천·댓글 상위 약 45편 본문·댓글을 직접 읽음. 해외: Reddit RSS **0/8**(429×7, 404×1) — 레딧 반응 없음. HN Algolia 36h(points≥50, 약 75건 중 AI 관련 ≈15건), X 원문(Curran·Vaikuntanathan·Musk·Mohan·lyra·legit), CIRG 사이트, Aaronson 블로그, OpenAI 개발자 문서, GitHub 이슈(antigravity-cli #1890), ExpressVPN 보고서, 국내 보도(이데일리·한국경제·지디넷·연합)로 교차. 11-26에 다룬 Google cogentic 인수분해 상한·VP≠VNP, 11-29의 사보타주 실험·GGUF RAT·Chat-Work 발표는 새 전개만.

## 오늘 핵심 세 가지

1. **Anthropic 암호 해독 ‘결과’ — 정황은 3개, 공개 원문은 0개 (정황 확인 / 결과 내용 미확인).** ① 11-17 MIT CSAIL 초청제 Lattice Frontier Workshop 2일 차 일정에 있던 30분 패널 “Understanding the Anthropic results”가 “Discussion”으로 바뀜(Curran 주장, 스크린숏 기반). ② 21인 [[CIRG|Cryptography Incident Review Group. 암호 해독 성과의 공개 방식·피해자 소통·복원력 계획을 조언하겠다는 신생 암호학자 그룹]]가 사이트를 열었고 성명란은 “Forthcoming statement”. ③ Aaronson: “이론적 암호 해독의 큰 성과가 곧 발표되지만 **현재 배포된 암호에 임박한 위험은 아니다**.” 반면 “2048비트 RSA 해독”은 근거 없는 소문 단계(Musk “몇몇에게 들었다”).
2. **에이전트 앱의 데이터 표면 — 국내 최다 추천 글이 APK를 뜯었다 (분석은 작성자 주장 — 미확인 / 규정·보도는 확인).** 「AI 비서 피.클 민원 넣었다.」(5,398·63·28): 주소록 동기화 시 비사용자 연락처 업로드, 채팅 본문·첨부 원본 업로드, 연결 계정 내용의 메모리·작업 로그 잔존, **CVC를 등록 시 받아 다음 결제에 복호화해 재사용하는 ‘카드 금고’**. PCI DSS는 승인 후 [[SAD|Sensitive Authentication Data. CVC·PIN 등 민감 인증 데이터]] 저장을 암호화 여부와 무관하게 금지한다. 같은 주 미국에선 Character.AI 2,100만 계정 대화가 파산 자산으로 12-01 경매.
3. **한도 소진이 UI로 올라왔다 (현상 확인 / 원인·의도 미확인).** ChatGPT: Thinking 한도 소진 시 “Capabilities reduced until tomorrow at 7:27 PM. Responses may have lower quality.” 배너(Pro 목격 포함, OpenAI 무설명). Antigravity CLI: 1.5.17부터 `--agent`(커스텀 에이전트) 경로가 **정확히 4.00×** 할당량을 소모한다는 재현 보고(1.5.19·1.5.20 재현, 이슈는 closed·공식 설명 미확인), 한편 1.5.20 banked reset은 잔여 20% 미만에서 해제·100% 충전·주간 일정 불변. OpenAI는 6.2 문서에 prefix 편집 시 reasoning item 폐기·`instructions` 위치 변경을 명시 — 캐시·품질 저하의 ‘보이지 않는 원인’이 문서화됐다.

## 국내 커뮤니티 — 개념글·고조회 순

### 1) 「AI 비서 피.클 민원 넣었다.」(5,398·63·28, 고정닉 추천 38) (작성자 주장 — 미확인 / 규정·보도 확인)

**주장된 데이터 흐름(안드로이드 1.1.20 APK 정적 분석).**
- 주소록 동기화 ON → 연락처별 `name`·`phone`을 묶어 전송하는 코드 경로. 동의 주체는 사용자 1인이지만 데이터 주체는 비사용자 다수.
- 채팅 `text`가 서버 요청 본문에 포함, 선택 첨부는 **파일 내용 별도 업로드** + 채팅에 `attachments` 참조값. 계약서 하나로 제3자 PII·거래 조건이 대화 컨텍스트에 결합.
- 연결 계정(메일 등)은 폭넓은 읽기 → 채팅·메모리·작업 기록에 잔존 가능. 예약 확인 1회가 위치·일정 그래프로 축적.
- **카드 금고:** 등록 시 CVC 수집 → 저장 → 이후 결제 때 복호화해 결제창에 주입한다는 코드 주석/문구. 작성자 논지: “암호화돼 있어도 복호화 권한이 탈취되면 다음 결제에 악용.”

**규정 측면(확인).** PCI DSS v4.x 요구사항 3.3.1은 승인 후 SAD(CVC2/CVV2 포함) 보관을 **암호화 여부와 무관하게** 금지합니다(발급사 등 예외 제외). 작성자는 PCI SSC 공식 해설에 ‘고객 대신 식당 예약·티켓 구매 서비스’ 예시가 있다고 인용했습니다. 해석이 갈릴 여지는 ‘결제창 자동 입력’이 가맹점/PSP 측 저장인지, 사용자 단말 보관인지 — 이 차이를 APK만으로는 판정하기 어렵습니다. **즉 “그 구조면 위반”은 확인, “그 구조다”는 미확인.**

**회사·보도(확인).** 피클(Pickle, Inc., YC W25, 공개 인원 6명·엔지니어 3명): 10-14 iOS 초대 베타 → 국내 MAU 약 40만(회사 답변, 이데일리 11-25), WAU 28.7만(모바일인덱스, 11-16~22). 범용 모델은 외부 파트너, 에이전트·메모리·클라우드 브라우저·전화 에이전트는 자체 개발. 한국경제: 비밀번호·카드번호는 **TEE**에서 처리해 운영자도 열람 불가하도록 설계. 대표 공개: 11-08~12 일부 계정에 500회+ 자동화 [[프롬프트 인젝션|외부 콘텐츠에 숨긴 지시로 에이전트의 원래 규칙을 무력화하는 공격]] 시도(최대 44초당 1회), 유출 없음. 지디넷: 사용자 미검토 메일 발송·일정 변경 사례, 카카오톡 연동 1일 만에 중단(카카오는 “PC 카톡 ID/PW 위임과 같은 구조”로 진단). 연합: 네이버·통신 3사는 위임 확인 불가를 이유로 에이전트 대리 상담 제한, 과기정통부 “AI 기본법에서 에이전트 법적 정의 검토”. 12-15 정부 ‘모두의 AI’ 시작을 앞둔 시점.

**읽을 포인트.** TEE 주장과 APK의 ‘복호화 후 결제창 주입’ 묘사는 양립 가능합니다(TEE 안에서 복호화 → 클라우드 브라우저에 주입). 그래도 PCI 관점에선 **보관 자체**가 쟁점이고, 클라우드 브라우저가 프롬프트 인젝션에 노출된 상태에서 결제 폼에 SAD를 주입하는 구조는 위협 모델상 가장 비싼 경로입니다. 주소록 업로드는 국내 개인정보보호법상 제3자 정보 수집 근거 문제로 이어질 수 있습니다(법적 판단은 미확인).

### 2) ChatGPT 갤 — 통합 A/B 설, 6.2 품질 진동 (체감 — 미확인)

- 「걍 지피티 그만쓰는게나을듯」(1,210·19·6) — “대체재(Claude)가 있으니 이탈이 최선의 항의.” 댓글: “6.2 이후 고의적 지능 퇴화”, “Claude도 사보타주로 욕먹는 중.”
- 「챗통합도 AB테스트중인듯하니 너무 걱정하진 마라」(702·12·14) — **A형**: 워크 기능 왕복 시에도 챗 연속성(기억·페르소나) 유지 / **B형**: 챗 피커에 Sol이 있어도 ‘워크 맛’. 작성자 추가 설명: B형이 먼저(Instant만) → 반발로 Sol 추가 → 여전히 반응 나빠 A형 병행. 출처는 레딧 피드백으로 추정, **OpenAI 확인 없음.**
- 「지금 ai들 사용량 통합하는 이유」(848·9·3) — 데이터센터 부족·적자 → 통합+성능 저하 불가피론. 댓글 반박: “실제로 토큰 태우는 건 무료 사용자·하드 코딩 사용자, 채팅 자체는 토큰을 많이 안 쓴다.”
- 「6.2 챗이랑 워크 6.2 아스트라 글쓰기 비교」(538·3·9) — 동일 프롬프트·high 설정에서 워크 쪽이 톤 다운·설정 무시·캐릭터 까칠해짐. “밝음은 말투라 조정되지만 워크의 정합성·절차성은 제어 안 됨”이라는 댓글이 정확한 관찰에 가깝습니다(미확인).
- 「애들아 5.6sol 예정종료일 나만사라짐??」(396·2·5) — 12-23 retirement notice가 일부 계정에서 사라졌다는 보고. 댓글: “원래 생겼다 사라졌다 함, 일정은 변동 없음.” **종료 일정 변경 공지는 없습니다.**
- 「뭔가 기분 탓이 아니라 plus 취소하니까 전보다 못해지던데」(432·0·20) — 무료 등급 체감 하락. 위 배너 현상과 같은 맥락일 가능성(미확인).

### 3) 「오픈AI가 배포한 6.2 긴급 처방 프롬프트」(708·1·8) — 공식 문서 확인

OpenAI 개발자 문서 ‘Using GPT-6.2’를 직접 대조했습니다. 갤러리에 퍼진 두 문단은 원문의 **Task completion**(“Only stop to clarify … significant change in task scope, concretely blocked, a decision the user needs to resolve, or before irreversible or destructive actions”)과 **Writing style**(“Write the final answer … anew for the intended reader. Do not carry over working shorthand, jargon, or abbreviations from your reasoning, tool calls, or instructions to subagents”)의 요약이 맞습니다. 국내 댓글 “문서에 있는 거 골라 기본 방침으로 넣으니 확실히 다르다”는 개인 후기(미확인).

같은 문서에서 커뮤니티가 놓친, 실무에 더 중요한 변경:
- **Prefix edits:** 6.2부터 Responses API는 대화 이력 중간 편집, 일부 모델 변경(다운그레이드 포함), end user/organization 변경 시 **reasoning item을 버립니다.** 그러면 품질이 떨어지고 이전 작업을 반복하느라 토큰을 더 씁니다. 설정을 바꿀 때 prefix를 그대로 두라는 권고.
- **`instructions` 위치:** 6.2부터 top-level `instructions`가 `input` **뒤에** 붙습니다. 재사용 지시를 캐시 대상으로 만들려면 `input` 첫 항목의 `developer` 메시지로 옮길 것.
- **Flex 미지원** — 대신 background mode(공개 베타) 2시간·8시간 할인 완료 창. `temperature`·`top_p`·`top_logprobs` 제거, `prompt_cache_retention` → `prompt_cache_options.ttl: "30m"`.

→ “6.2가 대화 중간에 갑자기 멍청해진다”는 체감 일부는 **클라이언트가 이력을 편집·모델을 바꾸며 reasoning item이 날아가는** 경로로 설명될 수 있습니다(가설 — 미확인, ChatGPT 앱 내부 동작은 비공개).

### 4) 구글 — 정지 공포, 리셋권, 4배 가중치 (현상 확인 / 정책 의도 미확인)

- 「반중력 뱅크드 리셋 리라피셜 떴다」(962·4·19) — lyra(@lyraxana): “Antigravity CLI v1.5.20에서 banked reset은 **잔여 20% 미만**에서 해제, **100% 충전**, **주간 일정 불변**.”(1.5.18에서 만료 시각·임계값과 함께 처음 등장) 댓글은 Codex(10% 미만 해제로 알려짐)와 비교하며 환영. 11-27 Codex banked reset과 비교 대상.
- 「반중력 8월부터 물려썻고 2개월만에 Oauth 정지후」(567·0·14) — 부계정 15개, VPS 2대+노트북+PC+폰, ACP 연결·CLI 출력 스크래핑으로 연속 정지. Vertex API 계정은 복구, Antigravity는 미복구. 댓글 진단 “사용 패턴보다 부계정이라서.”
- 「제미나이 공홈에서 쓰지 말라고??」(549·0·16) — 정지 공포가 공식 웹 사용 회피로 번짐. 댓글: “웹 Task는 실사용 가능해짐, PC는 Antigravity·폰은 웹 Task.”
- 「제미나이4 네온 진짜 개좋네」(794·1·13) — 앱 바이너리의 어셈블리 로직 분석에서 6.2 Sol·6.1 Sol·Fable 5.2·Opus 5.5가 못 낸 결과를 Neon이 정리했다는 후기. 6.x Sol은 “기술적으로 정리하고도 ‘증거라 할 수 없다’로 결론”, Claude는 “더 열심히는 못 하겠다”로 중단했다는 묘사(개인 경험 — 미확인, 대상 앱 약관 문제는 별개).
- 「와 코딩에이전트들 성능 신경쓰는 회사가 하나도 없네」(978·0·22) — 멀티세션 시 에이전트 GUI가 느려지는 문제. Electron/Node 런타임 vs Rust 이식 논쟁으로 번졌고, “Pi의 Rust 포팅이 생태계 흡수에 실패한 걸 보면 런타임 언어보다 ROI”라는 반론이 우세.

### 5) 짧게

- 「지금 바코에서 꽤 전위적인 개념」(721·3·21) — ‘AOS(에이전트 운영체제)·AUX(에이전트 UX)’: MCP·스킬을 커널처럼 묶어 검증 규약이 다음 경로를 강제하는 구조. “하네스+스킬 = 책 100권과 100계명, AOS = 바탕화면 아이콘 있는 노트북” 비유. 상태 기계 기반 스킬 라우팅의 재발견에 가깝습니다(아이디어 — 미확인).
- 「orca, paseo 같은 툴 공개 하려고 하는데」(730·6·23) — 여러 CLI 에이전트를 헤드리스로 묶는 GUI·원격 웹·모바일 클라이언트. 댓글: “기존 툴 대비 차별점이 핵심.”
- 「AI로 소설써서 출간해봄」(536·1·26) — ChatGPT 집필 → Claude·Gemini 평론 → 재퇴고 루프. “두 AI가 좋다고 한 초안도 재미없었다. ‘분량 축소’가 아니라 ‘문답 유지·중복 해설 제거’가 맞는 지시였다.” 모델 평론이 구조는 잡지만 상황의 어이없음(유머)은 놓친다는 관찰.
- 「23만원 태우고 조회수 956」(496·0·19)·「AI 숏드라마 이거 돈벌 수 있는거맞나」(535·0·26) — 6분 1화 ≈4,000크레딧(재생성 3,000). 한계 비용 대부분이 재생성.
- 「슬롯바운드는 내가 관심있어서 분석해봤는데」(668·1·51) — ‘AI 딸깍으로 만든 게임’ 마케팅 논쟁. “AI 개발 서사가 기사·어그로에 유리해 일부러 강조하는 경향”이라는 해석(미확인).
- 「아으 요즘 커뮤나 SNS에 Ai글 존나 많네」(394·5·13) — Claude 문체 피로. 위 OpenAI 문서의 ‘청자용으로 새로 써라’와 같은 문제의식.
- 「앤트로픽은 LLM 관련 성능을 의도적으로 낮췄다」 — 11-29 브리핑 당시 2,149에서 5,441·26으로 계속 상승. 새 사실 추가는 없음.
- 약관·법 위반 주의: ASUS 노트북 SN 도용으로 Google AI Pro 3개월 받기(중국 SNS 소개, 1,156), 학생 인증 서류 위조(629). 도용·위조는 다루지 않습니다.

## 해외 커뮤니티·1차 자료

### 1) Lattice Frontier → CIRG (HN 112·61 / 108·38 / 154·72) (정황 확인 / 결과 미확인)

- **Curran(X, 11-30 04:49 KST, 조회 116만):** 11-17 MIT CSAIL 초청제 워크숍, 1일 차 NIST PQC 표준 담당자들이 ‘Responsible (Non)Disclosure’ 패널, 2일 차 정오 ‘Understanding the Anthropic results’ 30분 → 현재 ‘Discussion’. 일정표의 학계 주최·연사 **14명 전원이 CIRG 창립 멤버**. Anthropic 엔지니어 Steve Weis(9월 Claude로 896비트 RSA 테스트 키를 인수분해했다고 Curran이 언급)가 CIRG를 먼저 공유. Curran 추론: “격자 또는 관련 암호 해독에서 SOTA를 옮겼지만 배포 시스템 실공격은 아님. 발표는 이르면 월요일(미국).” — **추론 부분은 미확인.**
- **일정표 커밋:** 워크숍 사이트 저장소(zkpstandard/latticefrontier)에 11-29 `index.html` 1줄 수정 커밋(“ckpt”)이 실제로 있습니다. 바뀐 문자열 자체는 확인하지 못했습니다.
- **CIRG(확인):** “암호 해독 진전을 검토하고 탐색을 돕는다. 공개 방식·피해자 소통·복원력 계획을 조언.” 성명: “Forthcoming statement.” 멤버 21명 — Boneh, Chiesa, Fenzi, Green, Heninger, Jain, Kalai, Lin, **Lyubashevsky**, May, **Micciancio**, Nguyen, **Peikert**, Stephens-Davidowitz, Tessaro, Thaler, Tromer, Vaikuntanathan, Ryan Williams 등. 격자 기반 암호(ML-KEM/ML-DSA 계열)의 설계·분석 핵심 인물이 대거 포함된 구성.
- **Vaikuntanathan(X 스레드, 조회 33만):** “AI 연구소의 암호 해독설 중엔 부풀려진 것도 완전히 틀린 것도 있다.” “증명할 방법이 없어 ‘인간의 해독 실패’를 안전성 증거로 써 왔다. 암호의 미래가 기존 가정이 AI를 버텨 주길 바라는 희망에만 기댈 순 없다.” → 형식 검증·AI 스트레스 테스트로 기반을 다지자는 제안.
- **Aaronson(블로그, 확인):** “labs will soon release a major breakthrough in theoretical cryptanalysis — which, however, will not lead to imminent danger for any currently deployed cryptosystems.” 그 외 ‘즉시 위험’ 루머엔 구체적 정보 없음. 댓글에서 “P=BQP 같은 건 아니다”라고 명시. 같은 글에서 이번 주 VP≠VNP 증명(11-26 브리핑)을 언급.
- **Musk:** “2048비트 RSA 해독 루머 + 대비 10계명”(SSH Ed25519 전환, X25519+ML-KEM 하이브리드, RSA 서명 업데이트 불신 등) 글에 “I’ve heard this from a few people.” — **근거 제시 없음.**
- **HN 온도:** “7월 Anthropic ‘Claude로 암호 약점 발견’ 연구의 연장일 것, 세상 끝은 아님” vs “RSA 기준은 20년 새 256→4096비트로 올라왔다.” Aaronson 포함 다수가 “암호 시스템 연구자가 아니면 잠 설칠 일 아님.”

**해석(미확인).** 정황이 가리키는 영역이 ‘격자’라면, 의미는 RSA보다 **PQC 이행 경로**에 있습니다. 지금 권장되는 하이브리드(X25519+ML-KEM)는 고전 ECDH와 격자 KEM 둘 다 깨져야 뚫리는 구조라, 이론적 격자 진전이 있어도 단기 실무 영향은 제한적입니다. 다만 파라미터 여유(보안 마진) 재평가와 ‘PQ 단독’ 전환 시점 논의에는 직접 영향이 갑니다. NIST PQC 담당자가 ‘(비)공개 책임’ 패널에 앉았다는 정황과도 맞습니다.

### 2) Character.AI 파산 자산 경매 (Chosun EN·Bloomberg·TechCrunch 인용, HN 74·18) (보도 확인)

델라웨어 파산법원이 11-24 Octave Advisors의 1,000만 달러 입찰을 승인, **경매 12-01(미국)**. 대상: 미국 2,100만+ 계정 대화(미성년 210만+, 성·자해 등 민감 주제), 사용자 데이터로 학습한 모델, IP 주소. 근거는 약관의 ‘사업 양도 시 자산 이전’ 예외. 42개 주 법무장관 반대, 캘리포니아 AG “파산이 소비자 보호의 구멍이 돼선 안 된다.” 국내 PIPA는 영업양도 시 사전 통지·거부권 안내로 이전 가능, 파산 절차에서 독립 검증 장치 없음(기사). HN 투자자 댓글: “대개 데이터 브로커가 비식별화 후 재판매, 파산 회사 데이터는 성장 시장.”

### 3) ‘20억 건’ 자격 증명 노출 (ExpressVPN/Jeremiah Fowler, HN 158·71) (보고서 확인)

무암호·무인증 DB, 8,471개 폴더, 국가별 분할, 약 40만 문서는 피해자별 폴더를 만드는 고급 [[인포스틸러|브라우저 저장 비밀번호·쿠키·세션 토큰을 훔쳐 가는 악성코드]] 산출물(쿠키·세션 토큰·자동완성·지갑 데이터), 다수 .onion 계정 포함. 연구자 스스로 “20억 명 피해 아님, 중복·만료 다수”, HN “대부분 재포장”. 실무 요지: **세션 토큰 탈취는 비밀번호 변경·SMS 2FA로 막히지 않는다** — 감염 기기 정리 → 다른 깨끗한 기기에서 비밀번호 변경·세션 전부 폐기 순서.

### 4) TrojanMaxxing (arXiv 2611.27425, HN 173·64)

가중치 공간 프로그래밍으로 VLM 백도어를 ‘원샷’ 주입. 학습 데이터 오염 없이 특정 입력에서 공격자가 원하는 출력이 나오게 만드는 방식. HN 상위 댓글: “모델은 프로그램 바이너리처럼 취급하라 — 신뢰 못 할 바이너리를 안 돌리듯.” 11-29 GGUF chat_template RAT(실행 경로 공격)와 달리 이건 **출력 조작** 공격이라 파일 스캔으로는 안 잡힙니다. 출처 불명 파인튜닝 VLM을 문서 처리·OCR 파이프라인에 넣는 경우 해당.

### 5) 한도의 가시화 — ChatGPT 배너·Antigravity #1890 (현상 확인 / 의도 미확인)

- **ChatGPT:** 11-28(미국)부터 X에 “Capabilities reduced until tomorrow at 7:27 PM. Responses may have lower quality.” 캡처 다수(kimmonismus 글 6.4만 조회, Pro 목격 댓글), Codex에서도 봤다는 보고. 사용자 해석 “Thinking 한도 소진 → Instant 강등 고지.” 12월 ChatGPT·Codex 공유 사용량 풀(11-21 브리핑) 직전이라 ‘예고편’으로 읽힘. OpenAI 설명 없음.
- **Antigravity #1890:** 1.5.16 대비 1.5.17에서 `agy acp --agent <custom>`이 동일 모델(Gemini 4 Neon XHigh)·동일 프롬프트에 대해 주간·5시간 버킷 모두 **정확히 4.00×** 소모, 기본 에이전트는 동일. 재현 보고: 1.5.19 일반 CLI(`agy -p`)·Neon Low에서 약 4×, 1.5.20 Neon Medium 6회 교차 실행. 댓글에서 `agentScript=true` 가중치 의혹 제기. 상태 closed, **공식 의도 설명은 스레드에서 확인 못 함.** 참조한 외부 PR들은 “기본 에이전트로 되돌림”으로 회피 중.
- **계정 정지 반전(확인):** 370만 조회된 “구글 계정 정지” 당사자가 HN에 “장기 미사용 + 체험판 선물 활성화가 사기 신호를 건드림, Antigravity 사용과 직접 관련 없음”이라고 업데이트. Varun Mohan(Antigravity 리드): “Actively looking into this, not expected and taking it very seriously.” complex_maths 글(65만 조회)은 “Gemini 정지의 ‘폭발 반경’을 계정 전체로부터 분리하라”는 요구로, 가족 공유 플랜 리스크를 짚음.

### 6) 짧게 — 다음 모델 신호 (모두 미확인)

- **Claude Haiku 5.6:** GitHub 한 저장소 커밋 5건에 `Co-Authored-By: Claude Haiku 5.6`. 반론: co-author 줄은 커밋 메시지의 일반 텍스트라 누구나 임의로 적을 수 있음(그 저장소 작성자의 설정·의도는 미확인). “Sonnet이 며칠째 더 싼 미지 모델로 라우팅된다”는 주장도 함께 돌지만 근거 없음.
- **Opus Next 체크포인트:** 리커(legit_api) “xhigh 노력값 최신 Opus Next 60, Opus 5.5 40, Sonnet Next 15, Sonnet 5.5 30.” 공식 이름·날짜 없음.
- **Gemini ‘Krypton’:** DeepMind Arthur Douillard “I’ve already moved on” → Curran “Neon은 대형이 아님, 현재 대형은 Carbon, 다음 대형은 Krypton일 것.” 커뮤니티 추측 목록엔 ‘Helium’까지 등장.
- **Perplexity·Cloudflare 결정 모델의 중국 편향(HN 104·90)**, **Aschenbrenner 펀드 3분기 −65%(WSJ, HN 70·67)** — 오늘은 제목만.

## 목적별 고르기 — 11-30: AA 변동 0, 보드 불변

- **확인(AA, 11-30 07:54 KST):** 리더보드 내장 데이터 290행을 11-29 스냅숏과 diff — 신규 0, Intelligence 변동 0, 작업당 비용 필드 변동 0. 상위: Fable 5.2 max 64.77 · xhigh 62.22 · Astra max 62.19 · Fable high 61.87 · Astra xhigh 61.76 · Neon xhigh 61.55 · Astra high 60.29 · Carbon high 60.13 · Neon high 59.82 · Opus 5.5 max 59.12.
- **확인(Coding Agent Index):** 변동 없음 — Neon xhigh 58.6 · Fable 5.2 xhigh 58.5 · Opus 5.5 max 58.2, 코딩 가성비 칸 근거 GPT-6.1 Sol max 52.2·$1.51(지원 종료 예정 → **~12-04 주간 점검에서 재선정**).
- **보드:** `src/data/model-board.json` rows·goals **변경 없음.** 홈·[/models/](/models/) 동기 상태 유지.
- **미확인(커뮤니티 해석):** “Neon이 리버스 엔지니어링 최강”, “6.2 Sol은 증거 앞에서 결론 회피”, “Opus는 미국 피크 시간에 저하” — 개인 체감, 칸 근거 아님. Haiku 5.6·Opus/Sonnet 5.6·Krypton은 출시·AA 측정 시 즉시 반영 검토.
- 원문: [AA 리더보드](https://artificialanalysis.ai/leaderboards/models) · [AA 코딩 에이전트](https://artificialanalysis.ai/agents/coding-agents)

## 의미 — 그리고 바꾸지 말 것

- **‘공개 전 공개 절차’가 먼저 만들어졌다는 것 자체가 신호입니다.** 결과보다 CIRG가 먼저 생긴 건 이번 건이 단발 논문이 아니라 ‘AI가 발견하는 암호 약점’의 반복을 전제한 체계라는 뜻으로 읽힙니다(해석 — 미확인). 대응 우선순위는 RSA 공포가 아니라 **암호 민첩성(crypto agility)** — 알고리즘 교체 비용을 미리 낮춰 두는 쪽입니다.
- **에이전트의 공격면은 모델이 아니라 ‘손’입니다.** 피클 APK 논쟁의 본질은 주소록·첨부·결제 SAD가 프롬프트 인젝션에 노출된 클라우드 브라우저와 같은 신뢰 경계 안에 있느냐입니다. 500회+ 인젝션 시도 공개가 이를 뒷받침합니다.
- **한도는 이제 품질 변수입니다.** 배너·4× 가중치·reasoning item 폐기는 모두 “같은 모델인데 결과가 다른” 원인을 설명합니다. 체감 비교 전 한도 상태·클라이언트 이력 편집 여부를 통제해야 합니다.
- **바꾸지 말 것:** SSH·TLS 설정을 소문만으로 갈아엎을 필요 없음(이미 Ed25519·TLS 1.3·하이브리드 PQ면 충분). 6.1 Sol 코딩 가성비 칸은 ~12-04까지 유지. ChatGPT 연간 결제·해지 판단은 12월 공유 풀 수치 공개 후. 로컬 모델 운영자는 공식 저장소 모델을 지울 이유 없음 — 출처 불명 파인튜닝·‘검열 해제’ 파일만 격리.

## 시도 후보

1. **6.2 API 마이그레이션 점검:** 재사용 시스템 지시를 top-level `instructions`에서 `input[0]`의 `developer` 메시지로 옮기고, 세션 중 이력 편집·모델 다운그레이드가 일어나는 코드 경로를 찾아 reasoning item 폐기를 피하세요. `prompt_cache_options.ttl: "30m"`, `temperature`/`top_p` 제거 확인.
2. **에이전트 프롬프트에 OpenAI 문서 두 블록 이식:** “멈출 조건 4가지(범위 변경·실질 차단·사용자 결정·비가역 작업)” + “최종 답은 청자용으로 새로 작성, 내부 속기 금지.” 6.2 Sol/Astra로 같은 작업을 돌려 질문 횟수·최종 답 길이를 비교.
3. **Antigravity 사용자:** `agy -p "/usage" --output-format json`으로 `gemini-weekly`·`gemini-5h` `remaining_fraction`을 커스텀 에이전트 vs 기본 에이전트로 각 1회 측정해 4× 재현 여부를 직접 확인. 재현되면 장시간 작업은 기본 에이전트로, banked reset은 잔여 20% 미만에서만.
4. **에이전트 앱 위협 모델 1장:** 쓰는 에이전트(피클·브라우저 에이전트·MCP 연결)를 대상으로 “읽는 것(주소록·메일)·쓰는 것(전송·예약)·결제하는 것”을 표로 나누고, 결제·전송은 사람 승인 단계를 강제. 카드는 저장 대신 가상카드·1회용 번호.
5. **암호 민첩성 인벤토리:** 사내 RSA 사용처(SSH 호스트 키·코드 서명·JWT RS256·S/MIME)를 목록화만 해 두세요. 교체는 CIRG 성명·원 논문 확인 후. 이미 TLS가 X25519MLKEM768을 협상하는지 `openssl s_client -groups X25519MLKEM768` 등으로 확인.
6. **인포스틸러 대응 런북:** 감염 의심 시 순서 — 네트워크 분리 → 스캔/초기화 → 다른 기기에서 비밀번호 변경 → **모든 세션 폐기**(Google·GitHub·Slack) → 인증 앱/보안 키로 2FA 교체.

## 소스 범위

국내: ai_utilize·chatgpt 자동 수집(11-30 07:47 KST, 후보 60, errors 0) + 전일 아침 이후 신규 목록(ai_utilize 1~54p ≈1,580편, chatgpt 1~6p ≈160편) 상위 약 45편 본문·댓글. 괄호 수치는 조회·추천·댓글. 해외: Reddit RSS 0/8(429×7, 404×1). HN Algolia 36h(points≥50). 1차: [Curran X](https://x.com/AndrewCurran_/status/2127127873802911864)·[HN](https://news.ycombinator.com/item?id=50691466), [latticefrontier 커밋](https://github.com/zkpstandard/latticefrontier/commit/fc671dd0f4bb6ebe8156477cb852e426be9b2fe3)·[HN](https://news.ycombinator.com/item?id=50692564), [CIRG](https://cirg.org/)·[HN](https://news.ycombinator.com/item?id=50683945), [Vaikuntanathan X](https://x.com/Vinod_MIT/status/2127039884200468856), [Aaronson](https://scottaaronson.blog/?p=10387), [Musk 답글](https://x.com/elonmusk/status/2127095392907248028), [OpenAI — Using GPT-6.2](https://developers.openai.com/api/docs/guides/latest-model), [antigravity-cli #1890](https://github.com/google-antigravity/antigravity-cli/issues/1890)·[HN](https://news.ycombinator.com/item?id=50686688), [lyra — banked reset](https://x.com/lyraxana/status/2126880173517648002), [complex_maths](https://x.com/complex_maths/status/2126864616538165581)·[HN](https://news.ycombinator.com/item?id=50687973), [Varun Mohan](https://x.com/_mohansolo/status/2126853776158106052), [Chosun EN — Character.AI](https://www.chosun.com/english/industry-en/2026/11/27/C4UJBF7FORHGNAJTE4G27BS7JQ/)·[HN](https://news.ycombinator.com/item?id=50681538), [ExpressVPN 보고서](https://www.expressvpn.com/research/2billion-credentials-exposed)·[HN](https://news.ycombinator.com/item?id=50690043), [TrojanMaxxing arXiv](https://arxiv.org/abs/2611.27425)·[HN](https://news.ycombinator.com/item?id=50689903), [legit — Opus Next](https://x.com/legit_api/status/2126798358085775786), [Curran — Krypton](https://x.com/AndrewCurran_/status/2126838631231021073), 국내 보도 [이데일리](https://www.edaily.co.kr/News/Read?newsId=02341926645649328)·[한국경제](https://www.hankyung.com/article/202611135652i)·[지디넷](https://zdnet.co.kr/view/?no=20261124161846)·[연합](https://www.yna.co.kr/view/AKR20261128023700017), [AA 리더보드](https://artificialanalysis.ai/leaderboards/models)·[AA 코딩 에이전트](https://artificialanalysis.ai/agents/coding-agents). Haiku 5.6 커밋은 X 캡처 다수로만 확인(원 저장소 미확인). 11-26 Google 인수분해 상한·VP≠VNP, 11-29 사보타주 실험·GGUF RAT·Chat-Work 발표는 새 전개만.
