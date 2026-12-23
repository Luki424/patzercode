/* Prüft die Ortscode-Seite in einem unsichtbaren Chrome: GPS, Reparatur mit Bestätigung, Darstellung, Offline-Betrieb.
 * Aufruf: npm run test:seite   (mit Bildern: node werkzeuge/browsertest.mjs ORDNER, anderer Pfad: Umgebungsvariable CHROME) */
import { spawn } from "node:child_process"; import fs from "node:fs"; import http from "node:http"; import path from "node:path"; import os from "node:os";
const REPO = path.join(import.meta.dirname, ".."), BILDER = process.argv[2], PROFIL = fs.mkdtempSync(path.join(os.tmpdir(), "ortscode-"));
const CH = process.env.CHROME || { win32: "C:/Program Files/Google/Chrome/Application/chrome.exe", darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" }[process.platform] || "google-chrome", warte = ms => new Promise(r => setTimeout(r, ms));
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
let anfragen = 0; const server = http.createServer((q, a) => { anfragen++; let f = path.join(REPO, decodeURIComponent(q.url.split("?")[0])); if (f.endsWith(path.sep)) f += "index.html"; fs.readFile(f, (e, d) => e ? (a.writeHead(404), a.end()) : (a.writeHead(200, { "content-type": MIME[path.extname(f)] || "text/plain" }), a.end(d))); });
await new Promise(r => server.listen(8799, "127.0.0.1", r));
const chrome = spawn(CH, ["--headless=new", "--remote-debugging-port=9377", "--user-data-dir=" + PROFIL, "--no-first-run", "about:blank"], { stdio: "ignore" });
let z; chrome.on("error", () => { console.error("Chrome nicht gefunden. Pfad in der Umgebungsvariable CHROME angeben."); process.exit(1); }); for (let i = 0; i < 50 && !z; i++) { await warte(200); try { z = (await (await fetch("http://127.0.0.1:9377/json")).json()).find(t => t.type === "page"); } catch {} }
const ws = new WebSocket(z.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let nr = 0; const offen = {}, konsole = [];
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { offen[d.id](d); delete offen[d.id]; } else if (d.method === "Runtime.exceptionThrown") konsole.push(d.params.exceptionDetails.exception?.description); else if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") konsole.push(JSON.stringify(d.params.args)); };
const cdp = (method, params = {}) => new Promise((r, x) => { const id = ++nr; offen[id] = d => d.error ? x(new Error(method + ": " + d.error.message)) : r(d.result); ws.send(JSON.stringify({ id, method, params })); });
const js = async a => { const r = await cdp("Runtime.evaluate", { expression: "(async()=>{" + a + "})()", awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception.description); return r.result.value; };
const URLB = "http://127.0.0.1:8799/ort/", geh = async u => { await cdp("Page.navigate", { url: "about:blank" }); await warte(150); await cdp("Page.navigate", { url: u }); await warte(900); };
const gps = (latitude, longitude, accuracy) => cdp("Emulation.setGeolocationOverride", { latitude, longitude, accuracy }), recht = s => cdp("Browser.setPermission", { permission: { name: "geolocation" }, setting: s, origin: "http://127.0.0.1:8799" });
const groesse = (width, dunkel) => Promise.all([cdp("Emulation.setDeviceMetricsOverride", { width, height: 800, deviceScaleFactor: 2, mobile: width < 700 }), cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: dunkel ? "dark" : "light" }] })]);
const bild = async n => { if (!BILDER) return; const { cssContentSize: c } = await cdp("Page.getLayoutMetrics"); fs.writeFileSync(path.join(BILDER, n + ".png"), Buffer.from((await cdp("Page.captureScreenshot", { captureBeyondViewport: true, clip: { x: 0, y: 0, width: c.width, height: c.height, scale: 0.6 } })).data, "base64")); };
const messe = () => js(`const t0=Date.now(); document.getElementById("messen").click(); while(document.getElementById("messen").disabled&&Date.now()-t0<20000) await new Promise(r=>setTimeout(r,50)); const t=i=>document.getElementById(i).hidden?"(versteckt)":document.getElementById(i).textContent; return {s:((Date.now()-t0)/1000).toFixed(1),code:t("code"),koord:t("koord"),lage:t("lage"),bild:!document.getElementById("bild").hidden,legende:t("legende")}`);
const suche = t => js(`const e=document.getElementById("ein"); e.value=${JSON.stringify(t)}; e.dispatchEvent(new Event("input")); const vor=document.getElementById("aus").innerText; document.getElementById("suche").requestSubmit(); return {vor, nach:document.getElementById("aus").innerText}`);
const breit = () => js(`const d=document.documentElement; return d.scrollWidth+"/"+d.clientWidth+", Schild "+[...document.querySelectorAll(".schild b")].map(b=>{const r=document.createRange(); r.selectNodeContents(b); return Math.round(r.getBoundingClientRect().width)+"/"+b.clientWidth}).join(" ")`);
let schlecht = 0; const soll = (n, b, w) => { if (!b) schlecht++; console.log((b ? "ok     " : "FEHLER ") + n + (b ? "" : "  " + JSON.stringify(w))); };
try {
  await cdp("Page.enable"); await cdp("Runtime.enable"); await groesse(390); await recht("granted"); let r;
  await gps(52.5163, 13.3777, 6); await geh(URLB); r = await messe(); soll("GPS genau: Code sofort", r.code === "NH3-T2B-SYX" && r.s < 3 && r.bild && r.koord === "52,51630°\u00a0N, 13,37770°\u00a0O", r);
  r = await suche("F4Y-3ZH-CKD"); soll("Gültiger Code zeigt Ort schon beim Tippen", /50,94134°\sN, 6,95838°\sO/.test(r.vor) && /km nach Westen/.test(r.vor), r); await bild("a-hell-390");
  await gps(52.5163, 13.3777, 18); r = await messe(); soll("GPS mittel: nach etwa 12 s, Hinweis Nachbarfeld", r.s > 11 && r.s < 14 && /Nachbarfeld/.test(r.legende), r);
  r = await suche("NH3-T2B-SYX"); soll("Eigenes Feld: Du bist da", /Du bist da/.test(r.nach), r);
  r = await suche("nh3 t2b sxy"); soll("Repariert: vor Bestätigung kein Ort", r.vor === "" && /vertauscht/.test(r.nach) && /NH3-T2B-SYX/.test(r.nach) && !/°\sN/.test(r.nach), r); await bild("b-reparatur-390");
  r = await js(`document.querySelector("#aus button").click(); return document.getElementById("aus").innerText`); soll("Nach Bestätigung mit Ort", /52,51637°\sN/.test(r), r);
  r = await suche("NH3-T2B"); soll("Unklar: kein Ort", /neu eingeben/.test(r.nach) && !/°\sN/.test(r.nach), r); await bild("c-unklar-390");
  r = await suche('<img src=x onerror="window.xss=1">'); await warte(200); soll("Eingabe wird nicht als HTML ausgeführt", !(await js("return window.xss")), r);
  await gps(50.1, 8.68, 900); r = await messe(); soll("GPS grob: Warnung, kein Feldbild", /±900 m/.test(r.lage) && !r.bild, r);
  await gps(48.2082, 16.3738, 5); r = await messe(); soll("Wien liegt außerhalb", r.code === "Zu weit weg" && /nur für Deutschland/.test(r.lage), r);
  await recht("denied"); r = await messe(); soll("Standort gesperrt", /gesperrt/.test(r.lage), r); await recht("granted");
  await geh(URLB + "#NH3-T2B-SXY"); r = await js(`return document.getElementById("aus").innerText`); soll("Link mit kaputtem Code fragt nach", /gemeint\?/.test(r) && !/°\sN/.test(r), r);
  await geh(URLB + "#%E0%A4%A"); soll("Kaputter Link stürzt nicht ab", (await js(`return !!document.getElementById("suche").onsubmit`)), "");
  await cdp("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (Linux; Android 15) Chrome/140 Mobile" }); await geh(URLB + "#NH3-T2B-SYX"); r = await js(`return [...document.querySelectorAll("#aus a")].map(a=>a.href)`); soll("Android bekommt Karten-App-Link", r[0].startsWith("geo:52.5163712,13.3776779") && r.length === 2, r);
  await gps(52.5163, 13.3777, 6);
  for (const [w, d] of [[320, false], [390, true], [1280, true]]) { await groesse(w, d); await geh(URLB + "#ZZZ-ZZZ-3E9"); await messe(); r = await breit(); soll("Breite " + w + " ohne Überlauf", r.split(",")[0].split("/").every((x, _, a) => x === a[0]) && r.split("Schild ")[1].split(" ").every(x => { const [a, b] = x.split("/").map(Number); return a <= b; }), r); await bild("d-" + w + (d ? "-dunkel" : "")); }
  // Offline: Server wirklich beenden, HTTP-Cache leeren, neu öffnen
  await cdp("Network.enable"); await cdp("Network.clearBrowserCache"); server.closeAllConnections(); await new Promise(r => server.close(r)); const vorher = anfragen;
  let tot = false; try { await fetch(URLB); } catch { tot = true; } soll("Server ist wirklich aus", tot, "");
  await gps(47.4211, 10.9853, 5); await geh(URLB + "?quelle=symbol"); r = await messe(); soll("Offline: Seite lädt und misst", r.code === "0WN-HTY-GZP", r);
  r = await suche("NH3-T2B-SY"); soll("Offline: Reparatur geht", /gefehlt/.test(r.nach), r); soll("Keine Anfrage am Server vorbei", anfragen === vorher, anfragen - vorher);
  soll("Keine Fehler in der Konsole", konsole.length === 0, konsole);
} catch (e) { schlecht++; console.log("ABBRUCH", e); } finally { try { await cdp("Browser.close"); } catch {} chrome.kill(); server.close?.(() => {}); console.log(schlecht ? schlecht + " Fehler" : "Browsertest bestanden"); await warte(800); try { fs.rmSync(PROFIL, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} process.exit(schlecht ? 1 : 0); }
