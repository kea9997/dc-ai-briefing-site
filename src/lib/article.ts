import { Marked, Renderer, type Tokens } from 'marked';
import { renderTerm } from '../components/renderTerms';

const parser = new Marked({
  // Single tildes are ranges or approximations in Korean and may precede a later /~user/ link.
  // Keep GFM tables and code intact, and only accept double-tilde strikethrough.
  tokenizer: {
    del(src) { return src.startsWith('~~') ? false : undefined; },
  },
  extensions: [
    {
      name: 'glossary',
      level: 'inline',
      start(src) { return src.indexOf('[['); },
      tokenizer(src) {
        const m = /^\[\[([^\]|\n]+)(?:\|([^\]\n]+))?\]\]/.exec(src);
        if (m) {
          // Consume [[term|definition]] before Marked can treat a following (acronym) as a URL.
          return { type: 'glossary', raw: m[0], term: m[1], definition: this.lexer.state.inLink ? undefined : m[2] };
        }
      },
      renderer(token) { return renderTerm(token.term, token.definition); },
    },
    {
      name: 'koreanStrong',
      level: 'inline',
      start(src) { return src.indexOf('**'); },
      tokenizer(src) {
        // CommonMark can leave **“quoted text”** visible when followed by a Korean particle.
        const m = /^\*\*([^*\n]+)\*\*(?!\*)/.exec(src);
        if (m) return { type: 'strong', raw: m[0], text: m[1], tokens: this.lexer.inlineTokens(m[1]) };
      },
    },
  ],
});

/** Front matter records the edition day. Only use a clock time when it was recorded. */
export function publishedIso(date: Date): string {
  const day = date.toISOString().slice(0, 10);
  return day === '2026-12-27' ? '2026-12-27T05:08:30+09:00' : day;
}

class ArticleRenderer extends Renderer {
  readonly references = new Map<string, string>();
  private readonly ids = new Set<string>();

  override heading(token: Tokens.Heading): string {
    const html = super.heading(token);
    if (token.depth !== 2) return html;
    const slug = token.text.normalize('NFC').toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
    const stem = 'section-' + (slug || 'heading');
    let id = stem;
    for (let n = 2; this.ids.has(id); n++) id = stem + '-' + n;
    this.ids.add(id);
    return html.replace('<h2>', `<h2 id="${id}">`);
  }

  override link(token: Tokens.Link): string {
    // Only actual links in the body qualify. Ignore site navigation, share and subscription URLs.
    if (URL.canParse(token.href)) {
      const url = new URL(token.href);
      if (url.protocol === 'https:' && !url.username && !url.password
        && !/(^|\.)(optiwork\.co\.kr|t\.me|telegram\.me)$/.test(url.hostname)
        && !this.references.has(url.href)) {
        this.references.set(url.href, token.text.trim() || url.hostname);
      }
    }
    return super.link(token);
  }
}

export function renderArticle(markdown: string) {
  const renderer = new ArticleRenderer();
  const html = parser.parse(markdown, { renderer, async: false });
  const references = Array.from(renderer.references, ([url, label]) => ({ url, label }));
  return { html, references };
}
