import fs from 'fs';

const baseUrl = 'https://removewaterfromphone.com';
const today = new Date().toISOString().split('T')[0];

const devices = JSON.parse(fs.readFileSync('src/data/devices.json', 'utf8'));
const guides = JSON.parse(fs.readFileSync('src/data/guides.json', 'utf8'));
const languages = JSON.parse(fs.readFileSync('src/data/languages.json', 'utf8'));

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

// Core pages
const core = [
  { url: '/', p: '1.0', f: 'daily' },
  { url: '/water-eject', p: '0.9', f: 'weekly' },
  { url: '/dust-cleaner', p: '0.8', f: 'weekly' },
  { url: '/earbuds-cleaner', p: '0.8', f: 'weekly' },
  { url: '/speaker-test', p: '0.8', f: 'weekly' },
  { url: '/mic-test', p: '0.9', f: 'weekly' },
  { url: '/tone-generator', p: '0.9', f: 'weekly' },
  { url: '/drying-time-calculator', p: '0.9', f: 'weekly' },
  { url: '/how-to-remove-water-from-phone', p: '0.95', f: 'weekly' },
  { url: '/water-eject-sound', p: '0.95', f: 'weekly' },
  { url: '/phone-speaker-cleaner', p: '0.95', f: 'weekly' },
  { url: '/fix-my-speakers', p: '0.95', f: 'weekly' },
  { url: '/water-eject-shortcut', p: '0.95', f: 'weekly' },
  { url: '/water-eject-android', p: '0.95', f: 'weekly' },
  { url: '/water-eject-vibration', p: '0.9', f: 'weekly' },
  { url: '/vibrate-to-remove-water-from-phone', p: '0.9', f: 'weekly' },
  { url: '/remove-water-from-airpods', p: '0.9', f: 'weekly' },
  { url: '/about', p: '0.7', f: 'monthly' },
  { url: '/contact', p: '0.7', f: 'monthly' },
  { url: '/privacy-policy', p: '0.5', f: 'monthly' },
  { url: '/terms-of-service', p: '0.5', f: 'monthly' },
  { url: '/disclaimer', p: '0.5', f: 'monthly' }
];

core.forEach(c => {
  xml += `  <url>\n    <loc>${baseUrl}${c.url}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${c.f}</changefreq>\n    <priority>${c.p}</priority>\n  </url>\n`;
});

// Languages
languages.forEach(l => {
  xml += `  <url>\n    <loc>${baseUrl}/${l.code}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.95</priority>\n  </url>\n`;
});

// Guides
guides.forEach(g => {
  xml += `  <url>\n    <loc>${baseUrl}/guide/${g.slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
});

// Devices
devices.forEach(d => {
  xml += `  <url>\n    <loc>${baseUrl}/clean/${d.slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
});

xml += `</urlset>\n`;

// Write to public/
fs.writeFileSync('public/sitemap.xml', xml);
fs.writeFileSync('public/sitemap-index.xml', xml);

// Write to dist/ as well if it exists
if (fs.existsSync('dist')) {
  fs.writeFileSync('dist/sitemap.xml', xml);
  fs.writeFileSync('dist/sitemap-index.xml', xml);
}

console.log(`Generated sitemaps (sitemap.xml and sitemap-index.xml) with ${core.length + languages.length + guides.length + devices.length} URLs!`);
