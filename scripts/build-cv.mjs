#!/usr/bin/env node
/**
 * Print cv.html to assets/cv/Clayton-Lovatto-Resume.pdf (en) and Clayton-Lovatto-CV.pdf (pt) with headless Chrome.
 *
 * Usage:  node scripts/build-cv.mjs          (Node 22+, no dependencies)
 *         CHROME=/path/to/chrome node scripts/build-cv.mjs
 *
 * Run `python3 scripts/build-content.py` first if data/cv-*.json changed.
 */
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const chromePath =
  process.env.CHROME ||
  [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].find(existsSync);
if (!chromePath) {
  // Hosted builds (e.g. Cloudflare Pages) have no browser. The PDFs are committed,
  // so keep them rather than failing the deploy; locally a missing Chrome is an error.
  if (process.env.CI) {
    console.warn("build-cv: Chrome not found in CI; keeping the committed PDFs in assets/cv/.");
    process.exit(0);
  }
  throw new Error("Chrome not found; set CHROME=/path/to/chrome");
}

const profile = mkdtempSync(join(tmpdir(), "build-cv-"));
// CHROME_FLAGS adds switches, e.g. "--no-sandbox" on CI runners that block Chrome's sandbox
const extraFlags = (process.env.CHROME_FLAGS || "").split(/\s+/).filter(Boolean);
const chrome = spawn(
  chromePath,
  ["--headless=new", "--disable-gpu", "--remote-debugging-port=0", `--user-data-dir=${profile}`, ...extraFlags, "about:blank"],
  { stdio: ["ignore", "ignore", "pipe"] }
);
let chromeLog = "";
let chromeExit = null;
chrome.stderr.on("data", (d) => (chromeLog = (chromeLog + d).slice(-4000)));
chrome.on("exit", (code, signal) => (chromeExit = signal || code));
chrome.on("error", (err) => (chromeExit = err.message));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  let port;
  for (let i = 0; i < 150 && !port && chromeExit === null; i++) {
    try { port = readFileSync(join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch { await sleep(100); }
  }
  if (!port) {
    const why = chromeExit !== null ? `Chrome exited (${chromeExit})` : "Chrome did not open a debugging port in 15s";
    throw new Error(`${why}. Chrome's output:\n${chromeLog.trim() || "(none)"}`);
  }
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let seq = 0;
  const pending = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  const send = (method, params = {}) =>
    new Promise((r, j) => {
      const id = ++seq;
      pending.set(id, (m) => (m.error ? j(new Error(`${method}: ${m.error.message}`)) : r(m.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });

  await send("Page.enable");
  for (const lang of ["en", "pt"]) {
    const url = `${pathToFileURL(join(root, "cv.html")).href}?lang=${lang}`;
    await send("Page.navigate", { url });
    for (let i = 0; i < 100; i++) {
      const { result } = await send("Runtime.evaluate", { expression: "document.documentElement.dataset.ready === '1'", returnByValue: true });
      if (result.value) break;
      await sleep(100);
    }
    const { data } = await send("Page.printToPDF", {
      preferCSSPageSize: true,
      printBackground: true,
      displayHeaderFooter: false,
      generateTaggedPDF: true,
      generateDocumentOutline: true,
    });
    const out = join(root, `assets/cv/Clayton-Lovatto-${lang === "en" ? "Resume" : "CV"}.pdf`);
    writeFileSync(out, Buffer.from(data, "base64"));
    console.log("wrote", out.replace(root + "/", ""));
  }
  ws.close();
} finally {
  chrome.kill();
  await sleep(200);
  rmSync(profile, { recursive: true, force: true });
}
