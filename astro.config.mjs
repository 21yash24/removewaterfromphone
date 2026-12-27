import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://removewaterfromphone.com',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});
