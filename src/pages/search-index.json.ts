import type { APIRoute } from 'astro';
import { issueDate, publishedIssues } from '../lib/discovery';

// Serve the result list and filters immediately. Fetch monthly body data only on a keyword search.
export const GET: APIRoute = async () => {
  const counts = new Map<string, number>();
  const rows = (await publishedIssues()).map(post => {
    const { title, description, tags, level } = post.data;
    const date = issueDate(post);
    const month = date.slice(0, 7);
    counts.set(month, (counts.get(month) ?? 0) + 1);
    return { date, level, title, description, tags };
  });
  const months = Array.from(counts, ([month, count]) => ({ month, count }));
  return new Response(JSON.stringify({ version: 2, months, rows }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
