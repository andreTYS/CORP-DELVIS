const {chromium}=require('playwright');const fs=require('fs');
const [,,html,out,fps='30',dur='28',only]=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.evaluate(()=>document.getAnimations().forEach(a=>a.pause()));
fs.mkdirSync(out,{recursive:true});
const frames=only?only.split(',').map(Number):[...Array(Math.round(dur*fps)).keys()].map(i=>i/fps);
let n=0;for(const t of frames){await p.evaluate(ms=>document.getAnimations().forEach(a=>{a.currentTime=ms}),t*1000);
await p.screenshot({path:`${out}/${only?'t'+t:String(n).padStart(4,'0')}.jpg`,type:'jpeg',quality:93});n++;}
await b.close();})();
