import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--lang=ar"] });
const base = "https://abdelftahmohamed745-beep.github.io/aura-ar";
const errs = [];
const page = await b.newPage();
page.on("response", r => { if (r.status() >= 400 && !r.url().endsWith("favicon.ico")) errs.push(r.status() + " " + r.url()); });
await page.setViewport({ width: 1440, height: 1200 });
await page.goto(base + "/components/", { waitUntil: "networkidle0", timeout: 45000 });
await new Promise(r => setTimeout(r, 1200));
const count = await page.evaluate(() => document.body.innerText.match(/(\d+)\s*مكوّن/)?.[1]);
const cards = await page.$$eval("a[href*='/components/']", a => a.length);
console.log("count text:", count, "| card links:", cards);
await page.screenshot({ path: "/downloads/shots/F1-live-list-30.png" });
for (const [p, f] of [["/components/faq-accordion/","F2-faq.png"],["/components/dropdown-menu/","F3-dropdown.png"],["/components/logo-cloud/","F4-logos.png"]]) {
  await page.goto(base + p, { waitUntil: "networkidle0", timeout: 45000 });
  await new Promise(r => setTimeout(r, 900));
  await page.screenshot({ path: "/downloads/shots/" + f, clip: { x: 0, y: 240, width: 1440, height: 620 } });
  console.log("shot", f);
}
console.log("http errors:", errs.length ? errs : "none");
await b.close();
