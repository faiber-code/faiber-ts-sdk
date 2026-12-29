import test from "node:test";
import assert from "node:assert/strict";
import { FaiberClient } from "@faiber/sdk-core";
import { ErpApi } from "./dist/index.js";
import { erpContract } from "./contracts.mjs";

test("Every reviewed ERP operation preserves the method, encoded path, query, body, authorization and response", async () => {
  const calls = [];
  const client = new ErpApi(new FaiberClient("erp", {
    domains: {erp:"https://erp.example.invalid"},
    tokenProvider: {getTokens: () => ({accessToken:"erp-test"}), setTokens: () => {}},
    axios: { adapter: async config => {
      calls.push(config);
      return {data:"",status:200,statusText:"OK",headers:{"x-request-id":"erp-probe"}, config};
    }},
  }));
  const names = new Set();
  for (const [key, spec] of Object.entries(erpContract)) {
    const [method,path] = key.slice(4).split(" ");
    const args = [...path.matchAll(/\{([^}]+)\}/g)].map(([,name]) => name==="kind"?"item":"id/کد");
    const body = {revision:2};
    const query = {warehouse:"WH",limit:20};
    if (spec.input) args.push(body);
    if (spec.query) args.push(query);
    const response = await client.operations[spec.methodName](...args,{timeout:4321});
    const config = calls.at(-1);
    assert.equal(config.headers.get("authorization"),"Bearer erp-test");
    assert.equal(config.method,method.toLowerCase());
    assert.equal(config.url,path.replaceAll("{kind}","item").replace(/\{[^}]+\}/g,encodeURIComponent("id/کد")));
    assert.equal(config.timeout,4321);
    if (spec.query) assert.deepEqual(config.params,query);
    if (spec.input) assert.deepEqual(JSON.parse(config.data),body);
    assert.equal(response.headers["x-request-id"],"erp-probe");
    names.add(spec.methodName);
  }
  assert.equal(names.size,25);
  assert.equal(calls.length,names.size);
});
