import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://jasapindahanmalang.my.id', integrations: [sitemap()] });
