// Real-browser smoke test: taps through every screen with touch emulation and
// checks the page stays responsive. Catches what jsdom cannot (media, wake lock).
//
//   npm run dev -- --port 5199
//   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
//       --remote-debugging-port=9333 --user-data-dir=/tmp/pt-qa about:blank &
//   node scripts/qa-tap-through.mjs 9333

const port = process.argv[2];
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const page = targets.find(t => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener("open", r));
let id = 0; const pending = new Map(); const logs = [];
ws.addEventListener("message", e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") logs.push("EXC " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 300));
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) logs.push(m.params.type + " " + m.params.args.map(a => a.value ?? a.description ?? "").join(" ").slice(0, 300));
});
const send = (method, params = {}, timeout = 8000) => new Promise((res, rej) => {
  const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params }));
  setTimeout(() => { if (pending.has(i)) { pending.delete(i); rej(new Error("TIMEOUT " + method)); } }, timeout);
});
const ev = async (expr, timeout) => {
  const r = await send("Runtime.evaluate", { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }, timeout);
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || "eval error");
  return r.result?.result?.value;
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
await send("Runtime.enable"); await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send("Emulation.setTouchEmulationEnabled", { enabled: true });
const URL_ = "http://localhost:5199/";
await send("Page.navigate", { url: URL_ }); await sleep(1500);
await ev(`const p=n=>String(n).padStart(2,'0');const d=new Date();localStorage.clear();localStorage.setItem('pt-mission-start',d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate()));localStorage.setItem('pt-onboarded','true');`);
await send("Page.navigate", { url: URL_ }); await sleep(1500);

const tapEl = async (selectorExpr, label) => {
  const pt = await ev(`const el=${selectorExpr}; if(!el) return null; el.scrollIntoView({block:'center'}); await new Promise(r=>setTimeout(r,150)); const r=el.getBoundingClientRect(); const x=r.left+r.width/2, y=r.top+Math.min(r.height/2,24); const t=document.elementFromPoint(x,y); return {x,y,hit:el.contains(t)||t===el, top:t?.tagName+' '+(t?.getAttribute('aria-label')||t?.textContent?.slice(0,30))};`);
  if (!pt) return { label, error: "not found" };
  await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: pt.x, y: pt.y }] });
  await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await sleep(450);
  return { label, hit: pt.hit, top: pt.hit ? undefined : pt.top };
};
const detailsOpen = () => ev(`const d=document.querySelector('[role=dialog][aria-label$="details"]'); if(!d) return null; const s=d.firstElementChild, r=s.getBoundingClientRect(); return {title:d.getAttribute('aria-label'), onTop:s.contains(document.elementFromPoint(r.left+r.width/2, r.top+40))};`);
const closeDetails = () => tapEl(`document.querySelector('[role=dialog][aria-label$="details"] [aria-label=Close]')`, "close");
const btn = (re) => `[...document.querySelectorAll('button')].find(b=>${re}.test((b.getAttribute('aria-label')||'')+' '+b.textContent.trim()))`;
const out = [];
const step = async (name, fn) => { try { out.push([name, await fn()]); } catch (e) { out.push([name, "FAILED: " + e.message]); } };

await step("today cards", () => ev(`return document.querySelectorAll('[role=button][aria-label$="open details"]').length`));
await step("tap card 1", async () => { const t = await tapEl(`document.querySelectorAll('[role=button][aria-label$="open details"]')[0]`, "card"); const d = await detailsOpen(); await closeDetails(); return { ...t, details: d }; });
await step("tap last card", async () => { const t = await tapEl(`[...document.querySelectorAll('[role=button][aria-label$="open details"]')].at(-1)`, "card"); const d = await detailsOpen(); await closeDetails(); return { ...t, details: d }; });
await step("start workout", () => tapEl(btn("/Start Workout/"), "start"));
await step("page responsive after start", () => ev(`return /Exercise 1 of/i.test(document.body.innerText)`, 5000));
await step("tap ⓘ in workout", async () => { const t = await tapEl(`document.querySelector('button[aria-label^="How to do"]')`, "info"); const d = await detailsOpen(); await closeDetails(); return { ...t, details: d }; });
await step("complete set → rep counter", async () => { await tapEl(btn("/^ ?Complete Set 1/"), "complete"); return tapEl(btn("/^ ?Log \\d+ rep/"), "log"); });
await step("resting", () => ev(`return /Skip Rest/i.test(document.body.innerText)`));
await step("still responsive after 3s of timers", async () => { await sleep(3000); return ev(`return document.body.innerText.match(/\\n(\\d+)\\nsec/)?.[1] + 's left'`, 5000); });
await step("finish workout quickly", () => ev(`
  const find=(re)=>[...document.querySelectorAll('button')].find(b=>re.test(b.textContent.trim()));
  for(let i=0;i<120 && !/Workout Done/i.test(document.body.innerText);i++){ (find(/^Skip Rest/)||find(/^Log \\d+ rep/)||find(/^(Complete Set|Done — Next|Finish Workout|Done Early)/))?.click(); await new Promise(r=>setTimeout(r,60)); }
  return /Workout Done/i.test(document.body.innerText)`, 30000));
await step("tap summary row", async () => { const t = await tapEl(`[...document.querySelectorAll('button')].filter(b=>/ⓘ$/.test(b.textContent.trim()))[2]`, "row"); const d = await detailsOpen(); await closeDetails(); return { ...t, details: d }; });
await step("back to schedule", () => tapEl(btn("/Back to Schedule/"), "back"));
await step("tap a done card", async () => { const t = await tapEl(`document.querySelectorAll('[role=button][aria-label$="open details"]')[1]`, "card"); const d = await detailsOpen(); await closeDetails(); return { ...t, details: d }; });
await step("other day → tap card", async () => { await tapEl(btn("/^THU, /"), "thu"); const t = await tapEl(`document.querySelectorAll('[role=button][aria-label$="open details"]')[0]`, "card"); const d = await detailsOpen(); await closeDetails(); return { ...t, details: d }; });
await step("library → tap exercise", async () => { await tapEl(btn("/^ ?Library$/i"), "lib"); const t = await tapEl(`[...document.querySelectorAll('button')].find(b=>/beginner|intermediate|advanced/i.test(b.textContent) && /x\\d/.test(b.textContent))`, "ex"); const d = await detailsOpen(); await closeDetails(); return { ...t, details: d }; });
await step("coach button opens chat", async () => { const t = await tapEl(`document.querySelector('[aria-label="Open AI coach"]')`, "fab"); return { ...t, open: await ev(`return !!document.querySelector('[role=dialog][aria-label="AI coach chat"]')`) }; });
for (const [n, v] of out) console.log(n.padEnd(38), JSON.stringify(v));
console.log("console:", logs.length ? logs.join("\n  ") : "clean");
ws.close();
