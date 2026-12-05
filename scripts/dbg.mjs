import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 1000 });
await p.goto("http://localhost:8811/aura-ar/", { waitUntil: "networkidle0" });
await new Promise(r=>setTimeout(r,2500));
console.log(await p.evaluate(() => {
  const h1 = document.querySelector("h1");
  const inner = h1?.querySelector("span > span");
  const cs = (el) => el ? { t: getComputedStyle(el).transform, o: getComputedStyle(el).opacity, h: el.getBoundingClientRect().height, y: el.getBoundingClientRect().top, color: getComputedStyle(el).color, fs: getComputedStyle(el).fontSize, ff: getComputedStyle(el).fontFamily.slice(0,40) } : null;
  return JSON.stringify({ h1: h1?.textContent, h1rect: h1?.getBoundingClientRect().toJSON(), outer: cs(h1?.querySelector("span")), inner: cs(inner), fonts: document.fonts.status, intro: !!document.querySelector("[data-intro]") }, null, 1);
}));
await b.close();
