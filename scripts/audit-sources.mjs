import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

export function collectSources(graph, library, universe) {
  const sources = new Map();
  function add(value, ref) {
    if (typeof value !== 'string' || !value) return;
    const refs = sources.get(value) ?? new Set();
    refs.add(ref);
    sources.set(value, refs);
  }
  for (const entry of library.entries) add(entry.url, 'library:'+entry.title);
  for (const node of graph.nodes) add(node.url, 'graph:'+node.id);
  for (const edge of graph.relationships) for (const p of edge.provenance) add(p.source, 'assertion:'+edge.id);
  for (const node of universe.nodes) add(node.source, 'universe:'+node.id);
  for (const edge of universe.edges) add(edge.source, 'universe-edge:'+edge.id);
  return [...sources].sort(([a],[b])=>a.localeCompare(b)).map(([url,refs])=>({url, references:[...refs].sort()}));
}

export function classify(status) {
  if (status >= 200 && status < 300) return 'reachable';
  if (status >= 300 && status < 400) return 'redirect-review';
  if (status === 404 || status === 410) return 'missing-review';
  if ([401,403,429,451].includes(status)) return 'restricted-or-throttled';
  return 'inconclusive';
}

export async function checkSource(url, request=fetch) {
  let target;
  try { target=new URL(url); } catch { return {state:'non-http-reference'}; }
  if (target.protocol !== 'https:' || target.username || target.password || target.port || !target.hostname.includes('.') || /^(localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2[0-9]|3[01])\.)/i.test(target.hostname)) return {state:'non-public-https'};
  // Never follow redirects automatically. HEAD can be unsupported; use a bounded GET
  // without reading the body only in that case. Availability is not factual verification.
  try {
    let method='HEAD';
    const options={redirect:'manual',signal:AbortSignal.timeout(12000),headers:{'User-Agent':'GeekToMe-source-audit/1.0'}};
    let response=await request(target,{...options,method});
    if ([405,501].includes(response.status)) {
      await response.body?.cancel();
      method='GET';
      response=await request(target,{...options,signal:AbortSignal.timeout(12000),method,headers:{...options.headers,Range:'bytes=0-0'}});
    }
    const result={state:classify(response.status),status:response.status,method};
    if(result.state==='redirect-review') result.location=response.headers.get('location');
    await response.body?.cancel();
    return result;
  } catch (error) {
    return {state:'inconclusive',reason:error?.name==='TimeoutError'?'timeout':'network-or-protocol-error'};
  }
}

// Group by origin: at most one active request per origin, and at most four overall.
export async function auditSources(sources, request=fetch) {
  const groups=new Map();
  for(const source of sources){
    let origin;
    try {origin=new URL(source.url).origin;} catch {origin='non-http';}
    const group=groups.get(origin)??[];group.push(source);groups.set(origin,group);
  }
  const queue=[...groups.values()], results=[];
  async function worker(){
    while(queue.length){
      const group=queue.shift();
      for(const source of group) results.push({...source,...await checkSource(source.url,request)});
    }
  }
  await Promise.all(Array.from({length:Math.min(4,queue.length)},worker));
  results.sort((a,b)=>a.url.localeCompare(b.url));
  const counts={};
  for(const result of results)counts[result.state]=(counts[result.state]??0)+1;
  return {schemaVersion:1,checkedAt:new Date().toISOString(),semantics:'HTTP availability observations only; redirects, missing responses and restrictions require editorial review. No source is automatically removed.',counts,results};
}

async function main(){
  const folder=process.argv[2]??'docs/data', output=process.argv[3]??'source-health.json';
  const load=async name=>JSON.parse(await readFile(join(folder,name),'utf8'));
  const [graph,library,universe]=await Promise.all(['graph-v3.json','library-v1.json','universe-v1.json'].map(load));
  const report=await auditSources(collectSources(graph,library,universe));
  await writeFile(output,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report.counts));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main();
