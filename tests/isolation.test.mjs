// node --test tests/isolation.test.mjs — тестовый браузер не может ничего отправить наружу, даже если заглушки страницы обойти.
// Адреса зарезервированы для примеров (.invalid, 192.0.2.0/24): боевые сервисы не упоминаются и при поломке защиты.
import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { launch, sleep } from "./isolated-chromium.mjs";

test("запросы страницы, веб-сокеты, сервис-воркер и IP упираются в локальный прокси", async () => {
  const out = mkdtempSync(tmpdir() + "/isolation-");
  const site = createServer((req, res) => {
    const sw = req.url === "/sw.js";
    res.writeHead(200, { "Content-Type": sw ? "text/javascript" : "text/html" });
    res.end(sw ? "self.onmessage = e => fetch('https://sw.invalid/').then(() => 'ok', () => 'blocked').then(r => e.source.postMessage(r));" : "<p>ok");
  });
  await new Promise(r => site.listen(0, "127.0.0.1", r));
  const b = await launch(out);
  try {
    await b.cdp("Page.navigate", { url: `http://127.0.0.1:${site.address().port}/` });
    await sleep(500);
    assert.equal(await b.ev("document.body.textContent.trim()"), "ok", "локальные страницы доступны");
    const got = await b.ev(`(async () => {
      const wait = (o, bad = 'onerror', good = 'onload') => new Promise(r => { o[bad] = () => r('blocked'); o[good] = () => r('ok'); });
      const xhr = url => { const x = new XMLHttpRequest(); x.open('POST', url); const p = wait(x); x.send('x'); return p; };
      const img = new Image(), pic = wait(img); img.src = 'https://img.invalid/x.png';
      const sw = await navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready);
      const reply = new Promise(r => { navigator.serviceWorker.onmessage = e => r(e.data); });
      sw.active.postMessage('go');
      return Promise.all([xhr('https://xhr.invalid/'), xhr('http://plain.invalid/').then(() => 'blocked'), xhr('https://192.0.2.1/'), pic,
        wait(new WebSocket('wss://ws.invalid/'), 'onerror', 'onopen'), wait(new EventSource('https://sse.invalid/'), 'onerror', 'onopen'), reply]);
    })()`);
    assert.deepEqual(got, Array(7).fill("blocked"));
    for (const host of ["xhr.invalid", "plain.invalid", "192.0.2.1", "img.invalid", "ws.invalid", "sse.invalid", "sw.invalid"]) {
      assert.ok(b.attempts.some(a => a.startsWith(host)), `${host}: попытка должна дойти до прокси, а не в сеть`);
    }
    await b.ev("fetch('https://fetch.invalid/', { method: 'POST', body: 'x' })");
    assert.equal((await b.ev("window.__sent")).length, 1, "обычный fetch страницы перехвачен заглушкой");
  } finally {
    b.close(); site.close(); site.closeAllConnections();
    await sleep(300);
    rmSync(out, { recursive: true, force: true, maxRetries: 5 });
  }
});

test("браузер в тестах запускается только через isolated-chromium.mjs", () => {
  const dir = new URL(".", import.meta.url);
  for (const f of readdirSync(dir).filter(f => f.endsWith(".mjs") && !["isolated-chromium.mjs", "isolation.test.mjs"].includes(f))) {
    assert.doesNotMatch(readFileSync(new URL(f, dir), "utf8"), /--headless|puppeteer|playwright/, f);
  }
});
