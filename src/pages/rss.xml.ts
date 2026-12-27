import type { APIRoute } from 'astro';
import { publishedIso } from '../lib/article';
import { articleUrl, levelName, publishedIssues, xmlText } from '../lib/discovery';
import { SITE } from '../lib/site';

// Preserve the original identity only for posts already sent to RSS readers.
const beforeMove = new Set<string>([
  "/posts/2026-09-18/advanced/",
  "/posts/2026-09-18/beginner/",
  "/posts/2026-09-19/advanced/",
  "/posts/2026-09-19/beginner/",
  "/posts/2026-09-20/advanced/",
  "/posts/2026-09-20/beginner/",
  "/posts/2026-09-21/advanced/",
  "/posts/2026-09-21/beginner/",
  "/posts/2026-09-22/advanced/",
  "/posts/2026-09-22/beginner/",
  "/posts/2026-09-23/advanced/",
  "/posts/2026-09-23/beginner/",
  "/posts/2026-09-24/advanced/",
  "/posts/2026-09-24/beginner/",
  "/posts/2026-09-25/advanced/",
  "/posts/2026-09-25/beginner/",
  "/posts/2026-09-26/advanced/",
  "/posts/2026-09-26/beginner/",
  "/posts/2026-09-27/advanced/",
  "/posts/2026-09-27/beginner/",
  "/posts/2026-09-28/advanced/",
  "/posts/2026-09-28/beginner/",
  "/posts/2026-09-29/advanced/",
  "/posts/2026-09-29/beginner/",
  "/posts/2026-09-30/advanced/",
  "/posts/2026-09-30/beginner/",
  "/posts/2026-10-01/advanced/",
  "/posts/2026-10-01/beginner/",
  "/posts/2026-10-02/advanced/",
  "/posts/2026-10-02/beginner/",
  "/posts/2026-10-03/advanced/",
  "/posts/2026-10-03/beginner/",
  "/posts/2026-10-04/advanced/",
  "/posts/2026-10-04/beginner/",
  "/posts/2026-10-05/advanced/",
  "/posts/2026-10-05/beginner/",
  "/posts/2026-10-06/advanced/",
  "/posts/2026-10-06/beginner/",
  "/posts/2026-10-07/advanced/",
  "/posts/2026-10-07/beginner/",
  "/posts/2026-10-08/advanced/",
  "/posts/2026-10-08/beginner/",
  "/posts/2026-10-09/advanced/",
  "/posts/2026-10-09/beginner/",
  "/posts/2026-10-10/advanced/",
  "/posts/2026-10-10/beginner/",
  "/posts/2026-10-11/advanced/",
  "/posts/2026-10-11/beginner/",
  "/posts/2026-10-12/advanced/",
  "/posts/2026-10-12/beginner/",
  "/posts/2026-10-13/advanced/",
  "/posts/2026-10-13/beginner/",
  "/posts/2026-10-14/advanced/",
  "/posts/2026-10-14/beginner/",
  "/posts/2026-10-15/advanced/",
  "/posts/2026-10-15/beginner/",
  "/posts/2026-10-16/advanced/",
  "/posts/2026-10-16/beginner/",
  "/posts/2026-10-17/advanced/",
  "/posts/2026-10-17/beginner/",
  "/posts/2026-10-18/advanced/",
  "/posts/2026-10-18/beginner/",
  "/posts/2026-10-19/advanced/",
  "/posts/2026-10-19/beginner/",
  "/posts/2026-10-20/advanced/",
  "/posts/2026-10-20/beginner/",
  "/posts/2026-10-21/advanced/",
  "/posts/2026-10-21/beginner/",
  "/posts/2026-10-22/advanced/",
  "/posts/2026-10-22/beginner/",
  "/posts/2026-10-23/advanced/",
  "/posts/2026-10-23/beginner/",
  "/posts/2026-10-24/advanced/",
  "/posts/2026-10-24/beginner/",
  "/posts/2026-10-25/advanced/",
  "/posts/2026-10-25/beginner/",
  "/posts/2026-10-26/advanced/",
  "/posts/2026-10-26/beginner/",
  "/posts/2026-10-27/advanced/",
  "/posts/2026-10-27/beginner/",
  "/posts/2026-10-28/advanced/",
  "/posts/2026-10-28/beginner/",
  "/posts/2026-10-29/advanced/",
  "/posts/2026-10-29/beginner/",
  "/posts/2026-10-30/advanced/",
  "/posts/2026-10-30/beginner/",
  "/posts/2026-10-31/advanced/",
  "/posts/2026-10-31/beginner/",
  "/posts/2026-11-01/advanced/",
  "/posts/2026-11-01/beginner/",
  "/posts/2026-11-02/advanced/",
  "/posts/2026-11-02/beginner/",
  "/posts/2026-11-03/advanced/",
  "/posts/2026-11-03/beginner/",
  "/posts/2026-11-04/advanced/",
  "/posts/2026-11-04/beginner/",
  "/posts/2026-11-05/advanced/",
  "/posts/2026-11-05/beginner/",
  "/posts/2026-11-06/advanced/",
  "/posts/2026-11-06/beginner/",
  "/posts/2026-11-07/advanced/",
  "/posts/2026-11-07/beginner/",
  "/posts/2026-11-08/advanced/",
  "/posts/2026-11-08/beginner/",
  "/posts/2026-11-09/advanced/",
  "/posts/2026-11-09/beginner/",
  "/posts/2026-11-10/advanced/",
  "/posts/2026-11-10/beginner/",
  "/posts/2026-11-11/advanced/",
  "/posts/2026-11-11/beginner/",
  "/posts/2026-11-12/advanced/",
  "/posts/2026-11-12/beginner/",
  "/posts/2026-11-13/advanced/",
  "/posts/2026-11-13/beginner/",
  "/posts/2026-11-14/advanced/",
  "/posts/2026-11-14/beginner/",
  "/posts/2026-11-15/advanced/",
  "/posts/2026-11-15/beginner/",
  "/posts/2026-11-16/advanced/",
  "/posts/2026-11-16/beginner/",
  "/posts/2026-11-17/advanced/",
  "/posts/2026-11-17/beginner/",
  "/posts/2026-11-18/advanced/",
  "/posts/2026-11-18/beginner/",
  "/posts/2026-11-19/advanced/",
  "/posts/2026-11-19/beginner/",
  "/posts/2026-11-20/advanced/",
  "/posts/2026-11-20/beginner/",
  "/posts/2026-11-21/advanced/",
  "/posts/2026-11-21/beginner/",
  "/posts/2026-11-22/advanced/",
  "/posts/2026-11-22/beginner/",
  "/posts/2026-11-23/advanced/",
  "/posts/2026-11-23/beginner/",
  "/posts/2026-11-24/advanced/",
  "/posts/2026-11-24/beginner/",
  "/posts/2026-11-25/advanced/",
  "/posts/2026-11-25/beginner/",
  "/posts/2026-11-26/advanced/",
  "/posts/2026-11-26/beginner/",
  "/posts/2026-11-27/advanced/",
  "/posts/2026-11-27/beginner/",
  "/posts/2026-11-28/advanced/",
  "/posts/2026-11-28/beginner/",
  "/posts/2026-11-29/advanced/",
  "/posts/2026-11-29/beginner/",
  "/posts/2026-11-30/advanced/",
  "/posts/2026-11-30/beginner/",
  "/posts/2026-12-01/advanced/",
  "/posts/2026-12-01/beginner/",
  "/posts/2026-12-02/advanced/",
  "/posts/2026-12-02/beginner/",
  "/posts/2026-12-03/advanced/",
  "/posts/2026-12-03/beginner/",
  "/posts/2026-12-04/advanced/",
  "/posts/2026-12-04/beginner/",
  "/posts/2026-12-05/advanced/",
  "/posts/2026-12-05/beginner/",
  "/posts/2026-12-06/advanced/",
  "/posts/2026-12-06/beginner/",
  "/posts/2026-12-07/advanced/",
  "/posts/2026-12-07/beginner/",
  "/posts/2026-12-08/advanced/",
  "/posts/2026-12-08/beginner/",
  "/posts/2026-12-09/advanced/",
  "/posts/2026-12-09/beginner/",
  "/posts/2026-12-10/advanced/",
  "/posts/2026-12-10/beginner/",
  "/posts/2026-12-11/advanced/",
  "/posts/2026-12-11/beginner/",
  "/posts/2026-12-12/advanced/",
  "/posts/2026-12-12/beginner/",
  "/posts/2026-12-13/advanced/",
  "/posts/2026-12-13/beginner/",
  "/posts/2026-12-14/advanced/",
  "/posts/2026-12-14/beginner/",
  "/posts/2026-12-15/advanced/",
  "/posts/2026-12-15/beginner/",
  "/posts/2026-12-16/advanced/",
  "/posts/2026-12-16/beginner/",
  "/posts/2026-12-27/advanced/",
  "/posts/2026-12-27/beginner/"
]);

export const GET: APIRoute = async () => {
  const posts = await publishedIssues();
  const items = posts.map((p) => {
    const href = new URL(articleUrl(p));
    const url = xmlText(href.toString());
    const guid = beforeMove.has(href.pathname)
      ? xmlText('https://ai.optiwork.co.kr' + href.pathname)
      : url;
    // RSS requires a time. Interpret a date-only issue as midnight in Seoul.
    const stamp = publishedIso(p.data.date);
    const pubDate = new Date(stamp.length === 10 ? stamp + 'T00:00:00+09:00' : stamp);
    return `  <item>
    <title>${xmlText(p.data.title)}</title>
    <link>${url}</link>
    <guid isPermaLink="true">${guid}</guid>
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
