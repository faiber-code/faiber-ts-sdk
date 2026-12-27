import assert from "node:assert/strict";
import test from "node:test";
import { AxiosHeaders } from "axios";
import { FaiberClient } from "../packages/core/dist/index.js";
import { SessionApi } from "../packages/session/dist/index.js";

function fixture() {
    const calls = [];
    const session = new SessionApi(new FaiberClient("session", {
        domains: { session: "https://classroom.invalid" },
        tokenProvider: { getTokens: () => ({ accessToken: "test-only" }), setTokens: () => {} },
        axios: { adapter: async config => {
            calls.push(config);
            return {
                config,
                data: config.responseType === "arraybuffer" ? new ArrayBuffer(4) : { status: "success", data: { revision: 3 } },
                headers: new AxiosHeaders({ "x-request-id": "room-wire" }),
                status: config.responseType === "arraybuffer" ? 206 : 200,
                statusText: "OK",
            };
        } },
    }));
    return { calls, operations: session.operations };
}

test("Session teacher uses authenticated JSON actions and raw presentation uploads", async () => {
    const { operations: op, calls } = fixture();
    const options = { signal: new AbortController().signal, timeout: 5000, headers: { "x-test": "fixture" } };
    const get = await op.presentationMemberStateGet("room/1", { sheet: 2 }, options);
    const board = { action: "board", public: false };
    const result = await op.presentationMemberControlPost("room/1", board, options);
    const edit = { action: "change", surface: "room", page: 1, before: [], after: [] };
    await op.presentationMemberActionPost("room/1", edit, options);
    const bytes = new Uint8Array([37, 80, 68, 70]).buffer;
    await op.presentationUploadPut("room/1", "f#1", bytes, { name: "درس.pdf" }, options);
    const download = await op.presentationMemberFileGet("room/1", "f#1", { ...options, headers: { Range: "bytes=0-3" } });
    const base = "/api/v1/rooms/room%2F1/presentation";
    assert.deepEqual(calls.map(c => [c.method, c.url]), [
        ["get", base], ["post", base + "/control"], ["post", base],
        ["put", base + "/files/f%231"], ["get", base + "/files/f%231"],
    ]);
    for (const call of calls) {
        assert.equal(call.headers.get("Authorization"), "Bearer test-only");
        assert.equal(call.signal, options.signal);
        assert.equal(call.timeout, 5000);
    }
    assert.equal(get.headers.get("x-request-id"), "room-wire");
    assert.equal(result.data.data.revision, 3);
    assert.deepEqual(calls[0].params, { sheet: 2 });
    assert.match(calls[1].headers.get("Content-Type"), /^application\/json/);
    assert.deepEqual(JSON.parse(calls[1].data), board);
    assert.deepEqual(JSON.parse(calls[2].data), edit);
    assert.equal(calls[3].headers.get("content-type"), "application/octet-stream");
    assert.equal(calls[3].headers.get("x-test"), "fixture");
    assert.deepEqual(calls[3].data, bytes);
    assert.equal(calls[3].params.name, "درس.pdf");
    assert.equal(calls[4].headers.get("Range"), "bytes=0-3");
    assert.equal(download.status, 206);
    assert.equal(download.data.byteLength, 4);
});

test("admitted guest presentation methods stay on the invitation routes and keep credentials", async () => {
    const { operations: op, calls } = fixture();
    const options = { withCredentials: true };
    const move = { action: "undo", surface: "room", page: 1, id: "ink" };
    await op.presentationGuestStateGet("test invite", { since: 9 }, options);
    await op.presentationGuestActionPost("test invite", move, options);
    await op.presentationGuestFileGet("test invite", "image/1", options);
    const base = "/api/v1/public/live-sessions/test%20invite/presentation";
    assert.deepEqual(calls.map(c => [c.method, c.url]), [
        ["get", base], ["post", base], ["get", base + "/files/image%2F1"],
    ]);
    assert.deepEqual(calls[0].params, { since: 9 });
    assert.deepEqual(JSON.parse(calls[1].data), move);
    assert(calls.every(c => c.withCredentials));
    assert.equal(calls[2].responseType, "arraybuffer");
});
