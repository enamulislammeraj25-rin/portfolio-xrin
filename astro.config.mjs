import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://enamul-islam-meraj.vercel.app',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
});
