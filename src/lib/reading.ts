// Separate later editorial reading from what each historical issue originally cited.
const links = {
  plan: ['OpenAI · ChatGPT 요금제별 Codex 이용 안내','https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan'],
  reset: ['OpenAI · Codex 한도 초기화 방식','https://help.openai.com/en/articles/20001498-how-resets-work-in-codex'],
  sandbox: ['Anthropic · Claude Code의 파일 접근과 실행 환경 분리','https://www.anthropic.com/research/claude-code-sandboxing'],
  report: ['OpenAI · 모델의 예상 밖 행동을 보고하는 기준','https://openai.com/index/model-misalignment-reporting-framework/'],
  contain: ['Anthropic · 제품별 에이전트 권한 관리','https://www.anthropic.com/research/how-we-contain-claude'],
  bench: ['OpenAI · 코딩 평가에서 결과를 해석하는 방법','https://openai.com/index/separating-signal-from-noise-coding-evaluations/'],
  cache: ['OpenAI · 입력 토큰과 프롬프트 캐시 비용','https://developers.openai.com/api/docs/guides/prompt-caching'],
  sol: ['OpenAI · GPT-6 Sol과 Luna 발표','https://openai.com/index/introducing-gpt-6-sol-and-luna/'],
  opus: ['Anthropic · Claude Opus 5.5 발표','https://www.anthropic.com/claude-opus-5-5'],
  sonnet: ['Anthropic · Claude Sonnet 5.5 발표','https://www.anthropic.com/claude-sonnet-5-5'],
  dev: ['OpenAI · DevDay 2026 발표 정리','https://openai.com/index/devday-2026-recap/'],
  argon: ['Google · Gemini 4 Argon의 기능과 적용 범위','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/'],
  restrictions: ['OpenAI · 에이전트의 작업 승인과 검토 절차','https://developers.openai.com/api/docs/guides/agents/guardrails-approvals'],
  terra: ['OpenAI · GPT-6.1 Terra 발표','https://openai.com/index/introducing-gpt-6-1-terra/'],
  science: ['OpenAI · 학술 검증과 연구 공동체의 역할','https://openai.com/index/building-scientific-understanding-with-academic-communities/'],
  eval: ['OpenAI · 제삼자 평가 결과의 검증 기준','https://openai.com/index/trustworthy-third-party-evaluations-foundations/'],
  cursor: ['Cursor · Claude Code 확장 프로그램 관련 공지','https://cursor.com/blog/claude-code-extension-security-notice'],
  secrets: ['GitHub · 비밀 정보가 포함된 코드 전송 방지','https://docs.github.com/en/code-security/concepts/secret-security/push-protection'],
  trust: ['VS Code · 작업 폴더 신뢰와 제한 모드','https://code.visualstudio.com/docs/editing/workspaces/workspace-trust'],
  inject: ['OpenAI · 외부 문서에 숨은 지시문과 대응 원칙','https://openai.com/index/prompt-injections/'],
  deep: ['DeepSeek · API 버전별 변경 기록','https://api-docs.deepseek.com/updates/'],
  go: ['Go 프로젝트 · AI로 작성한 코드의 기여 기준','https://go.dev/blog/llm-era'],
} as const;
const issues: Record<string, (keyof typeof links)[]> = {
  '09-18':['plan','sandbox'], '09-19':['report','contain'], '09-20':['plan','contain'],
  '09-21':['plan','bench'], '09-22':['plan','sandbox'], '09-23':['sol','opus'],
  '09-24':['sol','opus'], '09-25':['sol','bench'], '09-26':['plan','sol'],
  '09-27':['reset','plan'], '09-28':['opus','sol'], '09-29':['sonnet','opus'],
  '09-30':['dev','sol'], '10-01':['dev','argon'], '10-02':['argon','dev'],
  '10-03':['dev','plan'], '10-26':['restrictions','contain'], '10-27':['terra','report'],
  '10-28':['science','eval'], '10-29':['eval','plan'], '10-30':['plan','reset'],
  '10-31':['cursor','trust'], '11-09':['secrets','restrictions'], '12-14':['trust','inject'],
  '12-15':['deep','plan'], '12-16':['go','deep'],
};
export function readingFor(id: string) {
  if (!id.startsWith('2026-') || ['2026-09-29/beginner','2026-10-26/beginner'].includes(id)) return [];
  const refs = id === '2026-12-16/beginner' ? ['deep','cache'] as const
    : id === '2026-12-14/advanced' ? ['bench','cache'] as const : issues[id.slice(5,10)] || [];
  return refs.map(key => ({ label: links[key][0], url: links[key][1] }));
}
