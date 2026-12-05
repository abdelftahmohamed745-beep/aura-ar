import puppeteer from "puppeteer-core";
const OUT="/downloads/live2";
const base="https://abdelftahmohamed745-beep.github.io/aura-ar";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars"]});
const jobs=[["live-d-home",1440,1000,"/",true],["live-d-detail",1440,1000,"/components/index-list/",true],["live-m-home",390,844,"/",true],["live-m-browse",390,844,"/components/",true],["live-m-detail",390,844,"/components/index-list/",true]];
for(const [name,w,h,path,view] of jobs){
  const p=await b.newPage();
  await p.setViewport({width:w,height:h,deviceScaleFactor:2,isMobile:w<500,hasTouch:w<500});
  const res=await p.goto(base+path,{waitUntil:"networkidle0",timeout:60000});
  await new Promise(r=>setTimeout(r,2000));
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
  console.log(name,res.status(),"overflow:",ov);
  await p.screenshot({path:`${OUT}/${name}.png`});
  await p.close();
}
await b.close();
