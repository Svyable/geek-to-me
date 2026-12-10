import { describe,expect,it } from "vitest";
import { createHash } from "node:crypto";
import { canonicalGraph } from "./mathUniverse";
import { buildDossier,replayDossier,canonicalJson,type InvestigationQuery } from "./investigationDossier";
import { createGraph } from "./knowledgeGraph";
const digest=async(s:string)=>createHash("sha256").update(s).digest("hex");
const q:InvestigationQuery={from:"object:euler-identity",to:"notation:/letter/pi",kinds:["uses_symbol"],statuses:null,direction:"outgoing",limit:10000};
describe("portable mathematical investigations",()=>{
  it("round trips exact query, path, assertion provenance and graph identity",async()=>{
    const record=await buildDossier(canonicalGraph,q,digest);
    expect(record.result.status).toBe("found");
    expect(record.result.hops).toHaveLength(1);
    expect(record.result.hops[0].edge.provenance.length).toBeGreaterThan(0);
    expect(record.graph.digest).toMatch(/^[a-f0-9]{64}$/);
    expect((await replayDossier(canonicalGraph,JSON.stringify(record),digest)).status).toBe("verified");
    expect(canonicalJson({b:1,a:2})).toBe(canonicalJson({a:2,b:1}));
  });
  it("rejects altered evidence and constraints, rejects malformed and unknown schemas",async()=>{
    const record=await buildDossier(canonicalGraph,q,digest);
    const tampered={...record,result:{...record.result,hops:[]}};
    expect((await replayDossier(canonicalGraph,JSON.stringify(tampered),digest)).status).toBe("invalid");
    expect((await replayDossier(canonicalGraph,JSON.stringify({...record,query:{...q,limit:0}}),digest)).status).toBe("invalid");
    expect((await replayDossier(canonicalGraph,"{",digest)).status).toBe("invalid");
    expect((await replayDossier(canonicalGraph,JSON.stringify({...record,schemaVersion:2}),digest)).status).toBe("unsupported");
  });
  it("distinguishes different snapshots and bounded searches",async()=>{
    const record=await buildDossier(canonicalGraph,{...q,limit:1},digest);
    expect(record.result.status).toBe("limit-reached");
    expect((await replayDossier(canonicalGraph,JSON.stringify(record),digest)).status).toBe("verified");
    const modified=createGraph({...canonicalGraph.data,nodes:canonicalGraph.data.nodes.map((n,i)=>i===0?{...n,label:n.label+" changed"}:n)});
    expect((await replayDossier(modified,JSON.stringify(record),digest)).status).toBe("graph-mismatch");
  });
});
