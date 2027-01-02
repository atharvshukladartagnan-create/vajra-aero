// Records the landing films: node record.cjs <shot> <wide|tall> <frames> [only these frames, e.g. 0,48]
// The camera repeats after 72 frames, so record 72 and then ten more (72,73,...,81) for join.sh to blend into the start.
// Needs Playwright and ffmpeg. Build the page first: npm run film
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const T = { html: 'text/html', js: 'text/javascript', jpg: 'image/jpeg' }, W = 'Math.sin(t*Math.PI*2)', C = 'Math.cos(t*Math.PI*2)';
// Every camera move ends where it began, so the films loop.
const SHOT = {
  vikram: { model: 'lander', wide: `{az:46+${W}*16,el:9+${C}*4,d:11.6,y:2.5,oy:.07}`, tall: `{az:44+${W}*14,el:9+${C}*4,d:22,y:2.5,oy:.14}` },
  akash: { model: 'akash', mach: 0.9, wide: `{az:58+${W}*20,el:4+${C}*7,d:10.8,oy:.04,roll:${W}*5}`, tall: `{az:64+${W}*18,el:4+${C}*6,d:16,oy:.05,roll:${W}*5-26}` },
  tejas: { model: 'tejas', mach: 0.95, wide: `{az:46+${W}*18,el:7+${C}*6,d:13.6,y:2.1,oy:.07,roll:${W}*-6}`, tall: `{az:30+${W}*10,el:10+${C}*5,d:26,y:2.2,oy:.05,roll:${W}*-6-16}` },
  reentry: { model: 'capsule', wide: `{az:20+${W}*26,el:-4+${C}*8,d:17.5,oy:.06,roll:${W}*9+10}`, tall: `{az:20+${W}*26,el:-4+${C}*8,d:19,oy:.06,roll:${W}*9+8}` },
  agnibaan: { model: 'agnibaan', wide: `{az:60+${W}*22,el:-8+${C}*6,d:14.4,y:4.5,oy:.03,roll:${W}*6-30}`, tall: `{az:60+${W}*22,el:-6+${C}*6,d:21,y:4.2,oy:.03,roll:${W}*6-12}` },
};
(async () => {
  const [, , name, form, frames, only] = process.argv, s = SHOT[name], [w, h] = form === 'wide' ? [1280, 720] : [540, 960], out = path.join(__dirname, 'frames', name + '-' + form), root = path.join(__dirname, 'build'); fs.mkdirSync(out, { recursive: true });
  const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end('<style>*{margin:0}#stage{width:' + w + 'px;height:' + h + 'px}</style><div id="stage"></div><script src="page.js"></script>'); } const f = path.join(root, u); if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', T[f.split('.').pop()] || 'application/octet-stream'); r.end(fs.readFileSync(f)); }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', (e) => console.log('ERR', e.message.slice(0, 200))); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && console.log('LOG', m.text().slice(0, 300)));
  await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForFunction(() => window.film); await p.evaluate(([a, c]) => { film.start(a, eval('(t)=>(' + c + ')')); }, [{ model: s.model, mach: s.mach, w, h }, s[form]]); await p.waitForTimeout(1200);
  const list = only ? only.split(',').map(Number) : [...Array(+frames).keys()], t0 = Date.now();
  for (const [k, i] of list.entries()) { if (!k || i !== list[k - 1] + 1) await p.evaluate(([n, of]) => { film.seek(n, of); film.shot(); film.n = n; }, [i, +frames]); const r = await p.evaluate(() => film.shot()); r.forEach((d, j) => fs.writeFileSync(path.join(out, `${'abc'[j]}${String(i).padStart(4, '0')}.jpg`), Buffer.from(d.split(',')[1], 'base64'))); }
  console.log(name, form, list.length, 'frames', ((Date.now() - t0) / list.length / 1000).toFixed(2) + 's each'); await b.close(); srv.close();
})().catch((e) => { console.log('FAIL', process.argv[2], e.message.slice(0, 400)); process.exit(1); });
