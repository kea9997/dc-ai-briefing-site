# 옵티웍 AI 데일리 (Optiwork AI Daily)

국내·해외 AI 커뮤니티 일일 브리핑 사이트.

- 프로덕션 도메인: `https://daily.optiwork.co.kr`
- 저장소: GitHub Pages (`gh-pages` 브랜치에 `dist` 배포)
- 글: `src/content/posts/YYYY-MM-DD.md`
- 용어: `[[용어|쉬운 설명]]`

## 로컬

```bash
npm install
npm run dev
npm run build
```

## 두 주소 운영

- https://daily.optiwork.co.kr/ 에서 글, 검색, RSS를 제공합니다. Cloudflare Worker가 GitHub Pages의 '/daily-origin/'에 있는 정적 결과물을 가져옵니다. 원본 장애에 대비한 이전 시점의 정적 사본도 있습니다.
- https://ai.optiwork.co.kr/ 는 OPTIWORK AI 첫 화면입니다. GitHub Pages의 사용자 지정 도메인과 CNAME은 계속 ai.optiwork.co.kr 입니다. 기존 글은 원래 경로에 둔 HTML에서 새 주소로 이동합니다. 기존 RSS 요청에는 새 글 링크와 발행 당시 식별자를 담은 XML을 직접 제공합니다.
- Node 22.12 이상을 사용합니다. npm ci 후 bash scripts/deploy.sh 로 빌드하고 gh-pages에 게시합니다. 새 글을 발행하기 전에 최신 main을 받고, gh-pages의 브랜드 파일을 지우거나 dist 전체로 브랜치를 교체하지 마세요. scripts/assemble-pages.mjs 가 브랜드 첫 화면을 확인하고 소식지 내용만 갱신합니다.
- 게시 후 양쪽 rss.xml의 첫 글과 새 글 주소, 기존 주소에서의 이동을 확인합니다. 원본 반영과 캐시 갱신에는 몇 분이 걸릴 수 있습니다.
