import { defineConfig } from '@playwright/test';
import { sitePreset } from 'jrvs-works-ci/playwright';

/**
 * The app's browser specs, on the family's shared preset
 * (`jrvs-works-ci/playwright`: specs are `e2e/*.e2e.ts`, a desktop and a
 * Pixel 7 run each, a test that passes only on a retry fails CI, service
 * workers are blocked).
 *
 * CI serves the BUILT app (`vite preview` over `dist/`, which the `build`
 * gate has just made); locally the Vite dev server, reused when it is
 * already up on this port. Not 5173, so a dev server there keeps running.
 */
const port = 4410;

export default defineConfig(
  sitePreset({
    port,
    dev: `bunx vite --port ${port} --strictPort`,
    ci: `[ -d dist ] || bun run build; bunx vite preview --port ${port} --strictPort`,
  })
);
