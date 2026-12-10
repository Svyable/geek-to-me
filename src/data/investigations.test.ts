import {describe,it,expect} from "vitest";
import {newNotebook,seededNotebook,templateNotebook,parseNotebook,parseWorkspace,importNotebook,runExperiment,validParameters,defaultParameters,limits,investigationPath} from "./investigations";
import {universe} from "./mathUniverse";
describe("investigation notebooks",()=>{
 it("roundtrips templates, preserves graph links, and imports independent copies",()=>{
  const n=templateNotebook("logistic-orbit-v1");
  expect(parseNotebook(JSON.parse(JSON.stringify(n)))).toEqual(n);
  const r=n.cells.find(c=>c.kind==="reference");
  expect(r&&universe.byId.has(r.nodeId)).toBe(true);
  const copy=importNotebook(JSON.stringify(n));
  expect(copy.id).not.toBe(n.id);expect(copy.cells[0].id).not.toBe(n.cells[0].id);
  expect(parseWorkspace(JSON.stringify([n,copy]))).toEqual([n,copy]);
  expect(parseNotebook(seededNotebook("object:euler-identity","Euler")).cells).toHaveLength(3);
  expect(new URLSearchParams(investigationPath("notation:/letter/pi").split("?")[1]).get("from")).toBe("notation:/letter/pi");
 });
 it("rejects unknown code cells, duplicate IDs, out-of-bounds parameters and malformed workspaces",()=>{
  const n=newNotebook();
  expect(()=>parseNotebook({...n,cells:[{id:"a",kind:"javascript",text:"alert(1)"}]})).toThrow();
  expect(()=>parseNotebook({...n,cells:[n.cells[0],n.cells[0]]})).toThrow();
  expect(()=>parseNotebook({...n,cells:[{id:"a",kind:"experiment",experiment:"logistic-orbit-v1",parameters:{a:4,b:.3,n:5001}}]})).toThrow();
  expect(()=>parseWorkspace(JSON.stringify([n,n]))).toThrow();
  expect(()=>importNotebook(" ".repeat(limits.importBytes+1))).toThrow();
  expect(validParameters("periodic-heat-v1",{a:NaN,b:1,n:10})).toBe(false);
 });
 it("replays the same finite orbit and heat samples with bounded outputs",()=>{
  const p=defaultParameters("logistic-orbit-v1");
  const a=runExperiment("logistic-orbit-v1",p);
  expect(a).toEqual(runExperiment("logistic-orbit-v1",p));
  expect(a.series).toHaveLength(p.n);
  expect(a.series.every(s=>s.y>=0&&s.y<=1)).toBe(true);
  const h=runExperiment("periodic-heat-v1",{a:.5,b:2,n:20});
  expect(h.series).toHaveLength(21);
  expect(h.series.every((s,i)=>i===0||s.y<=h.series[i-1].y)).toBe(true);
  expect(()=>runExperiment("periodic-heat-v1",{a:-1,b:2,n:20})).toThrow();
 });
});
