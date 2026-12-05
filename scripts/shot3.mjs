import puppeteer from "puppeteer-core";
const OUT = "/downloads/shots3";
const base = process.env.BASE || "http://localhost:8811/aura-ar";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--hide-scrollbars"] });
const jobs = [
  ["d-home", 1440, 1000, "/", true],
  ["d-home-full", 1440, 1000, "/", false],
  ["d-browse", 1440, 1000, "/components/", false],
  ["d-detail", 1440, 1000, "/components/index-list/", false],
  ["m-home", 390, 844, "/", true],
  ["m-home-full", 390, 844, "/", false],
  ["m-browse", 390, 844, "/components/", false],
  ["m-detail", 390, 844, "/components/index-list/", false],
];
for (const [name, w, h, path, hero] of jobs) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w < 500, hasTouch: w < 500 });
  await p.goto(base + path, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise(r => setTimeout(r, 1800));
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(name, "overflow:", ov);
  await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: !hero });
  await p.close();
}
await b.close();
