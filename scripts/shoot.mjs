import puppeteer from "puppeteer-core";

const base = process.env.BASE || "http://localhost:3000";
const out = "/downloads/shots";

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--font-render-hinting=none", "--lang=ar"],
});

async function settle(page) {
  // scroll through the page so in-view animations fire, then back to top
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
  await new Promise((r) => setTimeout(r, 900));
}

async function shoot(path, file, { width = 1440, height = 950, full = false, dsf = 1, theme = "dark" } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: dsf });
  await page.evaluateOnNewDocument((t) => {
    localStorage.setItem("mokawwananat-theme", t);
    localStorage.setItem("mokawwanat-theme", t);
  }, theme);
  await page.goto(base + path, { waitUntil: "networkidle0", timeout: 60000 });
  await settle(page);
  if (full) {
    const h = await page.evaluate(() => document.body.scrollHeight);
    await page.setViewport({ width, height: Math.min(h + 40, 16000), deviceScaleFactor: dsf });
    await new Promise((r) => setTimeout(r, 1600));
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 400));
  }
  await page.screenshot({ path: `${out}/${file}` });
  console.log("shot", file);
  await page.close();
}

const jobs = process.argv.slice(2);
const which = jobs.length ? jobs : ["all"];

if (which.includes("all") || which.includes("home")) {
  await shoot("/", "01-home-hero.png", { width: 1440, height: 950 });
  await shoot("/", "02-home-full.png", { width: 1440, height: 950, full: true });
}
if (which.includes("all") || which.includes("list")) {
  await shoot("/components", "03-components.png", { width: 1440, height: 1100 });
  await shoot("/components", "03b-components-full.png", { width: 1440, height: 1100, full: true });
}
if (which.includes("all") || which.includes("detail")) {
  await shoot("/components/glow-card", "04-detail.png", { width: 1440, height: 1250 });
  await shoot("/components/glow-card", "04b-detail-full.png", { width: 1440, height: 1250, full: true });
}
if (which.includes("all") || which.includes("mobile")) {
  await shoot("/components", "06b-mobile-list-tall.png", { width: 390, height: 1500, dsf: 2 });
  await shoot("/", "05-mobile-hero.png", { width: 390, height: 844, dsf: 2 });
  await shoot("/components", "06-mobile-list.png", { width: 390, height: 844, dsf: 2 });
  await shoot("/components/spotlight-hero", "07-mobile-detail.png", { width: 390, height: 844, dsf: 2 });
}
if (which.includes("all") || which.includes("light")) {
  await shoot("/", "08-home-light.png", { width: 1440, height: 950, theme: "light" });
  await shoot("/components", "09-components-light.png", { width: 1440, height: 1100, theme: "light" });
}

await browser.close();
