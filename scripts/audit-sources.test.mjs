import test from 'node:test';
import assert from 'node:assert/strict';
import {collectSources,checkSource,auditSources,classify} from './audit-sources.mjs';
test('deduplicates URLs while retaining all source locations',()=>{
  const url='https://example.org/book';
  const rows=collectSources({nodes:[{id:'a',url}],relationships:[{id:'r',provenance:[{source:url}]}]},{entries:[{title:'A',url}]},{nodes:[{id:'b',source:url}],edges:[]});
  assert.equal(rows.length,1);
  assert.equal(rows[0].references.length,4);
});
test('distinguishes redirects, missing, throttled and inconclusive responses',()=>{
  for(const [code,state] of [[200,'reachable'],[302,'redirect-review'],[404,'missing-review'],[410,'missing-review'],[429,'restricted-or-throttled'],[403,'restricted-or-throttled'],[503,'inconclusive']])assert.equal(classify(code),state);
});
test('does not follow redirects and retries unsupported HEAD with GET',async()=>{
  const calls=[];
  const result=await checkSource('https://example.org/book',async (_url,opts)=>{calls.push(opts);return calls.length===1?new Response(null,{status:405}):new Response(null,{status:302,headers:{location:'/new'}});});
  assert.equal(result.state,'redirect-review');
  assert.equal(result.location,'/new');
  assert.deepEqual(calls.map(c=>c.method),['HEAD','GET']);
  assert.ok(calls.every(c=>c.redirect==='manual'));
});
test('does not request non-HTTPS/local references and records network failure',async()=>{
  let calls=0;
  const request=async()=>{calls++;throw Error('offline');};
  assert.equal((await checkSource('src/data/a.ts',request)).state,'non-http-reference');
  assert.equal((await checkSource('http://example.org',request)).state,'non-public-https');
  assert.equal((await checkSource('https://127.0.0.1',request)).state,'non-public-https');
  assert.equal(calls,0);
  const report=await auditSources([{url:'https://example.org',references:['a']}],request);
  assert.equal(report.counts.inconclusive,1);
});
