import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--lang=ar"] });
const base = "https://abdelftahmohamed745-beep.github.io/aura-ar";
const shots = [["/components/", "N0-live-list.png", 1440, 1100, 0],["/components/bento-grid/","N1-bento.png",1000,760,230],["/components/profile-card/","N2-profile.png",1000,760,230],["/components/stat-card/","N3-stat.png",1000,760,230],["/components/split-hero/","N4-splithero.png",1200,760,230]];
for (const [p, f, w, h, y] of shots) {
  const page = await b.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await page.goto(base + p, { waitUntil: "networkidle0", timeout: 45000 });
  await new Promise(r => setTimeout(r, 900));
  await page.screenshot({ path: "/downloads/shots/" + f, clip: { x: 0, y, width: w, height: h - y } });
  console.log("shot", f);
  await page.close();
}
await b.close();
