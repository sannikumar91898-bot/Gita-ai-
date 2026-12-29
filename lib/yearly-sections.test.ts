import test from "node:test"; import assert from "node:assert";
import {yearlySections2027,YEARLY_SECTION_LANGS} from "./yearly-sections";
test("10 bhasha 5 section",()=>{assert.equal(YEARLY_SECTION_LANGS.length,10);for(const l of YEARLY_SECTION_LANGS){const s=yearlySections2027(l,"Mesh","Mangal","Agni");assert.equal(s.length,5);assert.ok(s.every(x=>x.h2.length>3&&x.body.length>40&&!x.body.includes("{")));}});
