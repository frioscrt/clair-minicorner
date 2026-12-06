const { chromium, devices } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = process.env.ROOT || '/home/claude/clair-minicorner';
const PAGE = process.env.PAGE || 'games/your-idol/index.html';
const OUT = process.env.OUT || '/tmp/yi/out'; fs.mkdirSync(OUT, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png' };
const steps = JSON.parse(process.argv[2] || '[]');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'], deviceScaleFactor: +(process.env.DSF||3) });
  await ctx.route('http://g.test/**', r => { const u = new URL(r.request().url()); const f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ body: fs.readFileSync(f), contentType: types[path.extname(f)] || 'application/octet-stream' }); });
  const save = fs.readFileSync('/tmp/yi/save.json', 'utf8');
  await ctx.addInitScript(s => { if (!sessionStorage.x) { localStorage.setItem('minicorner-yourIdol-v1', s); localStorage.setItem('minicorner-yourIdol-sound', '{"sfx":false,"music":false}'); sessionStorage.x = 1; } }, save);
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://g.test/' + PAGE); for (const c of (process.env.CSS||'').split(',').filter(Boolean)) await p.addStyleTag({ path: c }); await p.waitForTimeout(800);
  for (const s of steps) {
    if (s.shot) await p.screenshot({ path: OUT + '/' + s.shot + '.png' });
    else if (s.click) { await p.click(s.click, { timeout: 3000 }).catch(e => console.log('noclick', s.click)); await p.waitForTimeout(400); }
    else if (s.js) await p.evaluate(s.js);
  }
  await b.close();
})();
