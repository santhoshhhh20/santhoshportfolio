import { defineConfig } from 'cf/config';
import * as entrypoint from './src/worker.ts' with { type: 'cf-worker' };

export default defineConfig({
  worker: {
    name: 'santhosh-portfolio',
    compatibilityDate: '2026-12-15',
    entrypoint,
    observability: { enabled: true, traces: { enabled: true } },
    assets: { notFoundHandling: 'single-page-application' },
  },
});
