import assert from 'node:assert/strict';
import test from 'node:test';
import {FaiberClient} from '../packages/core/dist/index.js';
import {IdpApi} from '../packages/idp/dist/index.js';

test("phone linking preserves session, method, body, verification status and abort signal", async()=>{
 const calls=[],signal=new AbortController().signal;
 const api=new IdpApi(new FaiberClient("idp",{domains:{idp:"https://identity.invalid"},authMode:"cookie",axios:{adapter:async config=>{
   calls.push(config);
   return {config,status:200,statusText:"OK",headers:{"x-request-id":"fixture"},data:{data:config.method==="post"?{sent:true}:{phone:null,verified:false}}};
 }}}));
 const {operations}=api;
 const status=await operations.phoneLinkStatus({signal});
 assert.equal(status.data.data.verified,false);
 await operations.requestPhoneLink({phone:"fixture"},{signal});
 await operations.confirmPhoneLink({code:"fixture"},{signal});
 assert.deepEqual(calls.map(c=>c.method),["get","post","put"]);
 for(const c of calls){assert.equal(c.url,"/api/v1/users/self/phone-link");assert.equal(c.signal,signal);assert.equal(c.withCredentials,true)}
 assert.deepEqual(JSON.parse(calls[1].data),{phone:"fixture"});
 assert.deepEqual(JSON.parse(calls[2].data),{code:"fixture"});
 assert.equal(typeof operations.userStatusGet,"function");
});
