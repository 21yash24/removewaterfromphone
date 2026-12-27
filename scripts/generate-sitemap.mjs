import fs from 'fs';
import { execFileSync } from 'child_process';

const baseUrl = 'https://removewaterfromphone.com';

// On shallow CI clones (e.g. Cloudflare Workers Builds --depth=1), git log reports
// HEAD date for every file. Preserve the committed public/sitemap.xml with real dates.
function isShallowClone() {
  try {
    const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (shallow === 'true') return true;
    const count = parseInt(
      execFileSync('git', ['rev-list', '--count', 'HEAD'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim(),
      10
    );
    return !Number.isFinite(count) || count <= 5;
  } catch {
    return true;
  }
}

if (isShallowClone() && fs.existsSync('public/sitemap.xml')) {
  if (fs.existsSync('dist')) {
    fs.copyFileSync('public/sitemap.xml', 'dist/sitemap.xml');
  }
  console.log('Shallow clone detected — preserved committed public/sitemap.xml with real historical lastmod dates.');
  process.exit(0);
}

function gitLastMod(relPath, fallback = '2026-11-01') {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', relPath], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : fallback;
  } catch {
    return fallback;
  }
}

const guides = JSON.parse(fs.readFileSync('src/data/guides.json', 'utf8'));
const languages = JSON.parse(fs.readFileSync('src/data/languages.json', 'utf8'));
const devices = JSON.parse(fs.readFileSync('src/data/devices.json', 'utf8'));

// Real per-source lastmod dates from git history (never fake uniform "today")
const core = [
  { url: '/', src: 'src/pages/index.astro', p: '1.0', f: 'weekly' },
  { url: '/water-eject/', src: 'src/pages/[mode].astro', p: '0.9', f: 'monthly' },
  { url: '/dust-cleaner/', src: 'src/pages/[mode].astro', p: '0.8', f: 'monthly' },
  { url: '/earbuds-cleaner/', src: 'src/pages/[mode].astro', p: '0.8', f: 'monthly' },
  { url: '/speaker-test/', src: 'src/pages/speaker-test.astro', p: '0.9', f: 'monthly' },
  { url: '/mic-test/', src: 'src/pages/mic-test.astro', p: '0.9', f: 'monthly' },
  { url: '/tone-generator/', src: 'src/pages/tone-generator.astro', p: '0.9', f: 'monthly' },
  { url: '/drying-time-calculator/', src: 'src/pages/drying-time-calculator.astro', p: '0.9', f: 'monthly' },
  { url: '/how-to-remove-water-from-phone/', src: 'src/pages/how-to-remove-water-from-phone.astro', p: '0.95', f: 'monthly' },
  { url: '/water-eject-sound/', src: 'src/pages/water-eject-sound.astro', p: '0.9', f: 'monthly' },
  { url: '/phone-speaker-cleaner/', src: 'src/pages/phone-speaker-cleaner.astro', p: '0.9', f: 'monthly' },
  { url: '/fix-my-speakers/', src: 'src/pages/fix-my-speakers.astro', p: '0.9', f: 'monthly' },
  { url: '/water-eject-shortcut/', src: 'src/pages/water-eject-shortcut.astro', p: '0.95', f: 'monthly' },
  { url: '/water-eject-android/', src: 'src/pages/water-eject-android.astro', p: '0.95', f: 'monthly' },
  { url: '/water-eject-vibration/', src: 'src/pages/water-eject-vibration.astro', p: '0.9', f: 'monthly' },
  { url: '/vibrate-to-remove-water-from-phone/', src: 'src/pages/vibrate-to-remove-water-from-phone.astro', p: '0.9', f: 'monthly' },
  { url: '/remove-water-from-airpods/', src: 'src/pages/remove-water-from-airpods.astro', p: '0.95', f: 'monthly' },
  { url: '/about/', src: 'src/pages/about.astro', p: '0.6', f: 'yearly' },
  { url: '/contact/', src: 'src/pages/contact.astro', p: '0.6', f: 'yearly' },
  { url: '/privacy-policy/', src: 'src/pages/privacy-policy.astro', p: '0.4', f: 'yearly' },
  { url: '/terms-of-service/', src: 'src/pages/terms-of-service.astro', p: '0.4', f: 'yearly' },
  { url: '/disclaimer/', src: 'src/pages/disclaimer.astro', p: '0.4', f: 'yearly' },
];

const langMod = gitLastMod('src/data/languages.json');
const guidesMod = gitLastMod('src/data/guides.json');
const devicesMod = gitLastMod('src/data/devices.json');

let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

core.forEach((c) => {
  const fullUrl = c.url === '/' ? `${baseUrl}/` : `${baseUrl}${c.url}`;
  sitemapXml += `  <url>\n    <loc>${fullUrl}</loc>\n    <lastmod>${gitLastMod(c.src)}</lastmod>\n    <changefreq>${c.f}</changefreq>\n    <priority>${c.p}</priority>\n  </url>\n`;
});

languages.forEach((l) => {
  sitemapXml += `  <url>\n    <loc>${baseUrl}/${l.code}/</loc>\n    <lastmod>${langMod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;
});

guides.forEach((g) => {
  sitemapXml += `  <url>\n    <loc>${baseUrl}/guide/${g.slug}/</loc>\n    <lastmod>${guidesMod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
});

devices.forEach((d) => {
  sitemapXml += `  <url>\n    <loc>${baseUrl}/clean/${d.slug}/</loc>\n    <lastmod>${devicesMod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
});

sitemapXml += `</urlset>\n`;

fs.writeFileSync('public/sitemap.xml', sitemapXml);
if (fs.existsSync('dist')) {
  fs.writeFileSync('dist/sitemap.xml', sitemapXml);
}

console.log(`Generated sitemap.xml with ${core.length + languages.length + guides.length + devices.length} URLs using real git lastmod dates.`);
