import test from "node:test";
import assert from "node:assert/strict";
import { parseCommit, validateCommit, generateChangelog } from "../src/commitcraft.js";
test("accepts valid Conventional Commit",()=>assert.equal(parseCommit("feat(ui): add settings").valid,true));
test("rejects unknown type",()=>assert.equal(parseCommit("feature(ui): add settings").valid,false));
test("detects breaking header marker",()=>assert.equal(validateCommit("feat(api)!: remove v1 endpoint").breaking,true));
test("detects breaking footer",()=>assert.equal(validateCommit("fix(api): update route\n\nBREAKING CHANGE: old route removed").breaking,true));
test("rejects uppercase description",()=>assert.equal(parseCommit("feat: Add feature").valid,false));
test("groups changelog sections and skips invalid messages",()=>{const out=generateChangelog(["feat(ui): add panel","fix(auth): handle timeout","bad subject"]);assert.match(out,/### Features/);assert.match(out,/### Bug Fixes/);assert.doesNotMatch(out,/bad subject/);});