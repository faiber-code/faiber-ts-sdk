import assert from 'node:assert/strict';
import test from 'node:test';
import {randomUUID} from 'node:crypto';
import {FaiberSDK,readManageAgentProgress,parseManageAgentEvents} from '../packages/sdk/dist/index.js';
const thread=randomUUID();
const turn={sequence:3,status:'running',run_id:randomUUID(),client_message_id:randomUUID()};
const prompt={thread_id:thread,run_id:turn.run_id,ask_id:randomUUID(),question:'Which?',kind:'single_select',options:[{label:'A',value:'a'}]};
const page={thread_id:thread,after:5,more:false,turns:[turn],questions:[prompt]};

test('Manage status is an authenticated GET and does not replay the message',async()=>{
 const calls=[];
 const sdk=new FaiberSDK({domains:{manage:'https://test.example'},authMode:'cookie',axios:{adapter:async config=>{
  calls.push(config);
  return {config,status:200,statusText:'OK',headers:{},data:{...page,internal:'private',turns:[{...turn,draft:'private'}]}};
 }}});
 const result=await sdk.manage.getAgentProgress(thread,2);
 assert.deepEqual(result.data,page);
 assert.equal(calls[0].method,'get');
 assert.equal(calls[0].url,'/api/v1/agent/threads/'+thread+'/progress');
 assert.deepEqual(calls[0].params,{after:2});
 assert.equal(calls[0].data,undefined);
 assert.throws(()=>sdk.manage.getAgentProgress('foreign/id'));
 assert.throws(()=>sdk.manage.getAgentProgress(thread,-1));
 assert.equal(calls.length,1);
});

test('rejects mixed scopes, stalled cursors, competing sequences and hidden question kinds',()=>{
 for(const patch of [{thread_id:randomUUID()},{after:1},{turns:[turn,turn]},{after:2,turns:[],more:true},
 {questions:[{...prompt,thread_id:randomUUID()}]},{questions:[{...prompt,kind:'secret'}]},
 {turns:[{...turn,status:'unknown'}]},{turns:[{...turn,message_id:randomUUID()}]}]){
   assert.throws(()=>readManageAgentProgress({...page,...patch},thread,2));
 }
});

test('fragmented UTF-8 SSE accepts CR, LF and mixed line endings and ignores a truncated terminal event',async()=>{
 const bytes=new TextEncoder().encode('event: phase\rdata: writing\r\revent: ask_user\r\ndata: {"question":"کدام؟","ask_id":"id"}\n\r\nevent: complete\ndata: {"message":"partial"}\n');
 async function* split(){ for(const byte of bytes)yield Uint8Array.of(byte); }
 const events=[];for await(const event of parseManageAgentEvents(split()))events.push(event);
 assert.deepEqual(events.map(event=>event.event),['phase','ask_user']);
 assert.equal(events[1].data.question,'کدام؟');
});
test('early stop releases the browser stream reader',async()=>{
 let closed=false;
 const body=new ReadableStream({start(controller){controller.enqueue(new TextEncoder().encode('event: phase\ndata: writing\n\n'))},cancel(){closed=true}});
 for await(const event of parseManageAgentEvents(body)){assert.equal(event.data,'writing');break;}
 assert.equal(closed,true);
 assert.equal(body.locked,false);
});
