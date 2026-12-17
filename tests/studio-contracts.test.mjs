import {test} from "node:test";
import assert from "node:assert/strict";
import {FaiberClient} from "../packages/core/dist/index.js";
import {ChatApi} from "../packages/chat/dist/index.js";
import {studioContracts} from "../scripts/chat-studio-contracts.mjs";

test("the complete Studio transport uses the current principal, exact wire methods, binary responses and caller cancellation",async()=>{
 const seen=[];
 const api=new ChatApi(new FaiberClient("chat",{domains:{chat:"https://chat.invalid"},getAuthorization:()=>"Bearer fixture",axios:{adapter:async config=>{
   seen.push(config);return {config,headers:{"x-request-id":"test"},status:200,statusText:"OK",data:{data:{id:"run"}}};
 }}}));
 const id="id / β",options={signal:new AbortController().signal};
 const audio={request_id:"6f091e37-5960-4b4d-b92b-c765f029ea5a",mode:"voice",options:{voice:"warm"},prompt:"welcome"};
 const fixtures={
  studioPlanAudioMessage:audio,
  attachAssistantFiles:{attachment_ids:["7ed83054-01be-463f-84ae-a180efee662a"]},
  studioAudioQuote:audio,studioCreateAudio:{...audio,confirmed_cost:1600},
  studioCreateImage:{request_id:audio.request_id,prompt:"paint",model_id:"image",size:"1024x1024",images:[],confirmed_cost:100,currency:"IRR"},
  studioCreateVideo:{request_id:audio.request_id,prompt:"wave",model_id:"video",seconds:4,size:"1280x720"},
 };
 assert.equal(Object.keys(studioContracts).length,16);
 for(const [operation,contract] of Object.entries(studioContracts)){
   const [verb,path]=operation.split(" ");
   const input=fixtures[contract.methodName];
   const response=await api.operations[contract.methodName](...(path.includes("{")?[id]:[]),...(input?[input]:[]),options);
   const request=seen.at(-1);
   assert.equal(response.headers["x-request-id"],"test");
   assert.equal(request.method,verb.toLowerCase(),operation);
   assert.equal(request.url,"/api/v1"+path.replace(/\{\w+\}/,encodeURIComponent(id)));
   assert.equal(request.signal,options.signal);
   assert.equal(request.headers.get("authorization"),"Bearer fixture");
   if(input)assert.deepEqual(JSON.parse(request.data),input);
   assert.equal(request.responseType==="arraybuffer",["studioAudioContent","studioVideoContent"].includes(contract.methodName));
 }
 await api.studio.planAudioMessage(id,audio,options);
 await api.studio.attachFiles(id,fixtures.attachAssistantFiles,options);
 assert.equal(seen.at(-2).url,"/api/v1/conversations/"+encodeURIComponent(id)+"/studio/audio-message");
 assert.equal(seen.at(-1).url,"/api/v1/messages/"+encodeURIComponent(id)+"/attachments");
});
