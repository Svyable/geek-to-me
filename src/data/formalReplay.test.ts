import {describe,it,expect} from "vitest";
import {readPublishedReplay,proofId,proofTheorem,proofToolchain} from "./formalReplay";
import {newNotebook,parseNotebook} from "./investigations";
describe("formal replay evidence",()=>{
 const hash="a".repeat(64);
 const record={schemaVersion:1,proofId,status:"passed",theorem:proofTheorem,sourcePath:"formal/CantorDiagonal.lean",sourceSha256:hash,sourceCommit:"b".repeat(40),leanVersion:"Lean (version 4.19.0, x86_64)",toolchain:proofToolchain,archiveSha256:"c".repeat(64),axioms:[],trace:proofTheorem,runId:"42",repository:"Svyable/geek-to-me"};
 it("rejects stale source, unrelated theorem, unapproved axioms and non-CI records",()=>{
  expect(readPublishedReplay(record,hash)).toEqual(record);
  for(const patch of [{sourceSha256:"d".repeat(64)},{theorem:"Other"},{axioms:["sorryAx"]},{trace:"sorryAx"},{runId:null},{status:"failed"},{archiveSha256:null}])expect(readPublishedReplay({...record,...patch},hash)).toBeUndefined();
 });
 it("imports only the known formal reference and discards claimed verification status",()=>{
  const n=newNotebook();
  const cell={id:"proof",kind:"formal-replay",proofId,status:"certified",certificate:record};
  expect(parseNotebook({...n,cells:[cell]}).cells).toEqual([{id:"proof",kind:"formal-replay",proofId}]);
  expect(()=>parseNotebook({...n,cells:[{...cell,proofId:"arbitrary-code"}]})).toThrow();
 });
});
