// Only run with an isolated clone of the gh-pages branch. Its top-level
// index.html, art, logos, fonts and scripts belong to the OPTIWORK AI site.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const pages = path.resolve(process.argv[2] || '.');
const origin = path.join(pages,'daily-origin');
const landing = fs.readFileSync(path.join(pages,'index.html'),'utf8');
if (!landing.includes('data-start="field/ai"') || !landing.includes('https://daily.optiwork.co.kr/')) {
  throw new Error('Missing OPTIWORK AI landing. Do not replace the original site.');
}
if (fs.readFileSync(path.join(pages,'CNAME'),'utf8').trim() !== 'ai.optiwork.co.kr' ||
    !fs.readFileSync(path.join(dist,'index.html'),'utf8').includes('https://daily.optiwork.co.kr/') ||
    !fs.readFileSync(path.join(dist,'rss.xml'),'utf8').includes('https://daily.optiwork.co.kr/rss.xml')) {
  throw new Error('Unexpected host in the release.');
}

const files=fs.readdirSync(dist,{recursive:true,withFileTypes:true});
const current=new Set();
for (const file of files) {
  if(!file.isFile())continue;
  const from=path.join(file.parentPath,file.name);
  const rel=path.relative(dist,from).split(path.sep).join('/');
  if (['.nojekyll','CNAME'].includes(rel)) continue;
  if (!/^[a-z0-9_.\/-]+$/i.test(rel) || rel.includes('..')) throw new Error('Unexpected public path '+rel);
  const copy=path.join(origin,rel);
  fs.mkdirSync(path.dirname(copy),{recursive:true});
  fs.copyFileSync(from,copy);
  current.add(rel);
  if (['index.html','robots.txt'].includes(rel)) continue;
  const dest=path.join(pages,rel);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  if (rel.endsWith('/index.html')) {
    const url='https://daily.optiwork.co.kr/'+rel.slice(0,-10);
    // GitHub Pages has no server-side redirect table. Preserve queries and
    // fragments for browsers, and give crawlers and no-script readers a link.
    fs.writeFileSync(dest,'<!doctype html><html lang="ko"><head><meta charset="utf-8">'+
      '<meta name="viewport" content="width=device-width,initial-scale=1">'+
      '<title>옵티웍 AI 데일리</title><link rel="canonical" href="'+url+'">'+
      '<script>location.replace('+JSON.stringify(url)+'+location.search+location.hash)</script>'+
      '<meta http-equiv="refresh" content="0;url='+url+'"></head>'+
      '<body><a href="'+url+'">옵티웍 AI 데일리에서 계속 읽기</a></body></html>\n');
  } else if (/^(_astro\/|search-index\/)/.test(rel) || !rel.includes('/')) {
    // Data consumers, including feed readers, must not receive an HTML redirect.
    fs.copyFileSync(from,dest);
  } else throw new Error('Unexpected content type '+rel);
}
for(const file of fs.readdirSync(origin,{recursive:true,withFileTypes:true})){
  if(!file.isFile())continue;
  const f=path.join(file.parentPath,file.name);
  const rel=path.relative(origin,f).split(path.sep).join('/');
  if(!current.has(rel)&&!rel.startsWith('_astro/')) fs.unlinkSync(f);
}
fs.writeFileSync(path.join(pages,'.nojekyll'),'');
fs.writeFileSync(path.join(pages,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /daily-origin/\nSitemap: https://ai.optiwork.co.kr/ai-sitemap.xml\n');
// The AI landing and its article sitemap are owned by the brand release.
const brandMap = path.join(pages,'ai-sitemap.xml');
if (!fs.existsSync(brandMap)) {
  fs.writeFileSync(brandMap,'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://ai.optiwork.co.kr/</loc></url></urlset>\n');
}
console.log('Daily pages and assets:',current.size);
