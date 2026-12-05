import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const PROJECT_DIR = path.resolve("hyperframes-workspace/projects/apothecary-promo");
const OUT_DIR = path.join(PROJECT_DIR, "assets/mockups");
const QA_DIR = path.join(PROJECT_DIR, ".hyperframes/mockup-qa");
const CHROME_BIN =
  "/root/.cache/hyperframes/chrome/chrome-headless-shell/linux-158.0.8127.88/chrome-headless-shell-linux64/chrome-headless-shell";

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(QA_DIR, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "application/javascript",
  ".css": "text/css",
};

// 1. Start tiny local static server for project assets
const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  const filePath = path.join(PROJECT_DIR, urlPath);
  if (!filePath.startsWith(PROJECT_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;
const targetUrl = `http://127.0.0.1:${port}/scripts/_baker.html`;

// 2. Spawn Chrome Headless Shell on ephemeral debug port
const chrome = spawn(CHROME_BIN, [
  "--headless",
  "--no-sandbox",
  "--disable-gpu",
  "--disable-dev-shm-usage",
  "--remote-debugging-port=0",
  "about:blank",
]);

const debugPort = await new Promise((resolve, reject) => {
  let buf = "";
  const timer = setTimeout(() => reject(new Error("Chrome debug port timeout")), 15000);
  chrome.stderr.on("data", (chunk) => {
    buf += chunk.toString();
    const m = buf.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//);
    if (m) {
      clearTimeout(timer);
      resolve(Number(m[1]));
    }
  });
  chrome.on("exit", (code) => {
    clearTimeout(timer);
    reject(new Error(`Chrome exited early with code ${code}: ${buf}`));
  });
});

let ws;
try {
  const targets = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((r) => r.json());
  const pageTarget = targets.find((t) => t.type === "page") || targets[0];
  ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });

  let msgId = 0;
  const pending = new Map();
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data.toString());
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    }
  });

  const cdp = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++msgId;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  await cdp("Page.enable");
  await cdp("Page.navigate", { url: targetUrl });

  // Poll until __BAKE_DONE or __BAKE_ERROR
  const start = Date.now();
  while (Date.now() - start < 45000) {
    const check = await cdp("Runtime.evaluate", {
      expression: "JSON.stringify({ done: !!window.__BAKE_DONE, err: window.__BAKE_ERROR || null, st: document.getElementById('status')?.textContent })",
      returnByValue: true,
    });
    const state = JSON.parse(check.result.value);
    if (state.err) throw new Error("Baker error: " + state.err);
    if (state.done) break;
    await new Promise((r) => setTimeout(r, 250));
  }

  // Retrieve each baked PNG one-by-one so payloads stay tidy
  const namesRes = await cdp("Runtime.evaluate", {
    expression: "JSON.stringify({ mockups: Object.keys(window.__BAKED_MOCKUPS || {}), qa: Object.keys(window.__QA_CROPS || {}) })",
    returnByValue: true,
  });
  const { mockups, qa } = JSON.parse(namesRes.result.value);

  for (const name of mockups) {
    const res = await cdp("Runtime.evaluate", {
      expression: `window.__BAKED_MOCKUPS[${JSON.stringify(name)}]`,
      returnByValue: true,
    });
    const b64 = res.result.value.split(",")[1];
    const buf = Buffer.from(b64, "base64");
    fs.writeFileSync(path.join(OUT_DIR, name), buf);
    console.log(`Saved mockup: assets/mockups/${name} (${(buf.length / 1024).toFixed(1)} KB)`);
  }

  for (const name of qa) {
    const res = await cdp("Runtime.evaluate", {
      expression: `window.__QA_CROPS[${JSON.stringify(name)}]`,
      returnByValue: true,
    });
    const b64 = res.result.value.split(",")[1];
    const buf = Buffer.from(b64, "base64");
    fs.writeFileSync(path.join(QA_DIR, name), buf);
    console.log(`Saved QA crop: .hyperframes/mockup-qa/${name} (${(buf.length / 1024).toFixed(1)} KB)`);
  }
} finally {
  if (ws) ws.close();
  chrome.kill("SIGKILL");
  server.close();
}
