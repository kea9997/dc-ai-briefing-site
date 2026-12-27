import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://daily.optiwork.co.kr',
  base: '/',
  markdown: {
    syntaxHighlight: false,
  },
});
