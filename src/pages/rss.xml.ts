import type { APIRoute } from 'astro';
import { publishedIso } from '../lib/article';
import { articleUrl, levelName, publishedIssues, xmlText } from '../lib/discovery';
import { SITE } from '../lib/site';

export const GET: APIRoute = async () => {
  const posts = await publishedIssues();
  const items = posts.map((p) => {
    const url = xmlText(articleUrl(p));
    // RSS requires a time. Interpret a date-only issue as midnight in Seoul.
    const stamp = publishedIso(p.data.date);
    const pubDate = new Date(stamp.length === 10 ? stamp + 'T00:00:00+09:00' : stamp);
    return `  <item>
    <title>${xmlText(p.data.title)}</title>
    <link>${url}</link>
    <guid isPermaLink="true">${url}</guid>
    <pubDate>${pubDate.toUTCString()}</pubDate>
    <category>${levelName(p)}</category>
    <description>${xmlText(p.data.description)}</description>
  </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${xmlText(SITE.name)}</title>
  <link>${xmlText(SITE.domain)}/</link>
  <atom:link href="${xmlText(SITE.domain)}/rss.xml" rel="self" type="application/rss+xml"/>
  <description>${xmlText(SITE.description)}</description>
  <language>${SITE.locale}</language>
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
