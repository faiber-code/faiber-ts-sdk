import type { JsonObject, JsonValue } from "@faiber/sdk-core";
import type {
  ManageAgentActionEvent,
  ManageDurableActionSseEvent,
  ManageAgentCompleteEvent,
  ManageAgentEvent,
  ManageAgentQuestionEvent,
  ManageAgentStreamBody,
} from "./types.js";

function isReadableStream(body: ManageAgentStreamBody): body is ReadableStream<Uint8Array> {
  return typeof body !== "string" && "getReader" in body;
}

async function* streamChunks(body: ManageAgentStreamBody): AsyncGenerator<Uint8Array | string> {
  if (typeof body === "string") {
    yield body;
    return;
  }
  if (isReadableStream(body)) {
    const reader = body.getReader();
    let ended = false;
    try {
      while (true) {
        const part = await reader.read();
        if (part.done) { ended = true; break; }
        yield part.value;
      }
    } finally {
      if (!ended) void reader.cancel().catch(() => undefined);
      reader.releaseLock();
    }
    return;
  }
  for await (const part of body) yield part;
}

function parseEventBlock(block: string): ManageAgentEvent | null {
  let event = "message";
  let id: string | undefined;
  let retry: number | undefined;
  const data: string[] = [];
  for (const line of block.replaceAll("\r\n", "\n").split("\n")) {
    if (!line || line.startsWith(":")) continue;
    const separator = line.indexOf(":");
    const field = separator === -1 ? line : line.slice(0, separator);
    const value = separator === -1 ? "" : line.slice(separator + 1).replace(/^ /, "");
    if (field === "event") event = value;
    else if (field === "data") data.push(value);
    else if (field === "id") id = value;
    else if (field === "retry") {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) retry = parsed;
    }
  }
  if (!data.length) return null;
  const serialized = data.join("\n");
  let value: JsonValue | string = serialized;
  if (event !== "phase") {
    try {
      value = JSON.parse(serialized) as JsonValue;
    } catch {
      value = serialized;
    }
  }
  return {
    event,
    data: value,
    raw: block,
    ...(id === undefined ? {} : { id }),
    ...(retry === undefined ? {} : { retry }),
  };
}

/** Incrementally parses standard SSE blocks from browser ReadableStreams, Node streams, or text. */
export async function* parseManageAgentEvents(body: ManageAgentStreamBody): AsyncGenerator<ManageAgentEvent> {
  const decoder = new TextDecoder("utf-8", {fatal:true});
  // A transport ending midway through an event cannot confirm a completed run.
  // Read CR, LF and CRLF as line endings even across network chunks.
  let line = "", size = 0, skipLf = false;
  const lines: string[] = [];
  function* consume(text: string) {
    for (const char of text) {
      if (skipLf) {
        skipLf = false;
        if (char === "\n") continue;
      }
      if (++size > 2 * 1024 * 1024) throw new RangeError("Manage stream event too large");
      if (char !== "\r" && char !== "\n") {
        line += char;
        continue;
      }
      skipLf = char === "\r";
      if (line) {
        lines.push(line);
        line = "";
      } else {
        const event = parseEventBlock(lines.join("\n"));
        lines.length = 0;
        size = 0;
        if (event) yield event;
      }
    }
  }
  for await (const chunk of streamChunks(body)) {
    const text = typeof chunk === "string" ? decoder.decode() + chunk : decoder.decode(chunk, { stream: true });
    yield* consume(text);
  }
  yield* consume(decoder.decode());
}

function objectData(event: ManageAgentEvent): JsonObject | null {
  return typeof event.data === "object" && event.data !== null && !Array.isArray(event.data)
    ? event.data as JsonObject
    : null;
}

export function isManageAgentActionEvent(event: ManageAgentEvent): event is ManageAgentActionEvent {
  const data = objectData(event);
  return event.event === "browser_action" && typeof data?.action_id === "string" && typeof data.name === "string" && data.name !== "manage_sdk";
}

export function isManageAgentQuestionEvent(event: ManageAgentEvent): event is ManageAgentQuestionEvent {
  const data = objectData(event);
  return event.event === "ask_user" && typeof data?.ask_id === "string" && typeof data.question === "string";
}

export function isManageAgentCompleteEvent(event: ManageAgentEvent): event is ManageAgentCompleteEvent {
  const data = objectData(event);
  return event.event === "complete" && typeof data?.message === "string";
}

/** A durable reference never contains an executable target or legacy browser arguments. */
export function isManageDurableActionEvent(event:ManageAgentEvent):event is ManageDurableActionSseEvent {
 const data=objectData(event);
 const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
 const valid=(value:unknown)=>typeof value==='string'&&uuid.test(value)&&!/^0{8}-0{4}-0{4}-0{4}-0{12}$/.test(value);
 return event.event==='manage_action'&&data!==null&&Object.keys(data).length===3&&valid(data.action_id)&&valid(data.thread_id)&&data.protocol==='durable-manage-action-v1';
}
