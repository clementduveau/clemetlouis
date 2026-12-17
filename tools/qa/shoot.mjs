#!/usr/bin/env node
/**
 * Screenshot and audit tool for the clemetlouis page.
 *
 * Usage:
 *   node tools/qa/shoot.mjs <page: file path or http(s) URL> <outDir> [--only mobile,desktop] [--no-axe] [--no-slices]
 *
 * For each viewport it writes:
 *   <outDir>/<viewport>-fold.png   first screen only, at native pixel density
 *   <outDir>/<viewport>-full.png   whole page
 *   <outDir>/<viewport>-NN.png     (mobile only) page cut into screen-height slices
 *   <outDir>/axe-<viewport>.json   axe-core violations (unless --no-axe)
 *   <outDir>/console.txt           browser console and page errors
 *
 * Chrome is the system Google Chrome; set CHROME_PATH to use another binary.
 */
import puppeteer from 'puppeteer-core';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME_PATH || '/usr/sbin/google-chrome';

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('Usage: node tools/qa/shoot.mjs <page> <outDir> [--only mobile,desktop] [--no-axe] [--no-slices]');
  process.exit(1);
}
const target = args[0];
const outDir = resolve(args[1]);
const onlyIdx = args.indexOf('--only');
const only = onlyIdx > -1 ? args[onlyIdx + 1].split(',') : null;
const runAxe = !args.includes('--no-axe');
const makeSlices = !args.includes('--no-slices');

const VIEWPORTS = {
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  tablet: { width: 768, height: 1024, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1 },
};

const url = /^https?:\/\//.test(target) ? target : pathToFileURL(resolve(target)).href;
mkdirSync(outDir, { recursive: true });
const logLines = [];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--font-render-hinting=none'],
});

let failed = false;

for (const [name, vp] of Object.entries(VIEWPORTS)) {
  if (only && !only.includes(name)) continue;

  const page = await browser.newPage();
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logLines.push(`[${name}] console.${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => logLines.push(`[${name}] pageerror: ${e.message}`));
  page.on('requestfailed', (r) => logLines.push(`[${name}] requestfailed: ${r.url()} ${r.failure()?.errorText ?? ''}`));

  await page.setViewport(vp);
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 }).catch((e) => logLines.push(`[${name}] navigation: ${e.message}`));
  await page.evaluate(() => document.fonts.ready);
  // Force every scroll-reveal element to appear, then return to the top.
  await page.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
  await page.evaluate(async (step) => {
    const total = document.documentElement.scrollHeight;
    for (let y = 0; y < total; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 600));
  }, Math.round(vp.height * 0.8));
  await new Promise((r) => setTimeout(r, 400));

  await page.screenshot({ path: join(outDir, `${name}-fold.png`) });
  await page.screenshot({ path: join(outDir, `${name}-full.png`), fullPage: true });

  const sliceDir = join(outDir, `${name}-slices`);
  if (name === 'mobile' && makeSlices) {
    rmSync(sliceDir, { recursive: true, force: true });
    mkdirSync(sliceDir, { recursive: true });
    const tile = vp.height * vp.deviceScaleFactor;
    const width = Number(execFileSync('magick', ['identify', '-format', '%w', join(outDir, `${name}-full.png`)]).toString());
    execFileSync('magick', [join(outDir, `${name}-full.png`), '-crop', `${width}x${tile}`, '+repage', join(sliceDir, 'slice-%02d.png')]);
  }

  const metrics = await page.evaluate(() => ({
    scrollHeight: document.documentElement.scrollHeight,
    title: document.title,
    lang: document.documentElement.lang,
    h1: document.querySelectorAll('h1').length,
    images: [...document.images].map((i) => ({ src: i.getAttribute('src'), alt: i.getAttribute('alt'), w: i.naturalWidth, h: i.naturalHeight })),
  }));

  if (runAxe) {
    await page.addScriptTag({ content: readFileSync(join(here, 'node_modules/axe-core/axe.min.js'), 'utf8') });
    const axe = await page.evaluate(async () => {
      const r = await window.axe.run(document, { resultTypes: ['violations'] });
      return r.violations.map((v) => ({
        id: v.id, impact: v.impact, help: v.help, tags: v.tags,
        nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
      }));
    });
    writeFileSync(join(outDir, `axe-${name}.json`), JSON.stringify(axe, null, 2));
    for (const v of axe) {
      if (v.impact === 'serious' || v.impact === 'critical') failed = true;
      console.log(`axe [${name}] ${v.impact} ${v.id}: ${v.nodes.length} node(s) - ${v.help}`);
    }
  }

  console.log(`${name}: ${metrics.scrollHeight}px tall, title "${metrics.title}", lang "${metrics.lang}", h1 x${metrics.h1}, ${metrics.images.length} image(s)`);
  await page.close();
}

writeFileSync(join(outDir, 'console.txt'), logLines.length ? logLines.join('\n') + '\n' : 'No console errors, warnings or failed requests.\n');
console.log(logLines.length ? `${logLines.length} console line(s), see ${join(outDir, 'console.txt')}` : 'console: clean');

await browser.close();
process.exit(failed ? 2 : 0);
