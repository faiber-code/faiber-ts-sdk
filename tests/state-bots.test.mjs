import assert from "node:assert/strict";
import { test } from "node:test";
import { FaiberClient } from "../packages/core/dist/index.js";
import { StateApi } from "../packages/state/dist/index.js";

test("bot population operations preserve the scoped transport and State wire paths", async () => {
  const calls = [];
  const client = new FaiberClient("state", {
    domains: { state: "https://state.example.com" },
    axios: {
      adapter: async config => {
        calls.push(config);
        return { config, status: 200, statusText: "OK", data: { data: [] }, headers: { "x-request-id": "bot-test" } };
      },
    },
  });
  const state = new StateApi(client);
  const controller = new AbortController();
  const scope = "01a00000-0000-4000-8000-000000000001";
  const options = { headers: { "x-organization-id": scope }, signal: controller.signal };
  const key = "test-arena";
  const registration = {
    label: { en: "Test", fa: "آزمایش" },
    modes: [{ key: "casual", label: { en: "Casual", fa: "آزاد" }, minimum: 1, maximum: 2, activities: ["walk"] }],
    names: ["Ava", "Mina"],
  };
  const update = { revision: 1, modes: { casual: { minimum: 1, maximum: 1 } }, names: ["Ava Karimi", "Mina Akbari"] };
  const responses = [
    await state.bots.list(options),
    await state.bots.settings(key, options),
    await state.bots.register(key, registration, options),
    await state.bots.update(key, update, options),
    await state.bots.roster(key, options),
  ];
  assert.deepEqual(calls.map(({ method, url }) => [method, url]), [
    ["get", "/api/v1/bot-populations"],
    ["get", "/api/v1/bot-populations/test-arena"],
    ["post", "/api/v1/bot-populations/test-arena"],
    ["put", "/api/v1/bot-populations/test-arena"],
    ["get", "/api/v1/bot-populations/test-arena/roster"],
  ]);
  assert.deepEqual(JSON.parse(calls[2].data), registration);
  assert.deepEqual(JSON.parse(calls[3].data), update);
  assert.ok(calls.every(call => call.headers.get("x-organization-id") === scope && call.signal === controller.signal));
  assert.ok(responses.every(response => response.headers["x-request-id"] === "bot-test"));
});
