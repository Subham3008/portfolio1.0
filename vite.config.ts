import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { site } from './src/config/site';

// Root-relative assets and client routes share one HTML entry point.
const origin = site.url ? new URL(site.url).origin : '';
function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml(html) {
        const tags = [
          { name: 'description', content: site.seo.description },
          { name: 'keywords', content: site.seo.keywords },
          { property: 'og:type', content: 'website' },
          { property: 'og:title', content: site.seo.title },
          { property: 'og:description', content: site.seo.description },
          { name: 'twitter:card', content: site.socialBannerImage && origin ? 'summary_large_image' : 'summary' },
          { name: 'twitter:title', content: site.seo.title },
          { name: 'twitter:description', content: site.seo.description },
          ...(origin && site.socialBannerImage ? [
            { property: 'og:image', content: new URL(site.socialBannerImage, origin).href },
            { name: 'twitter:image', content: new URL(site.socialBannerImage, origin).href },
          ] : []),
        ];
        return { html: html.replace('</head>', `<title>${escapeHtml(site.seo.title)}</title>\n  </head>`),
          tags: tags.map(attrs => ({ tag: 'meta', attrs })) };
      },
      generateBundle() {
        if (!origin) return;
        const pages = ['/', '/projects', '/experience', '/contact', '/experiments'];
        if (site.writing.length) pages.push('/writing');
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source:
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p => `<url><loc>${origin}${p}</loc></url>`).join('')}</urlset>` });
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n` });
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
