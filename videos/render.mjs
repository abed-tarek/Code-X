// Draw a video and join it with its sound:
//
//   node videos/render.mjs <video name> <folder with the output of voice.py> <en|ar>
//
// It needs `npx vite --port 5174` running, ffmpeg, and Playwright.
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const [name, folder, lang] = process.argv.slice(2);
const FPS = 30;
const WORKERS = 4;
const timeline = JSON.parse(readFileSync(join(folder, `timeline-${lang}.json`), 'utf8'));
const frames = Math.round(timeline.length * FPS);
const part = (i) => join(folder, `part-${lang}-${i}.mp4`);

const browser = await chromium.launch();
await Promise.all(Array.from({ length: WORKERS }, async (_, i) => {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (error) => { throw error; });
  await page.goto(`http://localhost:5174/videos/index.html?video=${name}`);
  await page.waitForFunction(() => window.setTimeline);
  const { sounds } = await page.evaluate(([lang, timeline]) => window.setTimeline(lang, timeline), [lang, timeline]);
  if (i === 0) writeFileSync(join(folder, `sounds-${lang}.json`), JSON.stringify(sounds));

  const ffmpeg = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-threads', '1',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', part(i)], { stdio: ['pipe', 'inherit', 'inherit'] });
  const [first, last] = [Math.floor((frames * i) / WORKERS), Math.floor((frames * (i + 1)) / WORKERS)];
  for (let frame = first; frame < last; frame++) {
    await page.evaluate((t) => window.seek(t), frame / FPS);
    const picture = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ffmpeg.stdin.write(picture)) await once(ffmpeg.stdin, 'drain');
  }
  ffmpeg.stdin.end();
  const [code] = await once(ffmpeg, 'close');
  if (code) throw new Error(`ffmpeg stopped with ${code}`);
}));
await browser.close();

execFileSync('python3', [join(dirname(fileURLToPath(import.meta.url)), 'mix.py'), folder, lang], { stdio: 'inherit' });
writeFileSync(join(folder, `parts-${lang}.txt`), Array.from({ length: WORKERS }, (_, i) => `file '${part(i)}'`).join('\n'));
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(folder, `parts-${lang}.txt`), '-i', join(folder, `mix-${lang}.wav`),
  '-c:v', 'copy', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', join(folder, `${name}-${lang}.mp4`)], { stdio: 'inherit' });
