import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ledgine.app',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
