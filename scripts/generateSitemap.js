const fs = require('fs');

const routes = [
  '/',
  '/home',
  '/website-development',
  '/app-development',
  '/digital-marketing',
  '/branding-designing',
  '/social-media-management',
  '/privacy-policy',
  '/term-conditions',
];

const baseURL = 'https://desertbyte.qa';

const sitemap = `
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `
  <url>
    <loc>${baseURL}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
`).join('')}
</urlset>
`;

fs.writeFileSync('../public/sitemap.xml', sitemap);
console.log('Sitemap generated successfully!');
