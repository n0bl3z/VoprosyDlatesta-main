// Единственный способ запустить браузер в тестах. Наружу не выходит ничего: с момента старта процесса весь трафик
// (страницы, fetch, веб-сокеты, сервис-воркеры, запросы по IP) идёт в локальный прокси, который всё отклоняет и записывает.
// Мимо прокси проходят только file:// и 127.0.0.1. Поверх этого до первого скрипта страницы подменены Firebase и fetch.
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFileSync, writeFileSync, rmSync } from "node:fs";

export const sleep = ms => new Promise(r => setTimeout(r, ms));

const MOCKS = `(() => {
  const sent = window.__sent = []; // что страница хотела отправить: без адресов, чтобы не печатать секреты
  window.fetch = async (url, o = {}) => { sent.push({ via: 'fetch', method: o.method || 'GET', body: o.body }); return { ok: true, json: async () => null }; };
  navigator.sendBeacon = () => { sent.push({ via: 'beacon' }); return true; };
  const ref = path => {
    const write = op => async value => { sent.push({ via: 'firebase', op, path, value }); };
    return { once: async () => ({ val: () => null }), on() {}, off() {}, set: write('set'), update: write('update'),
      push: write('push'), remove: write('remove'), onDisconnect: () => ({ remove: async () => {} }) };
  };
  window.firebase = { initializeApp() {}, database: () => ({ ref }) };
  window.firebase.database.ServerValue = { increment: n => n };
})();`;

export async function refusingProxy() {
  const attempts = [];
  const server = createServer((req, res) => { attempts.push(new URL(req.url, "http://proxy").host); res.writeHead(403).end(); });
  server.on("connect", (req, socket) => { attempts.push(req.url); socket.on("error", () => {}); socket.end("HTTP/1.1 403 Forbidden\r\n\r\n"); });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  return { attempts, port: server.address().port, close: () => { server.close(); server.closeAllConnections(); } };
}

export const isolationFlags = port => [`--proxy-server=http://127.0.0.1:${port}`, "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1",
  "--force-webrtc-ip-handling-policy=disable_non_proxied_udp", "--disable-quic", "--disable-background-networking", "--disable-component-update", "--disable-sync", "--no-first-run"];

export async function launch(out, name = "profile") {
  const profile = `${out}/${name}`;
  rmSync(profile, { recursive: true, force: true });
  const proxy = await refusingProxy();
  const chrome = spawn("chromium", ["--headless", "--no-sandbox", "--disable-gpu", ...isolationFlags(proxy.port),
    "--remote-debugging-port=0", "--user-data-dir=" + profile, "about:blank"], { stdio: "ignore" });
  process.on("exit", () => chrome.kill());
  let targets; // порт свой у каждого запуска, чтобы не подключиться к чужому браузеру
  for (let i = 0; i < 75 && !targets?.length; i++) {
    await sleep(200);
    try { targets = await (await fetch(`http://127.0.0.1:${readFileSync(profile + "/DevToolsActivePort", "utf8").split("\n")[0]}/json`)).json(); } catch {}
  }
  const port = readFileSync(profile + "/DevToolsActivePort", "utf8").split("\n")[0], tabs = [];
  // ещё одна вкладка того же профиля; заглушки в ней стоят до первой страницы
  const newTab = async () => attach(await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json(), out, tabs);
  const first = await attach(targets.find(t => t.type === "page"), out, tabs);
  return { ...first, newTab, attempts: proxy.attempts, close: () => { tabs.forEach(ws => ws.close()); chrome.kill(); proxy.close(); } };
}

async function attach(target, out, tabs) {
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  tabs.push(ws);
  await new Promise(r => { ws.onopen = r; });
  let id = 0;
  const pending = {}, errors = [];
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; }
    if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  };
  const cdp = (method, params = {}) => new Promise(r => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  const ev = async expr => {
    const r = await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result?.exceptionDetails) throw new Error(expr + " -> " + r.result.exceptionDetails.exception?.description);
    return r.result?.result?.value;
  };
  const shot = async (file, w, h) => {
    await cdp("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
    await sleep(400);
    writeFileSync(`${out}/${file}.png`, Buffer.from((await cdp("Page.captureScreenshot")).result.data, "base64"));
  };
  await cdp("Runtime.enable");
  await cdp("Page.enable");
  await cdp("Page.addScriptToEvaluateOnNewDocument", { source: MOCKS });
  return { cdp, ev, shot, errors };
}
