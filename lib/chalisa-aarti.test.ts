import { CHALISA_SLUGS, CHALISA_TITLES, CHALISA_TEXT, CHALISA_DAY, CHALISA_UI, chalisaIntro } from "./chalisa-aarti";
const LANGS=["en","hi","hinglish","te","ta","kn","bn","mr","gu","ml"];
let n=0;
for(const slug of CHALISA_SLUGS){
  const text=CHALISA_TEXT[slug];
  if(!text||text.length<300)throw new Error(slug+" paath chhota");
  if(slug.endsWith("chalisa")&&!/॥40॥|॥38॥/.test(text))throw new Error(slug+" antim chaupai gayab");
  for(const lang of LANGS){
    if(!CHALISA_TITLES[lang][slug])throw new Error(lang+" "+slug+" title gayab");
    if(!CHALISA_DAY[lang][slug])throw new Error(lang+" "+slug+" din gayab");
    if(!chalisaIntro(lang,slug).includes(CHALISA_TITLES[lang][slug]))throw new Error(lang+" "+slug+" intro");
    n++;
  }
}
for(const lang of LANGS)for(const k of ["path","mah","day","more","cta","note","intro"])if(!CHALISA_UI[lang][k])throw new Error(lang+" ui "+k);
if(CHALISA_SLUGS.length!==10)throw new Error("slug 10 nahi");
console.log("chalisa-aarti test pass",n);
