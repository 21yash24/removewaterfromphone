import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HOST = 'removewaterfromphone.com';
const KEY = '8d7e9b4a2f1c0e3d5a7b9c1e4f2a0d8b';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve(__dirname, '../public/sitemap.xml');

async function pingIndexNow() {
  try {
    console.log('📖 Reading sitemap.xml to extract URLs...');
    const sitemapContent = fs.readFileSync(SITEMAP_PATH, 'utf-8');
    const urlMatches = [...sitemapContent.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)];
    const urls = urlMatches.map(m => m[1]);

    console.log(`Found ${urls.length} URLs to submit to IndexNow...`);

    const payload = {
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: urls
    };

    console.log('🚀 Pinging IndexNow API (Bing, Yandex, Seznam, Naver)...');
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    if (response.ok || response.status === 200 || response.status === 202) {
      console.log(`✅ SUCCESS! IndexNow acknowledged ${urls.length} URLs (Status: ${response.status}). Search engine bots dispatched.`);
    } else {
      const text = await response.text();
      console.log(`⚠️ IndexNow response: Status ${response.status} - ${text}`);
    }
  } catch (error) {
    console.error('❌ Error pinging IndexNow:', error.message);
  }
}

pingIndexNow();
