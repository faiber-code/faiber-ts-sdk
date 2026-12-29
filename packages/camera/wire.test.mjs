import test from "node:test";
import assert from "node:assert/strict";
import { FaiberClient, MemoryTokenProvider } from "@faiber/sdk-core";
import { CameraApi, CameraOperations } from "./dist/index.js";
import { cameraContract } from "./contracts.mjs";

const source = "cbd876cb-f8d8-427a-a857-5f6072082297";
const camera = "https://camera.invalid";
function client(config = {}) {
  const calls = [];
  const api = new CameraApi(new FaiberClient("camera", {
    domains: {camera},
    axios: {adapter: async request => {
      calls.push(request);
      return {data: {status:"success"}, status:200, statusText:"OK", headers:{"x-id":"id"}, config:request};
    }},
    ...config,
  })).operations;
  return {calls, api};
}

test("all reviewed operator and node routes preserve IDP or worker Bearer auth and transport details", async () => {
  const tokenProvider = new MemoryTokenProvider();
  await tokenProvider.setTokens({accessToken:"fixture"});
  const {calls,api} = client({tokenProvider});
  const operations = Object.values(cameraContract);
  assert.equal(operations.length, 28);
  assert.deepEqual(Object.getOwnPropertyNames(CameraOperations.prototype).filter(x=>x!=="constructor").sort(),
                   operations.map(x=>x.methodName).sort());
  const jpeg = Uint8Array.of(255,216,255,217).buffer;
  for (const [key, op] of Object.entries(cameraContract)) {
    const [verb, path] = key.slice(7).split(" ");
    const id = op.module ? "motion" : source;
    const args = [];
    if(path.includes("{id}")) args.push(id);
    if(op.input) args.push(op.jpeg ? jpeg : {id});
    if(op.query) args.push({limit:5,source_id:source});
    if(op.revision) args.push(0);
    const signal = new AbortController().signal;
    args.push({signal, timeout:5000,headers: {"x-correlation-id":"abc"}});
    const result = await api[op.methodName](...args);
    assert.equal(result.status,200);
    assert.equal(result.headers.get("x-id"),"id");
    const request = calls.at(-1);
    assert.equal(request.method,verb.toLowerCase());
    assert.equal(request.url,path.replace("{id}",id));
    assert.equal(request.baseURL,camera);
    assert.equal(request.signal,signal);
    assert.equal(request.headers.get("authorization"),"Bearer fixture");
    assert.equal(request.headers.get("x-correlation-id"),"abc");
    if (op.revision) assert.equal(request.headers.get("if-match"),"0");
    if (op.query) assert.deepEqual(request.params,{limit:5,source_id:source});
    if (op.binary) assert.equal(request.responseType,"arraybuffer");
    if (verb !== "GET") {
      assert.equal(request.headers.get("content-type"),op.jpeg?"image/jpeg":"application/json");
      if (op.jpeg) assert.deepEqual(request.data,jpeg);
      else assert.deepEqual(JSON.parse(request.data),op.jsonEmpty?{}:{id});
    }
  }
});

test("secure cookie mode, cancellation and header overrides", async () => {
  const {calls,api}=client({authMode:"cookie"});
  await api.installModule("motion",27,{headers:{"if-match":"0","content-type":"text/plain"}});
  const req = calls[0];
  assert.equal(req.withCredentials,true);
  assert.equal(req.headers.get("Authorization"),undefined);
  assert.equal(req.headers.get("If-Match"),"27");
  assert.equal(req.headers.get("Content-Type"),"application/json");
  const ctl = new AbortController();
  ctl.abort();
  await assert.rejects(api.config({signal:ctl.signal}), {code:"ERR_CANCELED"});
  assert.equal(calls.length,1);
});
