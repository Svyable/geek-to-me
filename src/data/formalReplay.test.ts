import {describe,it,expect} from "vitest";
import {readPublishedReplay,proofId,proofTheorem,proofStatement,proofToolchain,proofCatalogue,proofsForObject,selectPublishedReplay} from "./formalReplay";
import {newNotebook,parseNotebook} from "./investigations";
describe("formal replay evidence",()=>{
 const hash="a".repeat(64);
 const record={schemaVersion:1,proofId,status:"passed",theorem:proofTheorem,statement:proofStatement,sourcePath:"formal/CantorDiagonal.lean",sourceSha256:hash,sourceCommit:"b".repeat(40),leanVersion:"Lean (version 4.19.0, x86_64)",toolchain:proofToolchain,archiveSha256:"c".repeat(64),axioms:[],trace:proofTheorem,runId:"42",repository:"Svyable/geek-to-me"};
 it("rejects stale source, unrelated theorem, unapproved axioms and non-CI records",()=>{
  expect(readPublishedReplay(record,hash)).toEqual(record);
  for(const patch of [{sourceSha256:"d".repeat(64)},{theorem:"Other"},{statement:"True"},{axioms:["sorryAx"]},{trace:"sorryAx"},{runId:null},{status:"failed"},{archiveSha256:null}])expect(readPublishedReplay({...record,...patch},hash)).toBeUndefined();
 });
 it("selects exact catalogue records, preserves Cantor and rejects duplicate or mismatched proof identities",()=>{
  expect(proofCatalogue).toHaveLength(4);
  expect(proofsForObject("euclidean-algorithm")).toHaveLength(3);
  const records=proofCatalogue.map(s=>({...record,proofId:s.id,theorem:s.theorem,statement:s.statement,sourcePath:s.sourcePath,trace:s.theorem}));
  const bundle={schemaVersion:1,records};
  expect(selectPublishedReplay(bundle,"euclid-step-v1",hash)?.theorem).toBe("GeekToMe.euclid_step");
  expect(selectPublishedReplay({...bundle,records:[records[0],records[1],records[1],records[3]]},"euclid-step-v1",hash)).toBeUndefined();
  expect(readPublishedReplay(records[1],hash)).toBeUndefined();
 });
 it("imports only the known formal reference and discards claimed verification status",()=>{
  const n=newNotebook();
  const cell={id:"proof",kind:"formal-replay",proofId,status:"certified",certificate:record};
  expect(parseNotebook({...n,cells:[cell]}).cells).toEqual([{id:"proof",kind:"formal-replay",proofId}]);
  expect(()=>parseNotebook({...n,cells:[{...cell,proofId:"arbitrary-code"}]})).toThrow();
 });
});
