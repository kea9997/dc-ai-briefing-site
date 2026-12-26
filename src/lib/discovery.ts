import { getPublishedPosts, TOPICS, type Post } from './posts';
import { SITE } from './site';

const koreanDay = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
});

export const issueDate = (post: Post) => koreanDay.format(post.data.date);
export const articleUrl = (post: Post) => `${SITE.domain}/posts/${post.id}/`;
export const levelName = (post: Post) => post.data.level === 'beginner' ? '초보' : '고급';

export async function publishedIssues() {
  const posts = await getPublishedPosts();
  // The file loader can return posts in any order. Always list beginner first per issue.
  const order = { beginner: 0, advanced: 1 };
  return posts.sort((a, b) =>
    issueDate(b).localeCompare(issueDate(a)) || order[a.data.level] - order[b.data.level]
  );
}

export function xmlText(value: string): string {
  return value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function plainText(value: string): string {
  return value.replace(/\s+/g, ' ').trim().replace(/[\\[\]<>]/g, '\\$&');
}

export async function briefingGuide(full: boolean): Promise<Response> {
  const posts = await publishedIssues();
  // Count published editions, so a missed day never gets an invented URL.
  const dates = [...new Set(posts.map(issueDate))].slice(0, full ? 7 : 1);
  const recent = posts.filter((p) => dates.includes(issueDate(p))).map((p) =>
    `- [${issueDate(p)} · ${levelName(p)} · ${plainText(p.data.title)}](${articleUrl(p)})`
      + (full ? `\n  ${plainText(p.data.description)}` : '')
  );
  const links = TOPICS.map((topic) =>
    `- [${topic.title}](${SITE.domain}/topics/${topic.slug}/)`
  );
  const body = `# ${SITE.name} (${SITE.nameEn})

> 국내외 AI 커뮤니티에서 나온 질문과 기술 소식을 한국어로 정리합니다. 초보 편은 개념과 사용 방법을, 고급 편은 실험 조건과 실무 적용의 한계를 다룹니다. 발행일은 한국 시간(Asia/Seoul) 기준입니다.

## ${full ? '최근 브리핑 요약 · 발행일 기준 7일분' : '최신 브리핑'}

${recent.join('\n') || '공개된 브리핑이 없습니다.'}

## 출처와 인용

국내 AI 커뮤니티와 아카라이브 AI 언어모델 로컬 채널, Hacker News의 공개 논의를 살핍니다. Reddit은 공개 검색 결과를 통해 주제를 찾는 데만 활용합니다. 각 호에서 실제로 확인한 자료는 본문 링크를 참고하세요.

인용할 때는 글의 제목과 발행일, 초보·고급 구분과 해당 글의 주소를 함께 적어 주세요. 커뮤니티의 사용 경험과 공식 발표를 구분하고, 성능 수치에는 원문의 측정 조건을 함께 밝혀 주세요.

## 주제와 지난 글

- [브리핑 홈](${SITE.domain}/)
- [전체 아카이브](${SITE.domain}/archive/)
- [주간 묶음](${SITE.domain}/weekly/)
- [주제 목록](${SITE.domain}/topics/)
${links.join('\n')}
- [목적별 모델 고르기](${SITE.domain}/models/)
- [로컬 LLM 실측 비교](${SITE.domain}/benchmarks/)
- [기사 검색](${SITE.domain}/search/)

## 운영과 구독

- [운영사 ${SITE.parent.name}](${SITE.parent.url}/)
- [편집 기준과 소개](${SITE.domain}/about/)
- [자주 묻는 질문](${SITE.domain}/faq/)
- [텔레그램 채널 ${SITE.telegram.handle}](${SITE.telegram.url})
- [RSS](${SITE.domain}/rss.xml)
- [사이트맵](${SITE.domain}/sitemap.xml)
- ${full ? `[최신 브리핑 안내](${SITE.domain}/llms.txt)` : `[최근 브리핑 요약](${SITE.domain}/llms-full.txt)`}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
