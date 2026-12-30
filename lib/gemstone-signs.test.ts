import { GEMSTONE_SLUGS, gemstoneSections, gemstoneMetaTitle } from "./gemstone-signs";
const langs=["en","hi","hinglish","te","ta","kn","bn","mr","gu","ml"];
let n=0;
for(const slug of GEMSTONE_SLUGS) for(const lang of langs){
  const sec=gemstoneSections(slug,lang,"Sign","Planet");
  if(sec.length!==5||sec.some(x=>!x.heading||x.body.length<20)) throw new Error(slug+lang);
  const t=gemstoneMetaTitle({slug,hindiName:"राशि"},lang,"Sign");
  if(!t.includes("FREE")||t.includes("| GitaTalk")) throw new Error("title "+slug+lang);
  n++;
}
console.log("gemstone test pass",n);
