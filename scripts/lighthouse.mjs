// Scores the built site on mobile and desktop, one page at a time so runs do not slow each other down.
// Usage: npm run lighthouse            all pages
//        npm run lighthouse -- home    pages whose name contains "home"
import { launch } from 'chrome-launcher';
import lighthouse, { desktopConfig } from 'lighthouse';
import { serveDist } from './serve-dist.mjs';

const pages = { home: '/', ledgerlabs: '/work/ledgerlabs/', trading: '/work/trading-workstation/', websites: '/work/websites/', restaurant: '/demos/restaurant/', driving: '/demos/driving-school/' };
const minimum = { performance: 95, accessibility: 100, 'best-practices': 100, seo: 100 };
const wanted = process.argv[2] ?? '';
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

const { server, url } = await serveDist();
const chrome = await launch({ chromePath: process.platform === 'win32' ? edge : undefined, chromeFlags: ['--headless=new'] });
const rows = [];
let failed = false;
for (const [name, path] of Object.entries(pages).filter(([n]) => n.includes(wanted))) {
  for (const mode of ['mobile', 'desktop']) {
    const { lhr } = await lighthouse(url + path, { port: chrome.port, logLevel: 'error', onlyCategories: Object.keys(minimum) }, mode === 'desktop' ? desktopConfig : undefined);
    const score = Object.fromEntries(Object.entries(lhr.categories).map(([k, c]) => [k, Math.round(c.score * 100)]));
    const value = (id) => lhr.audits[id].displayValue;
    rows.push({ page: name, mode, ...score, FCP: value('first-contentful-paint'), LCP: value('largest-contentful-paint'), CLS: value('cumulative-layout-shift'), TBT: value('total-blocking-time'), size: value('total-byte-weight').replace('Total size was ', '') });
    for (const [category, least] of Object.entries(minimum)) {
      // Demos show invented businesses, so they are hidden from search engines on purpose.
      if (category === 'seo' && path.startsWith('/demos/')) continue;
      if (score[category] < least) {
        failed = true;
        const why = lhr.categories[category].auditRefs.map((r) => lhr.audits[r.id]).filter((a) => a.score !== null && a.score < 0.9).map((a) => a.id);
        console.log(`${name} ${mode}: ${category} is ${score[category]}, needs ${least}: ${why.join(', ')}`);
      }
    }
  }
}
console.table(rows);
try { chrome.kill(); } catch { /* Windows can hold the temporary profile open */ }
server.close();
process.exit(failed ? 1 : 0);
