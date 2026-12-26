import { SITE } from './site';
import { TOPICS } from './posts';
import { articleUrl, issueDate, publishedIssues, xmlText } from './discovery';

const namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';

export function buildSitemapIndexXml(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="${namespace}">
  <sitemap><loc>${xmlText(SITE.domain)}/sitemap.xml</loc></sitemap>
</sitemapindex>`;
}

export async function buildSitemapXml(): Promise<string> {
  const posts = await publishedIssues();
  const staticPaths = [
    '/', '/about/', '/faq/', '/archive/', '/topics/', '/weekly/', '/models/', '/benchmarks/', '/search/',
    ...TOPICS.map((t) => `/topics/${t.slug}/`),
  ];
  // A new build does not imply that every landing page has changed.
  const pages = staticPaths.map((path) =>
    `  <url><loc>${xmlText(SITE.domain + path)}</loc></url>`
  );
  const articles = posts.map((p) =>
    `  <url><loc>${xmlText(articleUrl(p))}</loc><lastmod>${issueDate(p)}</lastmod></url>`
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="${namespace}">
${pages.concat(articles).join('\n')}
</urlset>`;
}
