// Renders the still pictures of the Portfolio opening from the built page:
//   public/img/portfolio/still.webp  shown before WebGL starts, or without it
//   public/img/portfolio/door.webp   the doorway strip on the home page
// Run after `npm run build`:  node tools/portfolio-stills.cjs   (needs Playwright, and Python with Pillow)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const root = path.resolve('dist'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pf-'));
const type = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await p.goto(`http://localhost:${srv.address().port}/portfolio/`);
  await p.waitForFunction(() => window.__stage);
  await p.addStyleTag({ content: '.gs-shade,.gs-in,.ph{display:none!important}' });
  const shot = async (name, ...a) => { await p.evaluate((a) => window.__stage.at(...a), a); await p.screenshot({ path: path.join(tmp, name + '.png') }); };
  await shot('still', 0, 1.9); await shot('a', 3, 2); await shot('b', 5, 1.2);
  await b.close(); srv.close();
  execFileSync('python3', ['-c', `
from PIL import Image, ImageChops
import sys
t = sys.argv[1] + '/'; o = 'public/img/portfolio/'
Image.open(t + 'still.png').convert('RGB').save(o + 'still.webp', quality=74, method=6)
door = Image.new('RGB', (2000, 720), (3, 12, 13))
bed = Image.open(t + 'b.png').convert('RGB').crop((0, 590, 1440, 900)).resize((2000, 430), Image.LANCZOS)
door.paste(bed, (0, 340))
def put(name, box, x, y, w):
    im = Image.open(t + name + '.png').convert('RGB').crop(box); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    area = (x, y, x + im.width, y + im.height); door.paste(ImageChops.lighter(door.crop(area), im), area)
put('a', (500, 120, 1300, 690), 640, 40, 740)
put('b', (520, 80, 1440, 690), 1240, 100, 740)
door.save(o + 'door.webp', quality=78, method=6)
`, tmp]);
});
