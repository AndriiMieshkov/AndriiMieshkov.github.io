/**
 * End-to-end QA for the portfolio: layout at 7 widths × 2 languages, links and assets,
 * the projects slider, navigation, galleries, the embedded game, subpath hosting and a11y basics.
 *
 * Usage: npm run qa   (builds first; needs Google Chrome installed)
 */
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';

const PORT = 4173;
const SUB_PORT = 4174;
const BASE = `http://localhost:${PORT}/`;
const SUB = `http://localhost:${SUB_PORT}/portfolio/`;

function serve(args) {
  const proc = spawn('npx', ['vite', 'preview', '--strictPort', ...args], { stdio: 'ignore' });
  return proc;
}
async function waitFor(url) {
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(url)).ok) return; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`server did not start: ${url}`);
}
const servers = [serve(['--port', String(PORT)]), serve(['--port', String(SUB_PORT), '--base', '/portfolio/'])];
process.on('exit', () => servers.forEach((s) => s.kill()));
await Promise.all([waitFor(BASE), waitFor(SUB)]);
const R = [];
const ok = (n, c, i = '') => R.push(`${c ? 'PASS' : 'FAIL'}  ${n}${i ? '  — ' + i : ''}`);
const scrollAll = async (p, vh) => { const h = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < h; y += vh / 2) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(50); } };
const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=user-gesture-required', '--enable-unsafe-swiftshader'] });

// 1. layout at every width, both languages
const DEVICES = [
  [2560, 1440], [1920, 1080], [1440, 900], [1280, 800], [1024, 768], [820, 1180], [768, 1024],
  [844, 390, true], [412, 915], [390, 844], [375, 667], [360, 800], [320, 568],
];
for (const [w, h, landscape] of DEVICES) for (const lang of ['en', 'pl']) {
  const m = w < 600 || !!landscape;
  const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: m, hasTouch: m });
  const errs = [], bad = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (x) => x.type() === 'error' && errs.push(x.text()));
  p.on('response', (r) => r.status() >= 400 && bad.push(r.status() + ' ' + r.url()));
  await p.goto(`${BASE}?lang=${lang}`, { waitUntil: 'networkidle' });
  await scrollAll(p, h); await p.waitForTimeout(900);
  const r = await p.evaluate(() => {
    const edge = [];
    for (const el of document.querySelectorAll('main *, header *, footer *')) {
      let a = el.parentElement, clipped = false;
      while (a && a !== document.body) { if (getComputedStyle(a).overflowX !== 'visible') { clipped = true; break; } a = a.parentElement; }
      if (clipped || el.closest('#mobile-menu')) continue;
      const q = el.getBoundingClientRect();
      if (q.width && (q.right > innerWidth + 0.5 || q.left < -0.5)) edge.push(el.tagName + '.' + String(el.className).slice(0, 30));
    }
    return {
      sw: document.documentElement.scrollWidth, iw: innerWidth, edge: edge.slice(0, 4),
      hidden: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity !== '1').length,
      broken: [...document.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src).slice(0, 3),
      lang: document.documentElement.lang,
      navOverflow: (() => { const n = document.querySelector('.nav__links'); return n && getComputedStyle(n).display !== 'none' ? n.scrollWidth > n.clientWidth + 1 || n.getBoundingClientRect().right > document.querySelector('.nav__actions').getBoundingClientRect().left : false; })(),
    };
  });
  const tag = `${w}×${h} ${lang}`;
  ok(`${tag}: no overflow / nothing past the edge`, r.sw <= r.iw && r.edge.length === 0, r.edge.join(', '));
  ok(`${tag}: no errors`, errs.length === 0, errs.join(' | '));
  ok(`${tag}: no failed requests`, bad.length === 0, bad.join(' | '));
  ok(`${tag}: all content revealed`, r.hidden === 0, `${r.hidden} hidden`);
  ok(`${tag}: no broken images`, r.broken.length === 0, r.broken.join(', '));
  ok(`${tag}: lang attr`, r.lang === lang);
  ok(`${tag}: desktop nav fits`, !r.navOverflow);
  await p.close();
}

// 2. links & assets
{
  const p = await b.newPage();
  await p.goto(BASE, { waitUntil: 'networkidle' });
  const miss = await p.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => !document.querySelector(h)));
  ok('in-page anchors resolve', miss.length === 0, miss.join(','));
  for (const u of ['cv/Andrii_Mieshkov_CV.pdf', 'play/card-duel/index.html', 'favicon.ico', 'site.webmanifest']) ok(`asset ${u}`, (await p.request.get(BASE + u)).status() === 200);
  const ext = await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="http"]')].map((a) => a.href))]);
  const extBad = [];
  for (const u of ext) { const s = (await p.request.get(u, { timeout: u.includes('onrender.com') ? 90000 : 30000, maxRedirects: 5 }) /* free Render API sleeps */.catch(() => null))?.status(); if (!s || (s >= 400 && !(s === 999 && u.includes('linkedin.com')))) extBad.push(`${s} ${u}`); }
  ok(`external links reachable (${ext.length})`, extBad.length === 0, extBad.join(' | '));
  ok('external links use noreferrer', await p.evaluate(() => [...document.querySelectorAll('a[target=_blank]')].every((a) => a.rel.includes('noreferrer'))));
  ok('no phone number on page', !(await p.evaluate(() => document.body.innerText.includes('792'))));
  const meta = await p.evaluate(() => ({
    og: [...document.querySelectorAll('meta[property^="og:image"]:not([property$="type"]):not([property$="width"]):not([property$="height"]):not([property$="alt"]), meta[name="twitter:image"], meta[property="og:url"]')].map((m) => m.content),
    html: document.documentElement.outerHTML,
  }));
  ok('link-preview URLs are absolute', meta.og.length >= 3 && meta.og.every((u) => u.startsWith('https://')), meta.og.join(' '));
  ok('link-preview image exists', (await p.request.get(BASE + 'og-image.jpg')).status() === 200);
  ok('no "frontend-focused" wording', !/frontend[- ]focused/i.test(meta.html));
  await p.close();
}

// 3. projects slider
{
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(BASE + '?lang=en', { waitUntil: 'networkidle' });
  await p.locator('#projects .slider').scrollIntoViewIfNeeded();
  const state = () => p.evaluate(() => {
    const vis = document.querySelector('.slider__slide[aria-hidden="false"]');
    return { title: vis?.querySelector('h3')?.textContent, count: document.querySelector('.slider__count').textContent.trim(), tr: document.querySelector('.slider__track').style.transform, visible: document.querySelectorAll('.slider__slide[aria-hidden="false"]').length };
  });
  const fit = () => p.evaluate(() => {
    const v = document.querySelector('.slider__viewport').getBoundingClientRect().height;
    const a = document.querySelector('.slider__slide[aria-hidden="false"]').getBoundingClientRect().height;
    return Math.abs(v - a) < 2;
  });
  await p.waitForTimeout(700);
  ok('slider height fits the thesis slide', await fit());
  let s0 = await state();
  ok('slider starts on thesis', s0.title?.startsWith('Heart Rate') && s0.count.startsWith('01'), JSON.stringify(s0));
  const next = p.locator('.slider__nav button').last(), prev = p.locator('.slider__nav button').nth(0);
  await next.click(); await p.waitForTimeout(900);
  let s1 = await state(); ok('next → PlayStats', s1.title?.startsWith('PlayStats'), JSON.stringify(s1));
  ok('slider height grows to fit PlayStats', await fit());
  await next.click(); await p.waitForTimeout(900);
  let s2 = await state(); ok('next from last loops to first (seamless jump back to real slide)', s2.title?.startsWith('Heart Rate') && s2.tr === 'translateX(-100%)', JSON.stringify(s2));
  await prev.click(); await p.waitForTimeout(900);
  let s3 = await state(); ok('prev from first loops to last', s3.title?.startsWith('PlayStats') && s3.tr === 'translateX(-200%)', JSON.stringify(s3));
  for (let i = 0; i < 7; i++) { await next.click(); await p.waitForTimeout(120); }
  await p.waitForTimeout(1200);
  let s4 = await state(); ok('rapid clicking never lands on a clone', s4.visible === 1 && ['translateX(-100%)', 'translateX(-200%)'].includes(s4.tr), JSON.stringify(s4));
  await p.click('#projects [role=tab]:has-text("Bachelor")'); await p.waitForTimeout(900);
  ok('tab selects slide', (await state()).title?.startsWith('Heart Rate'));
  await p.locator('#projects [role=tab]').first().focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900);
  ok('arrow key moves slider', (await state()).title?.startsWith('PlayStats'));
  const inertOk = await p.evaluate(() => [...document.querySelectorAll('.slider__slide[aria-hidden="true"]')].every((e) => e.inert));
  ok('hidden & clone slides are inert', inertOk);
  // viewer + lightbox inside slide
  await p.click('.slider__slide[aria-hidden="false"] .viewer__thumbs button:nth-child(2)');
  ok('viewer thumbnail switches', (await p.textContent('.slider__slide[aria-hidden="false"] .viewer__caption')).includes('Admin panel'));
  ok('no public link to the admin panel', !(await p.evaluate(() => [...document.querySelectorAll('a[href]')].some((a) => a.href.includes('/admin')))));
  await p.click('.slider__slide[aria-hidden="false"] .viewer__stage'); await p.waitForTimeout(400);
  const lbOpen = await p.evaluate(() => [...document.querySelectorAll('dialog.lightbox')].some((d) => d.open));
  ok('viewer lightbox opens', lbOpen);
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300);
  ok('ArrowRight in lightbox does not move the slider', (await state()).title?.startsWith('PlayStats'));
  await p.keyboard.press('Escape');
  ok('lightbox closes', !(await p.evaluate(() => [...document.querySelectorAll('dialog.lightbox')].some((d) => d.open))));
  await p.close();
  // swipe on mobile
  const m = await b.newPage({ viewport: { width: 375, height: 740 }, isMobile: true, hasTouch: true });
  await m.goto(BASE + '?lang=en', { waitUntil: 'networkidle' });
  await m.locator('#projects .slider__viewport').scrollIntoViewIfNeeded();
  const box = await m.locator('#projects .slider__viewport').boundingBox();
  const cdp = await m.context().newCDPSession(m);
  const touch = async (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const y = 400;
  await touch('touchStart', box.x + 300, y); await touch('touchMove', box.x + 200, y); await touch('touchMove', box.x + 60, y); await touch('touchEnd');
  await m.waitForTimeout(900);
  ok('swipe left moves slider', (await m.evaluate(() => document.querySelector('.slider__count').textContent.trim())).startsWith('02'));
  await m.close();
}

// 3b. localization: nothing user-facing may be identical in EN and PL except names and tech terms
{
  const collect = async (lang) => {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    await p.goto(`${BASE}?lang=${lang}`, { waitUntil: 'networkidle' });
    const r = await p.evaluate(() => {
      const out = new Set();
      for (const el of document.querySelectorAll('[aria-label],[alt],[title],[aria-roledescription]'))
        for (const a of ['aria-label', 'alt', 'title', 'aria-roledescription']) { const v = el.getAttribute(a); if (v) out.add(v); }
      for (const el of document.querySelectorAll('h1,h2,h3,h4,p,li,button,a,dt,dd,figcaption,span')) {
        if (el.children.length) continue;
        const v = el.textContent.trim(); if (v) out.add(v);
      }
      return [...out];
    });
    await p.close();
    return r;
  };
  const en = await collect('en'), pl = new Set(await collect('pl'));
  // English words that would only appear in an untranslated sentence or label
  const english = /\b(the|and|with|your|my|from|open|show|main|home|screenshot|gameplay|carousel|slide|previous|next|close|skip|download|copy|loading|restart|sound|playable ad|video)\b/i;
  const allowed = /^(Full-stack|Stack|Menu|PlayStats|GitHub|LinkedIn|Card Duel|VIEN|Stack Tower|Memory Flip|Hive Mind)$/;
  const leaks = en.filter((x) => pl.has(x) && english.test(x) && !allowed.test(x) && !/^[\w.\-]+\.[a-z]{2,}/.test(x));
  ok('PL: no untranslated English text or labels', leaks.length === 0, leaks.slice(0, 8).join(' | '));
}

// 3c. thesis demo video
{
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(BASE + '?lang=en', { waitUntil: 'networkidle' });
  await p.locator('#projects .slider').scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
  const v = '.slider__slide[aria-hidden="false"] video';
  const info = await p.evaluate((sel) => { const el = document.querySelector(sel); return el && { preload: el.preload, src: el.getAttribute('src'), loaded: performance.getEntriesByType('resource').some((r) => r.name.includes('hrm-demo.mp4')) }; }, v);
  ok('thesis slide opens on the demo video', !!info);
  ok('video is not downloaded before play', info && info.preload === 'none' && !info.loaded, JSON.stringify(info));
  ok('video file served', (await p.request.get(BASE + 'video/hrm-demo.mp4')).status() === 200);
  await p.evaluate((sel) => document.querySelector(sel).play(), v); await p.waitForTimeout(2000);
  const t = await p.evaluate((sel) => document.querySelector(sel).currentTime, v);
  ok('video plays', t > 0.5, `t=${t.toFixed(2)}`);
  await p.locator('.slider__nav button').last().click(); await p.waitForTimeout(900);
  ok('video pauses when the slide changes', await p.evaluate(() => [...document.querySelectorAll('.slider video')].every((x) => x.paused)));
  await p.close();
}

// 4. nav / menu / language / gallery / university
{
  const p = await b.newPage({ viewport: { width: 375, height: 700 }, isMobile: true, hasTouch: true });
  await p.goto(BASE + '?lang=en', { waitUntil: 'networkidle' });
  await p.click('.nav__burger');
  const items = await p.locator('#mobile-menu nav a').count();
  ok('mobile menu lists all 7 sections', items === 7, String(items));
  await p.click('#mobile-menu a[href="#university"]'); await p.waitForTimeout(3000);
  const top = await p.evaluate(() => document.getElementById('university').getBoundingClientRect().top);
  ok('menu link scrolls to University', !(await p.isVisible('#mobile-menu')) && top < 120 && top > 0, `top=${Math.round(top)}`);
  await p.click('.lang button:has-text("PL")');
  ok('PL toggle', (await p.textContent('#projects h2')) === 'Zbudowane samodzielnie' && (await p.textContent('#university h2')).startsWith('Czego'));
  await p.evaluate(() => localStorage.clear());
  await p.close();
  const d = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await d.goto(BASE + '?lang=en', { waitUntil: 'networkidle' });
  await d.locator('#vien .gallery').scrollIntoViewIfNeeded();
  ok('VIEN gallery starts with login', (await d.textContent('.gallery__caption')).startsWith('Sign-in'));
  await d.click('.gallery__arrow--next'); ok('VIEN gallery next', (await d.textContent('.gallery__counter')).trim().startsWith('02'));
  await d.click('.gallery__frame'); await d.waitForTimeout(300);
  ok('VIEN lightbox opens (refactored)', await d.evaluate(() => document.querySelector('#vien dialog').open));
  await d.keyboard.press('ArrowRight'); ok('VIEN lightbox arrow', (await d.textContent('.gallery__counter')).trim().startsWith('03'));
  await d.keyboard.press('Escape'); await d.waitForTimeout(200);
  ok('VIEN lightbox closes', !(await d.evaluate(() => document.querySelector('#vien dialog').open)));
  ok('WordPress in toolbox', (await d.textContent('#skills .bento')).includes('WordPress'));
  await d.click('.nav__links a[href="#university"]'); await d.waitForTimeout(2500);
  ok('desktop nav highlights University', (await d.getAttribute('.nav__links a[href="#university"]', 'class'))?.includes('is-active'));
  await d.close();
}

// 5. game (regression)
{
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(BASE + '?lang=en', { waitUntil: 'networkidle' });
  await p.locator('.playable').scrollIntoViewIfNeeded();
  await p.click('.playable__poster');
  await p.waitForFunction(() => !document.querySelector('.playable__status'), null, { timeout: 15000 }).catch(() => {});
  const f = p.frames().find((x) => x.url().includes('card-duel'));
  await p.waitForTimeout(1500);
  const st = await f.evaluate(() => ({ r: !!App.pixiApp, ctx: Howler.ctx && Howler.ctx.state }));
  ok('game runs with sound', st.r && st.ctx === 'running', JSON.stringify(st));
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(600);
  ok('game pauses off-screen', await f.evaluate(() => App.paused === true));
  ok('no game errors', errs.length === 0, errs.join(' | '));
  await p.close();
}

// 6. first load weight + subpath + a11y
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  await p.goto(BASE, { waitUntil: 'networkidle' });
  const r = await p.evaluate(() => { const res = performance.getEntriesByType('resource'); return { total: res.reduce((a, x) => a + x.transferSize, 0), game: res.some((x) => x.name.includes('/play/')) }; });
  ok('game not loaded on first paint', !r.game);
  ok('first load < 700 KB on mobile', r.total < 700_000, `${Math.round(r.total / 1024)} KB`);
  await p.close();
  const g = await b.newPage({ reducedMotion: 'reduce' });
  const bad = []; g.on('response', (x) => x.status() >= 400 && bad.push(x.url()));
  await g.goto(SUB, { waitUntil: 'networkidle' });
  await scrollAll(g, 720);
  ok('works under /portfolio/ subpath', bad.length === 0 && (await g.isVisible('.hero__title')), bad.join(' | '));
  ok('reduced motion: content visible', await g.evaluate(() => [...document.querySelectorAll('[data-reveal]')].every((e) => getComputedStyle(e).opacity === '1')));
  await g.locator('#projects .slider__nav button').last().click(); await g.waitForTimeout(400);
  await g.locator('#projects .slider__nav button').last().click(); await g.waitForTimeout(400);
  ok('reduced motion: slider still loops', (await g.evaluate(() => document.querySelector('.slider__track').style.transform)) === 'translateX(-100%)');
  await g.close();
  const a = await b.newPage();
  await a.goto(BASE + '?lang=en', { waitUntil: 'networkidle' });
  const unlabeled = await a.evaluate(() => [...document.querySelectorAll('button, a')].filter((el) => !el.closest('[inert]') && !(el.textContent.trim() || el.getAttribute('aria-label'))).map((el) => el.outerHTML.slice(0, 70)));
  ok('buttons/links have names', unlabeled.length === 0, unlabeled.join(' | '));
  ok('images have alt', await a.evaluate(() => [...document.querySelectorAll('img')].every((i) => i.hasAttribute('alt'))));
  ok('one h1', (await a.evaluate(() => document.querySelectorAll('h1').length)) === 1);
  const dupIds = await a.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return ids.filter((x, i) => ids.indexOf(x) !== i); });
  ok('no duplicate ids', dupIds.length === 0, dupIds.join(','));
  await a.close();
}
await b.close();
const failed = R.filter((r) => r.startsWith('FAIL'));
if (process.argv.includes('--verbose')) console.log(R.join('\n'));
else if (failed.length) console.log(failed.join('\n'));
console.log(`${R.length - failed.length} passed, ${failed.length} failed`);
process.exit(failed.length ? 1 : 0);
