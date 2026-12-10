import {describe,expect,it} from "vitest";
import {publicExports} from "./publicExports";
import {validateGraph} from "./knowledgeGraph";
describe("public mathematical data",()=>{
  it("publishes versioned, internally consistent, deterministic snapshots",()=>{
    const data=publicExports();
    expect(validateGraph(data["graph-v3.json"])).toEqual([]);
    expect(data["manifest.json"].resources.map(r=>r.path)).toEqual(["graph-v3.json","universe-v1.json","library-v1.json","coverage-v1.json"]);
    expect(data["manifest.json"].resources[0].nodes).toBe(data["graph-v3.json"].nodes.length);
    expect(data["manifest.json"].resources[1].edges).toBe(data["universe-v1.json"].edges.length);
    expect(data["manifest.json"].resources[2].entries).toBe(data["library-v1.json"].entries.length);
    expect(data["library-v1.json"].entries.length).toBeGreaterThanOrEqual(100);
    expect(data["manifest.json"].resources[3].objects).toBe(data["coverage-v1.json"].objects.length);
    expect(JSON.stringify(data)).toBe(JSON.stringify(publicExports()));
  });
});
