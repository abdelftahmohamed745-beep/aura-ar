import puppeteer from "puppeteer-core";
const OUT = "/downloads/shots3";
const base = "http://localhost:8811/aura-ar";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--hide-scrollbars"] });
for (const [w,h,tag] of [[1440,1000,"d"],[390,844,"m"]]) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2, isMobile: w<500, hasTouch: w<500 });
  await p.goto(base + "/", { waitUntil: "networkidle0" });
  await new Promise(r=>setTimeout(r,1500));
  const total = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < total; y += Math.round(h*0.7)) {
    await p.evaluate((y)=>window.scrollTo(0,y), y);
    await new Promise(r=>setTimeout(r,110));
  }
  await new Promise(r=>setTimeout(r,600));
  const stops = tag==="d" ? [["feat",2150],["code",4350],["faq",5350]] : [["feat",2600],["code",5200],["faq",6900]];
  for (const [name,y] of stops) {
    await p.evaluate((y)=>window.scrollTo(0,y), y);
    await new Promise(r=>setTimeout(r,700));
    await p.screenshot({ path: `${OUT}/${tag}-${name}.png` });
  }
  await p.close();
}
await b.close();
