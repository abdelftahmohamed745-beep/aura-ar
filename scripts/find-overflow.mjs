import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu"] });
const page = await b.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto("https://abdelftahmamed745-beep.github.io/aura-ar/", { waitUntil: "networkidle0" }).catch(()=>{});
await page.goto("https://abdelftahmohamed745-beep.github.io/aura-ar/", { waitUntil: "networkidle0" });
await new Promise(r => setTimeout(r, 800));
const bad = await page.evaluate(() => {
  const out = [];
  document.querySelectorAll("*").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1)) {
      out.push({ tag: el.tagName, cls: (el.className || "").toString().slice(0, 80), left: Math.round(r.left), right: Math.round(r.right) });
    }
  });
  return out.slice(0, 10);
});
console.log(JSON.stringify(bad, null, 1));
await b.close();
