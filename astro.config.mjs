import { defineConfig } from 'astro/config';
import initialismHints from './integrations/initialism-hints.mjs';

export default defineConfig({
  integrations: [initialismHints()],
  site: 'https://ledgine.app',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
