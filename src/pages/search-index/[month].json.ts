import type { APIRoute } from 'astro';
import { gzipSync } from 'node:zlib';
import { issueDate, publishedIssues } from '../../lib/discovery';
import type { Post } from '../../lib/posts';

export async function getStaticPaths() {
  const groups = new Map<string, Post[]>();
  for (const post of await publishedIssues()) {
    const month = issueDate(post).slice(0, 7);
    if (!groups.has(month)) groups.set(month, []);
    groups.get(month)!.push(post);
  }
  return Array.from(groups, ([month, posts]) => ({ params: { month }, props: { posts } }));
}

function plain(text: string) {
  return text
    .replace(/!\[[^\]\n]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]\n]+)\]\([^)]+\)/g, '$1')
    .replace(/\[\[([^\]|\n]+)\|([^\]\n]+)\]\]/g, '$1 $2')
    .replace(/<[^<>\n]{1,220}>|https?:\/\/\S+|^#{1,6}\s+|[*_\x60~]+/gm, ' ')
    .replace(/\s+/g, ' ').trim();
}

function keywords(text: string) {
  const tokens = text.normalize('NFKC').toLowerCase()
    .match(/[\p{L}\p{N}][\p{L}\p{N}+#._-]*/gu) ?? [];
  return new Set(tokens.map(token => token.replace(/[.-]+$/, '')));
}

export const GET: APIRoute = ({ props, params }) => {
  const words: string[] = [];
  const rows = (props.posts as Post[]).map(post => {
    const { title, description, tags, level } = post.data;
    const source = post.body ?? '';
    const body = plain(source);
    const headings = plain((source.match(/^##\s+.+$/gm) ?? []).join('\n')).slice(0, 400);
    const intro = body.slice(0, 260);
    const known = keywords([title, description, ...tags, headings, intro].join(' '));
    // Preserve every remaining word once per article, without duplicating the article text.
    const extra = Array.from(keywords(body)).filter(word => !known.has(word));
    words.push(extra.sort().join(' '));
    return { date: issueDate(post), level, headings, intro };
  });
  // Plain metadata stays searchable on devices without DecompressionStream.
  const bodyGzip = gzipSync(words.join('\n'), { level: 9 }).toString('base64');
  return new Response(JSON.stringify({ month: params.month, rows, bodyGzip }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
