import { describe, expect, it } from "vitest";
import { expressionNodeId, meaningNodeId, notationId, universeJourneyPath, readRouteMode, summarizeUniverse, indexUniverse, nodeKinds, objectNodeId, searchUniverse, universe, universeEdges, universeNodes, universePath, universeSnapshot, type UniverseNode, type UniverseEdge } from "./mathUniverse";
import { atlasObjects } from "./mathAtlas";
import { libraryEntries } from "./mathLibrary";
import { readingRelations } from "./atlasGraph";
import { greekLetters } from "./greekLetters";
import { mathSymbols } from "./mathSymbols";
import { latinLetters } from "./latinLetters";
describe("mathematical universe",()=>{
  it("indexes every nonblank inherited expression as a lexical example with a source-page connection",()=>{
    const records=[
      ...greekLetters.map(s=>({path:"/letter/"+s.slug,examples:[...s.formulaExamples,...s.stemUsageTable.map(r=>r.formula),...s.equationBreakdowns.map(e=>e.equation)]})),
      ...mathSymbols.map(s=>({path:"/symbol/"+s.slug,examples:s.equations.map(e=>e.equation)})),
      ...latinLetters.map(s=>({path:"/latin/"+s.slug,examples:[...s.uses.map(u=>u.example),...s.equations.map(e=>e.equation)]})),
    ];
    const strings=new Set<string>();
    for(const r of records) for(const value of r.examples.filter(e=>e.trim())) {
      strings.add(value);
      expect(universe.byId.get(expressionNodeId(value))?.kind).toBe("expression");
      expect(universe.neighbors(notationId(r.path)).some(n=>n.node.id===expressionNodeId(value)&&n.edges.some(e=>e.kind==="catalogue-example"&&e.status==="catalogue"))).toBe(true);
    }
    expect(universeNodes.filter(n=>n.kind==="expression")).toHaveLength(strings.size);
    expect(strings.size).toBeGreaterThan(100);
  });
  it("keeps alpha's contextual roles distinct and links each back to its source",()=>{
    const alpha=greekLetters.find(s=>s.slug==="alpha")!;
    for(const row of alpha.stemUsageTable) {
      const id=meaningNodeId("/letter/alpha",row.field,alpha.lowerChar,row.meaning);
      expect(universe.byId.get(id)?.route).toBe("/letter/alpha");
      expect(universe.neighbors(id).some(n=>n.node.id===notationId("/letter/alpha"))).toBe(true);
      expect(universe.neighbors(id).some(n=>n.node.id===expressionNodeId(row.formula))).toBe(true);
    }
    expect(universeEdges.filter(e=>["catalogue-example","contextual-meaning","illustrates-meaning"].includes(e.kind)).every(e=>e.status==="catalogue")).toBe(true);
  });
  it("indexes every existing object and library entry without duplicating identities",()=>{
    expect(new Set(universeNodes.map(n=>n.id)).size).toBe(universeNodes.length);
    for(const o of atlasObjects) expect(universe.byId.has(objectNodeId(o.id))).toBe(true);
    for(const b of libraryEntries) expect(universe.byId.has("reading:"+b.url)).toBe(true);
    for(const kind of nodeKinds) expect(universeNodes.some(n=>n.kind===kind)).toBe(true);
    for(const edge of universeEdges) {
      expect(universe.neighbors(edge.from).some(n=>n.node.id===edge.to&&n.edges.includes(edge))).toBe(true);
      expect(universe.neighbors(edge.to).some(n=>n.node.id===edge.from&&n.edges.includes(edge))).toBe(true);
    }
    for(const r of readingRelations) expect(universe.neighbors(objectNodeId(r.objectId)).some(n=>n.node.id==="reading:"+r.url)).toBe(true);
  });
  it("navigates from pi to Euler, preserving contextual evidence and shareable ids",()=>{
    const pi="notation:/letter/pi", euler=objectNodeId("euler-identity");
    expect(universe.path(pi,euler)).toEqual([pi,euler]);
    expect(universe.path(euler,pi)).toEqual([euler,pi]);
    expect(new URLSearchParams(universePath(pi).split("?")[1]).get("node")).toBe(pi);
    expect(searchUniverse("π","notation").some(n=>n.id===pi)).toBe(true);
    expect(universe.path("missing",euler)).toBeUndefined();
    expect(universe.path(pi,euler,1)).toBeUndefined();
    expect(universe.neighbors(euler).some(n=>n.node.kind==="formal-evidence")).toBe(true);
  });
  it("filters journey traversal by evidence and direction and preserves actual edge records",()=>{
    const nodes:UniverseNode[]=["a","b","c"].map(id=>({id,kind:"object",title:id,description:"fixture"}));
    const edges:UniverseEdge[]=[{id:"ab",from:"a",to:"b",kind:"curated-context",evidence:"context",status:"catalogue"},{id:"ac",from:"a",to:"c",kind:"curated-context",evidence:"source A",status:"source-linked",source:"https://example.org/a"},{id:"cb",from:"c",to:"b",kind:"curated-context",evidence:"source B",status:"source-linked",source:"https://example.org/b"}];
    const graph=indexUniverse(nodes,edges);
    expect(graph.journey("a","b")?.ids).toEqual(["a","b"]);
    expect(graph.journey("a","b","sourced")?.ids).toEqual(["a","c","b"]);
    expect(graph.journey("a","b","sourced")?.steps.map(s=>s.edges[0].id)).toEqual(["ac","cb"]);
    expect(graph.journey("b","a","outgoing")).toBeUndefined();
    expect(graph.journey("a","b","sourced",2)).toBeUndefined();
    expect(graph.journey("b","b")?.steps).toEqual([]);
    const params=new URLSearchParams(universeJourneyPath("notation:/letter/pi","reading:https://example.org/a?x=1","sourced").split("?")[1]);
    expect(params.get("node")).toBe("notation:/letter/pi");expect(params.get("to")).toBe("reading:https://example.org/a?x=1");expect(readRouteMode(params.get("mode"))).toBe("sourced");expect(readRouteMode("bad")).toBe("all");
  });
  it("preserves all evidence types in a portable export",()=>{
    const snapshot=JSON.parse(JSON.stringify(universeSnapshot()));
    expect(snapshot.schemaVersion).toBe(1);
    expect(snapshot.nodes).toHaveLength(universeNodes.length);
    expect(snapshot.edges).toHaveLength(universeEdges.length);
    expect(snapshot.semantics).toContain("do not establish");
    expect(universeEdges.filter(e=>e.status==="upstream-formal-reference").every(e=>e.source?.startsWith("https://github.com/"))).toBe(true);
  });
  it("gives object-specific experiments distinct identities and correct resource routes",()=>{
    for(const o of atlasObjects.filter(o=>o.experiment&&["physics-lab","research-lab","foundations"].includes(o.experiment))) {
      const id="experiment:"+o.experiment+":"+o.id;
      expect(universe.byId.get(id)?.route).toContain("/atlas/"+o.id+"?lens=experiments");
      expect(universe.neighbors(objectNodeId(o.id)).some(n=>n.node.id===id)).toBe(true);
    }
  });
  it("builds the overview from real category membership and cross-category edges",()=>{
    const overview=summarizeUniverse(universeNodes,universeEdges);
    expect(overview.groups.reduce((sum,g)=>sum+g.count,0)).toBe(universeNodes.length);
    for(const group of overview.groups) {
      expect(group.representatives.length).toBeLessThanOrEqual(5);
      expect(group.representatives.every(n=>n.kind===group.kind && universe.byId.has(n.id))).toBe(true);
    }
    const cross=universeEdges.filter(e=>universe.byId.get(e.from)!.kind!==universe.byId.get(e.to)!.kind);
    expect(overview.pairs.reduce((sum,p)=>sum+p.count,0)).toBe(cross.length);
    for(const pair of overview.pairs) expect(pair.count).toBe(cross.filter(e=>{const kinds=[universe.byId.get(e.from)!.kind,universe.byId.get(e.to)!.kind];return kinds.includes(pair.from)&&kinds.includes(pair.to);}).length);
  });
  it("handles a 10,000-node sparse hub without manufacturing pairwise edges",()=>{
    const nodes:UniverseNode[]=Array.from({length:10000},(_,i)=>({id:String(i),kind:"notation",title:String(i),description:"synthetic fixture"}));
    const edges:UniverseEdge[]=nodes.slice(1).map(n=>({id:"edge-"+n.id,from:"0",to:n.id,kind:"references-notation",evidence:"synthetic fixture",status:"catalogue"}));
    const index=indexUniverse(nodes,edges);
    expect(index.neighbors("0")).toHaveLength(9999);
    expect(index.path("1","9999")).toEqual(["1","0","9999"]);
    expect(edges).toHaveLength(9999);
    expect(()=>indexUniverse(nodes,[...edges,edges[0]])).toThrow("Invalid edge");
    expect(()=>indexUniverse(nodes,[{...edges[0],to:"unknown"}])).toThrow("Invalid edge");
  });
});

describe("universe search relevance",()=>{
  it("ranks an exact symbol or title above incidental references",()=>{
    expect(searchUniverse("π","notation")[0]?.id).toBe("notation:/letter/pi");
    expect(searchUniverse(universe.byId.get(objectNodeId("euler-identity"))!.title,"object")[0]?.id).toBe(objectNodeId("euler-identity"));
  });
  it("indexes library authors, editions and custodians and folds accents",()=>{
    expect(searchUniverse("Newton Cambridge","reading").some(n=>n.source==="https://cudl.lib.cam.ac.uk/view/PR-ADV-B-00039-00001/1")).toBe(true);
    expect(searchUniverse("theorie chaleur","reading").some(n=>n.title.includes("Théorie"))).toBe(true);
    expect(searchUniverse("Newton Cambridge","notation")).toEqual([]);
    expect(searchUniverse("")).toEqual(universeNodes);
  });
});
