// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://tondungx.github.io',
  // pages from the previous version of the site, so saved links still land somewhere useful
  redirects: {
    '/experience': '/about/', '/skills': '/about/', '/contact': '/about/#contact',
    '/vi/experience': '/vi/about/', '/vi/skills': '/vi/about/', '/vi/contact': '/vi/about/#contact',
  },
});
