import {defineConfig} from 'cf/config';

export default defineConfig({
  worker: {
    name: 'd3strukt0r-portfolio',
    compatibilityDate: '2025-04-04',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: './workers/app.ts',
    observability: {
      enabled: true,
    },
  },
});
