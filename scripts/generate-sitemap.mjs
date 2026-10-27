import fs from 'fs';

const baseUrl = 'https://removewaterfromphone.com';
const today = new Date().toISOString().split('T')[0];

const guides = JSON.parse(fs.readFileSync('src/data/guides.json', 'utf8'));
const languages = JSON.parse(fs.readFileSync('src/data/languages.json', 'utf8'));
const devices = JSON.parse(fs.readFileSync('src/data/devices.json', 'utf8'));

// Core high-value tools and guide pages
const core = [
  { url: '/', p: '1.0', f: 'daily' },
  { url: '/water-eject/', p: '0.9', f: 'weekly' },
  { url: '/dust-cleaner/', p: '0.8', f: 'weekly' },
  { url: '/earbuds-cleaner/', p: '0.8', f: 'weekly' },
  { url: '/speaker-test/', p: '0.9', f: 'weekly' },
  { url: '/mic-test/', p: '0.9', f: 'weekly' },
  { url: '/tone-generator/', p: '0.9', f: 'weekly' },
  { url: '/drying-time-calculator/', p: '0.9', f: 'weekly' },
  { url: '/how-to-remove-water-from-phone/', p: '0.95', f: 'weekly' },
  { url: '/water-eject-sound/', p: '0.95', f: 'weekly' },
  { url: '/phone-speaker-cleaner/', p: '0.95', f: 'weekly' },
  { url: '/fix-my-speakers/', p: '0.95', f: 'weekly' },
  { url: '/water-eject-shortcut/', p: '0.95', f: 'weekly' },
  { url: '/water-eject-android/', p: '0.95', f: 'weekly' },
  { url: '/water-eject-vibration/', p: '0.9', f: 'weekly' },
  { url: '/vibrate-to-remove-water-from-phone/', p: '0.9', f: 'weekly' },
  { url: '/remove-water-from-airpods/', p: '0.95', f: 'weekly' },
  { url: '/about/', p: '0.7', f: 'monthly' },
  { url: '/contact/', p: '0.7', f: 'monthly' },
  { url: '/privacy-policy/', p: '0.5', f: 'monthly' },
  { url: '/terms-of-service/', p: '0.5', f: 'monthly' },
  { url: '/disclaimer/', p: '0.5', f: 'monthly' }
];

let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

// Core pages (all normalized with trailing slashes)
core.forEach(c => {
  const fullUrl = c.url === '/' ? `${baseUrl}/` : `${baseUrl}${c.url}`;
  sitemapXml += `  <url>\n    <loc>${fullUrl}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${c.f}</changefreq>\n    <priority>${c.p}</priority>\n  </url>\n`;
});

// High-value international language landing hubs
languages.forEach(l => {
  sitemapXml += `  <url>\n    <loc>${baseUrl}/${l.code}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.95</priority>\n  </url>\n`;
});

// Emergency guides
guides.forEach(g => {
  sitemapXml += `  <url>\n    <loc>${baseUrl}/guide/${g.slug}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
});

// Clean Device Models (Acoustic Ejection Profiles)
devices.forEach(d => {
  sitemapXml += `  <url>\n    <loc>${baseUrl}/clean/${d.slug}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
});

sitemapXml += `</urlset>\n`;

// Standard Google-compliant sitemap index
const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${baseUrl}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`;

// Write to public/
fs.writeFileSync('public/sitemap.xml', sitemapXml);
fs.writeFileSync('public/sitemap-index.xml', sitemapIndexXml);

// Write to dist/ as well if it exists
if (fs.existsSync('dist')) {
  fs.writeFileSync('dist/sitemap.xml', sitemapXml);
  fs.writeFileSync('dist/sitemap-index.xml', sitemapIndexXml);
}

console.log(`✅ Generated valid sitemap.xml with ${core.length + languages.length + guides.length + devices.length} high-authority URLs.`);
console.log(`✅ Generated compliant sitemap-index.xml referencing ${baseUrl}/sitemap.xml.`);
