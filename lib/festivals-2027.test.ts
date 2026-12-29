import test from "node:test"; import assert from "node:assert";
import {EKADASHI_2027,PURNIMA_2027,AMAVASYA_2027,FESTIVAL_SLUGS,FESTIVAL_TITLES,FESTIVAL_NOTE,FESTIVAL_FAQ_HEADING,festivalRows,festivalFaqs} from "./festivals-2027";
test("2027 tareekhen",()=>{assert.equal(EKADASHI_2027.length,25);assert.equal(PURNIMA_2027.length,12);assert.equal(AMAVASYA_2027.length,13);assert.equal(FESTIVAL_SLUGS.length,7);assert.equal(Object.keys(FESTIVAL_TITLES).length,10);for(const s of FESTIVAL_SLUGS)assert.ok(festivalRows(s).length>=1);assert.equal(festivalRows("diwali-2027")[0][0],"2027-10-29");});
test("festival note har bhasha me apni bhasha",()=>{
 const langs=["en","hi","hinglish","te","ta","kn","bn","mr","gu","ml"];
 assert.deepEqual(Object.keys(FESTIVAL_NOTE).sort(),[...langs].sort());
 for(const l of ["te","ta","kn","bn","mr","gu","ml"]){
  assert.notEqual(FESTIVAL_NOTE[l],FESTIVAL_NOTE.en,`${l} note English copy nahi hona chahiye`);
  assert.ok(!FESTIVAL_NOTE[l].includes("Regional custom"),`${l} note me English vaakya nahi`);
 }
 const script:Record<string,RegExp>={te:/[\u0C00-\u0C7F]/,ta:/[\u0B80-\u0BFF]/,kn:/[\u0C80-\u0CFF]/,bn:/[\u0980-\u09FF]/,mr:/[\u0900-\u097F]/,gu:/[\u0A80-\u0AFF]/,ml:/[\u0D00-\u0D7F]/};
 for(const [l,re] of Object.entries(script))assert.match(FESTIVAL_NOTE[l],re,`${l} note apni lipi me`);
});
test("festival FAQ har bhasha/slug me 3 sawal",()=>{
 const langs=["en","hi","hinglish","te","ta","kn","bn","mr","gu","ml"];
 assert.deepEqual(Object.keys(FESTIVAL_FAQ_HEADING).sort(),[...langs].sort());
 for(const l of langs)for(const s of FESTIVAL_SLUGS){
  const faqs=festivalFaqs(l,s,"29 October 2027");
  assert.equal(faqs.length,3,`${l}/${s}`);
  for(const f of faqs){assert.ok(f.q.length>5);assert.ok(f.a.length>20);assert.ok(!f.q.includes("{"));assert.ok(!f.a.includes("{"));}
  assert.ok(faqs[0].a.includes("29 October 2027"));
 }
 for(const l of ["te","ta","kn","bn","mr","gu","ml"])assert.notEqual(festivalFaqs(l,"diwali-2027","x")[1].q,festivalFaqs("en","diwali-2027","x")[1].q);
});
