import test from "node:test"; import assert from "node:assert";
import {EKADASHI_2027,PURNIMA_2027,AMAVASYA_2027,FESTIVAL_SLUGS,FESTIVAL_TITLES,festivalRows} from "./festivals-2027";
test("2027 tareekhen",()=>{assert.equal(EKADASHI_2027.length,25);assert.equal(PURNIMA_2027.length,12);assert.equal(AMAVASYA_2027.length,13);assert.equal(FESTIVAL_SLUGS.length,7);assert.equal(Object.keys(FESTIVAL_TITLES).length,10);for(const s of FESTIVAL_SLUGS)assert.ok(festivalRows(s).length>=1);assert.equal(festivalRows("diwali-2027")[0][0],"2027-10-29");});
