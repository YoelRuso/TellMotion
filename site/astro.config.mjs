import {defineConfig} from 'astro/config';

// deploy-site.yml sets both from the Pages settings. By hand: SITE_URL=https://<user>.github.io BASE_PATH=/tellmotion/ npm run build
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  devToolbar: {enabled: false},
});
