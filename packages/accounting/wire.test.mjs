import test from "node:test";
import assert from "node:assert/strict";
import { FaiberClient } from "@faiber/sdk-core";
import { AccountingApi } from "./dist/index.js";
import { accountingContract } from "./contracts.mjs";

test("Accounting calls preserve grants transport, document IDs, filters, and payment bodies", async () => {
  const calls = [];
  const api = new AccountingApi(new FaiberClient("accounting", {
    domains: { accounting: "https://accounting.example.invalid" },
    tokenProvider: { getTokens: () => ({ accessToken: "qa" }), setTokens: () => {} },
    axios: { adapter: async config => {
      calls.push(config);
      return { data: "", status: 200, statusText: "OK", headers: { "x-test": "book" }, config };
    }},
  })).operations;
  const seen = new Set();
  for (const [key, spec] of Object.entries(accountingContract)) {
    const [method, path] = key.slice("accounting:".length).split(" ");
    const args = [...path.matchAll(/\{([^}]+)\}/g)].map(([,name]) => name + "/فروش");
    const body = {id:"line", reason:"Duplicate bank import"};
    const query = {kind:"reconciliation", page:2};
    if (spec.input) args.push(body);
    if (spec.query) args.push(query);
    const response = await api[spec.methodName](...args,{timeout:1234});
    const config = calls.at(-1);
    assert.equal(config.headers.get("authorization"),"Bearer qa");
    assert.equal(config.method,method.toLowerCase());
    assert.equal(config.url,path.replace(/\{([^}]+)\}/g,(_,name)=>encodeURIComponent(name + "/فروش")));
    assert.equal(config.timeout,1234);
    if (spec.query) assert.deepEqual(config.params,query);
    if (spec.input) assert.deepEqual(JSON.parse(config.data),body);
    assert.equal(response.headers["x-test"],"book");
    seen.add(spec.methodName);
  }
  assert.equal(seen.size,31);
  assert.equal(calls.length,seen.size);
});
