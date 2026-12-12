import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildChecklist} from './server.mjs';

const config={ANTHROPIC_API_KEY:'mock-claude',TAVILY_API_KEY:'mock-tavily'};
const ok=(data)=>({ok:true,json:async()=>data});
const hit={title:'Permit guide',url:'https://detroitmi.gov/permit-guide',content:'The city asks applicants to submit the required forms.'};
test('all three sourced demos work without keys and never fetch',async()=>{
 for(const id of ['renovation','trade','storefront']){
  const result=await buildChecklist(id,{},()=>assert.fail('unexpected network'));
  assert.equal(result.mode,'demo');assert.equal(result.reason,'unconfigured');
  assert.equal(result.steps.length,3);
  for(const s of result.steps)for(const n of s.sources)assert.equal(new URL(result.sources[n].url).hostname,'detroitmi.gov');
 }
});
test('Tavily runs first; Claude receives Detroit-only evidence and no Tavily key',async()=>{
 let calls=0;
 const reply=await buildChecklist('renovation',config,async(url,options)=>{
  calls++;const body=JSON.parse(options.body);
  if(calls===1){
   assert.equal(url,'https://api.tavily.com/search');assert.equal(options.headers.authorization,'Bearer mock-tavily');
   assert.deepEqual(body.include_domains,['detroitmi.gov']);
   return ok({results:[hit,{...hit,url:'https://detroitmi.gov.example.com/misleading'},{...hit,url:'http://detroitmi.gov/wrong'}]});
  }
  assert.equal(url,'https://api.anthropic.com/v1/messages');assert.equal(options.headers['x-api-key'],'mock-claude');
  assert.equal(JSON.parse(body.messages[0].content).evidence.length,1);
  assert.ok(!options.body.includes('mock-tavily'));
  return ok({content:[{type:'text',text:JSON.stringify({steps:[
   {title:'Read the guide',detail:'Review the permit guide.',sources:[0]},
   {title:'Prepare application',detail:'Gather the required forms.',sources:[0]}
  ]})}]});
 });
 assert.equal(calls,2);assert.equal(reply.mode,'live');assert.equal(reply.sources.length,1);assert.ok(!('excerpt' in reply.sources[0]));
});
test('invalid links, invalid citations and provider errors fall back to the demo',async()=>{
 const bad=await buildChecklist('trade',config,async()=>ok({results:[{...hit,url:'https://example.com/permit'}]}));
 assert.equal(bad.reason,'unavailable');
 let calls=0;
 const badId=await buildChecklist('trade',config,async()=>++calls===1?ok({results:[hit]}):ok({content:[{type:'text',text:'{"steps":[{"title":"Apply","detail":"Apply with forms.","sources":[5]},{"title":"Review","detail":"Review each form.","sources":[0]}]}'}]}));
 assert.equal(badId.mode,'demo');
 assert.equal((await buildChecklist('trade',config,async()=>({ok:false,status:401}))).mode,'demo');
 await assert.rejects(buildChecklist('__proto__',config));
});
