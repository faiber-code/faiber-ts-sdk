import type { JsonObject } from "@faiber/sdk-core";
import { actionIdentifier } from "./durable.js";
import type { ManageAgentQuestion } from "./types.js";

export type ManageTurnStatus = "running" | "completed" | "failed" | "cancelled";

export interface ManageTurnUpdate extends JsonObject {
  sequence: number;
  client_message_id: string;
  run_id: string;
  status: ManageTurnStatus;
  message_id?: string;
}

export interface ManagePendingQuestion extends ManageAgentQuestion {
  run_id: string;
  thread_id: string;
}

export interface ManageAgentProgress extends JsonObject {
  thread_id: string;
  /** Exclusive numeric cursor for the next page. */
  after: number;
  more: boolean;
  turns: ManageTurnUpdate[];
  /** A snapshot of pending questions at read time. Answers and model context are omitted. */
  questions: ManagePendingQuestion[];
}

function record(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}

export function readManageAgentProgress(input: unknown, threadId: string, after = 0): ManageAgentProgress {
  actionIdentifier(threadId);
  if (!Number.isSafeInteger(after) || after < 0 || !record(input) ||
    input.thread_id !== threadId || typeof input.more !== "boolean" ||
    typeof input.after !== "number" || !Number.isSafeInteger(input.after) ||
    input.after < after || (input.more && input.after === after) ||
    !Array.isArray(input.turns) || input.turns.length > 160 ||
    !Array.isArray(input.questions) || input.questions.length > 100)
    throw new TypeError("Invalid Manage progress page");

  const end = input.after;
  let previous = after;
  const turns = input.turns.map((row: unknown): ManageTurnUpdate => {
    if (!record(row) || typeof row.sequence !== "number" || !Number.isSafeInteger(row.sequence) ||
      row.sequence <= previous || row.sequence > end ||
      (row.status !== "running" && row.status !== "completed" &&
        row.status !== "failed" && row.status !== "cancelled"))
      throw new TypeError("Unexpected Manage turn status or sequence");
    actionIdentifier(row.run_id);
    actionIdentifier(row.client_message_id);
    previous = row.sequence;
    const turn: ManageTurnUpdate = {
      sequence: row.sequence, run_id: row.run_id, status: row.status, client_message_id: row.client_message_id,
    };
    if (row.message_id !== undefined) {
      actionIdentifier(row.message_id);
      if (row.status !== "completed") throw new TypeError("Only completed turns have a response");
      turn.message_id = row.message_id;
    }
    return turn;
  });
  const questions = input.questions.map((row: unknown): ManagePendingQuestion => {
    if (!record(row) || row.thread_id !== threadId || typeof row.question !== "string" ||
      !row.question.trim() || row.question.length > 24_000 || !Array.isArray(row.options) ||
      row.options.length > 20 || (row.kind !== "text" && row.kind !== "textarea" &&
        row.kind !== "single_select" && row.kind !== "number" && row.kind !== "boolean" && row.kind !== "date"))
      throw new TypeError("Invalid pending question");
    actionIdentifier(row.run_id);
    actionIdentifier(row.ask_id);
    const options = row.options.map((option: unknown) => {
      if (!record(option) || typeof option.label !== "string" || typeof option.value !== "string" ||
        !option.label.trim() || !option.value.trim() || option.label.length > 512 || option.value.length > 512)
        throw new TypeError("Invalid question option");
      return { label: option.label, value: option.value };
    });
    return { ask_id: row.ask_id, thread_id: threadId, run_id: row.run_id, question: row.question, options, kind: row.kind };
  });
  return { thread_id: threadId, after: end, more: input.more, turns, questions };
}
