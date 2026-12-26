import type { Post } from './posts';

// Connect Korean headlines with the English tags used in previous editions.
const subjects = [
  /한도|사용량|쿼터|리셋|초기화|quota|usage[- ]limit|shared-usage|banked-reset/i,
  /내장 그래픽|gpu|vram|llama\.cpp|gguf|양자화|offload|tok\/s|노트북용/i,
  /로컬|온디바이스|local-llm/i,
  /공개 가중치|오픈 웨이트|open-weights/i,
  /토큰 가격|가격표|단가|작업당 비용|과금|청구서|pricing|cost-per-task/i,
  /공급망|인젝션|보안|악성|비밀 키|supply-chain|security|injection/i,
  /에이전트|하네스|agent|harness/i,
  /수학|난제|증명|리만|\blean\b|conjecture/i,
  /벤치마크|리더보드|점수표|성적표|평가 지표|벤치|benchmark|leaderboard/i,
  /코딩|코드 리뷰|코드 검토|코드 품질|code review|code-review/i,
  /장애|서비스 중단|서버.{0,5}멈|outage/i,
  /주식|상장|기업공개|\bipo\b/i,
  /영상 모델|영상 생성|동영상|이미지 생성|이미지 모델|comfyui/i,
  /학습 데이터|증류|distillation/i,
  /오픈라우터|openrouter/i,
  /클로드|claude/i,
  /코덱스|codex/i,
  /챗지피티|챗GPT|chatgpt/i,
  /클로드 코드|claude[- ]?code/i,
  /안티그래비티|antigravity/i,
  /제미나이|gemini/i,
  /오푸스|opus/i,
  /아스트라|astra/i,
  /딥시크|deepseek/i,
  /큐웬|qwen/i,
];
const common = new Set(['daily', 'beginner', 'advanced', 'aa', 'model-board', 'community',
  'artificial-analysis', 'ai', 'llm', 'anthropic', 'openai', 'google']);

function signals({ data }: Post): Map<string, number> {
  const weights = new Map<string, number>();
  const tags = data.tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean);
  for (const tag of tags) {
    if (!common.has(tag)) weights.set(tag, 2);
  }
  const tagText = tags.join(' ');
  for (const topic of subjects) {
    const weight = topic.test(data.title) ? 6 : topic.test(data.description) ? 4 : topic.test(tagText) ? 1 : 0;
    if (weight) weights.set('subject:' + topic.source, weight);
  }
  return weights;
}

export type RelatedLink = { id: string; title: string; date: string };

/** Only previous issues affect a page. Appending tomorrow must never rewrite yesterday. */
export function relatedIndex(posts: Post[]): Map<string, RelatedLink[]> {
  const entries = posts.filter((p) => !p.data.draft).map((post) => ({
    post, day: post.data.date.toISOString().slice(0, 10), features: signals(post),
  }));
  const result = new Map<string, RelatedLink[]>();
  for (const current of entries) {
    const matches: { score: number; link: RelatedLink }[] = [];
    for (const { post, day, features } of entries) {
      if (day >= current.day || post.data.level !== current.post.data.level) continue;
      let shared = 0;
      let tags = 0;
      for (const [name, weight] of current.features) {
        const other = features.get(name) ?? 0;
        if (Math.min(weight, other) >= 4) shared += weight + other;
        else if (other) tags++;
      }
      // Require a headline-to-summary match (6+4) or two shared subjects. Tags can only break ties.
      if (shared >= 10) {
        matches.push({
          score: shared + Math.min(tags, 3) / 2,
          link: { id: post.id, title: post.data.title, date: day },
        });
      }
    }
    matches.sort((a, b) => b.score - a.score || b.link.id.localeCompare(a.link.id));
    result.set(current.post.id, matches.slice(0, 3).map((m) => m.link));
  }
  return result;
}
