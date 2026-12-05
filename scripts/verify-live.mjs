import puppeteer from "puppeteer-core";
const base = "https://abdelftahmohamed745-beep.github.io/aura-ar";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-gpu", "--lang=ar"] });
const errors = [];
async function shoot(path, file, w = 1440, h = 950, dsf = 1) {
  const page = await browser.newPage();
  page.on("console", (m) => { if (m.type() === "error") errors.push(path + ": " + m.text().slice(0, 160)); });
  page.on("pageerror", (e) => errors.push(path + " pageerror: " + String(e).slice(0, 160)));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: dsf });
  await page.goto(base + path, { waitUntil: "networkidle0", timeout: 60000 });
  await page.evaluate(async () => { const s = innerHeight * 0.7; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo(0, y); await new Promise(r => setTimeout(r, 100)); } scrollTo(0, 0); });
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: "/downloads/shots/" + file });
  console.log("shot", file, "| title:", await page.title());
  await page.close();
}
await shoot("/", "L1-live-home.png");
await shoot("/components/", "L2-live-components.png", 1440, 1100);
await shoot("/components/glow-card/", "L3-live-detail.png", 1440, 1250);
await shoot("/", "L4-live-mobile.png", 390, 844, 2);
console.log("console errors:", errors.length ? errors : "none");
await browser.close();
