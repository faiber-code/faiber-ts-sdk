import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { LearningResponse } from "./activity.js";
import { id, proof } from "./homework-validation.js";

export type HomeworkView = "sets" | "exercises";
export type LibraryStatus = "active" | "inactive";
export interface HomeworkLibraryQuery {
  status?: LibraryStatus | "all" | "ready" | "blocked";
  course_id?: string;
  /** Only valid in the exercise view. */
  set_id?: string;
  search?: string;
  page?: number;
  size?: number;
}
interface LibraryIdentity {
  id: string;
  name?: string;
  course_id?: string;
  course?: string;
  linked: boolean;
  status: LibraryStatus;
}
interface LibrarySummary extends LibraryIdentity {
  /** Absent for a list-only or delivery-scoped reader. */
  revision?: string;
  uses?: number;
  sort_order: number;
  points: number;
  updated_at: string;
  blocked?:
    | "course"
    | "prompt"
    | "inactive"
    | "set_inactive"
    | "empty"
    | "exercises";
}
type Difficulty = "easy" | "medium" | "hard";
export interface HomeworkSetSummary extends LibrarySummary {
  name: string;
  exercises: number;
  ready: number;
  difficulty?: Difficulty;
}
export interface HomeworkExerciseSummary extends LibrarySummary {
  set_id: string;
  set_name: string;
  can_assign: boolean;
  attachments: number;
  question_type: "answer" | "notification" | "link";
  kind: "todo" | "project";
  is_final: boolean;
}
type Summary<V extends HomeworkView> = V extends "sets"
  ? HomeworkSetSummary
  : HomeworkExerciseSummary;
export interface HomeworkLibraryPage<V extends HomeworkView> {
  items: Summary<V>[];
  total: number;
  ready: number;
  set: (LibraryIdentity & { name: string }) | null;
}
export type HomeworkLibraryDetail<V extends HomeworkView> = Summary<V> & {
  description?: string;
} & (V extends "exercises" ? { question_text: string; answer?: string } : {});
interface LibraryFields {
  description?: string;
  status: LibraryStatus;
  points: number;
  sort_order: number;
}
export interface HomeworkSetInput extends LibraryFields {
  name: string;
  difficulty?: Difficulty;
  /** Omit to keep the current course on an update. */
  course_id?: string;
  unlink_course?: boolean;
}
export interface HomeworkExerciseInput extends LibraryFields {
  set_id: string;
  name?: string;
  question_text: string;
  answer?: string;
  question_type: HomeworkExerciseSummary["question_type"];
  kind: HomeworkExerciseSummary["kind"];
  is_final: boolean;
}
export type HomeworkLibraryInput<V extends HomeworkView> = V extends "sets"
  ? HomeworkSetInput
  : HomeworkExerciseInput;
const root = "/api/v1/homeworks/library";
function path(view: HomeworkView) {
  if (view !== "sets" && view !== "exercises")
    throw new TypeError("Invalid homework view");
  return root + "/" + view;
}
function status(value: LibraryStatus) {
  if (value !== "active" && value !== "inactive")
    throw new TypeError("Invalid availability");
  return value;
}
function clean(value: string | undefined, limit: number, required = false) {
  if (value != null && typeof value !== "string")
    throw new TypeError("Expected text");
  const v = value?.trim();
  if (!v && required) throw new TypeError("Missing required text");
  if (v && (v.includes("\0") || Array.from(v).length > limit))
    throw new RangeError("Invalid text");
  return v || undefined;
}
function fields(
  view: HomeworkView,
  input: HomeworkSetInput | HomeworkExerciseInput,
) {
  if (
    !Number.isFinite(input.points) ||
    input.points < 0 ||
    !Number.isInteger(input.sort_order) ||
    input.sort_order < 0 ||
    input.sort_order > 2147483647
  )
    throw new RangeError("Invalid points or order");
  const shared = {
    name: clean(input.name, 200, view === "sets"),
    description: clean(input.description, 8000),
    status: status(input.status),
    points: input.points,
    sort_order: input.sort_order,
  };
  if (view === "sets") {
    const set = input as HomeworkSetInput;
    if (
      (set.course_id !== undefined && set.unlink_course) ||
      (set.unlink_course !== undefined &&
        typeof set.unlink_course !== "boolean") ||
      (set.difficulty !== undefined &&
        !["easy", "medium", "hard"].includes(set.difficulty))
    )
      throw new TypeError("Invalid set fields");
    return {
      ...shared,
      course_id: set.course_id === undefined ? undefined : id(set.course_id),
      unlink_course: set.unlink_course,
      difficulty: set.difficulty,
    };
  }
  const q = input as HomeworkExerciseInput;
  if (
    !["todo", "project"].includes(q.kind) ||
    !["answer", "link", "notification"].includes(q.question_type) ||
    typeof q.is_final !== "boolean"
  )
    throw new TypeError("Invalid exercise fields");
  return {
    ...shared,
    set_id: id(q.set_id),
    question_text: clean(q.question_text, 16000, true),
    answer: clean(q.answer, 16000),
    question_type: q.question_type,
    kind: q.kind,
    is_final: q.is_final,
  };
}
function condition(options: RequestOptions | undefined, revision: string) {
  return {
    ...options,
    headers: { ...options?.headers, "If-Match": proof(revision) },
  };
}

export class HomeworkLibraryApi extends ServiceApi {
  list<V extends HomeworkView>(
    view: V,
    query: HomeworkLibraryQuery = {},
    options?: RequestOptions,
  ) {
    path(view);
    const { course_id, set_id, search, status, page, size } = query;
    if (
      (view === "sets" && set_id !== undefined) ||
      (status !== undefined &&
        !["active", "inactive", "all", "ready", "blocked"].includes(status))
    )
      throw new TypeError("Invalid library filter");
    if (
      (page !== undefined && (!Number.isSafeInteger(page) || page < 1)) ||
      (size !== undefined &&
        (!Number.isInteger(size) || size < 1 || size > 100)) ||
      ((page ?? 1) - 1) * (size ?? 20) > 2147483647
    )
      throw new RangeError("Invalid library page");
    const text = clean(search, 512);
    if (text && new TextEncoder().encode(text).length > 512)
      throw new RangeError("Search is too long");
    return this.client.get<LearningResponse<HomeworkLibraryPage<V>>>(
      root,
      {
        view,
        course_id: course_id === undefined ? undefined : id(course_id),
        set_id: set_id === undefined ? undefined : id(set_id),
        search: text,
        status,
        page,
        size,
      },
      options,
    );
  }
  detail<V extends HomeworkView>(
    view: V,
    item: string,
    options?: RequestOptions,
  ) {
    return this.client.get<LearningResponse<HomeworkLibraryDetail<V>>>(
      path(view) + "/" + id(item),
      undefined,
      options,
    );
  }
  /** Pass a new UUID for this creation and reuse it for every retry. */
  create<V extends HomeworkView>(
    view: V,
    input: HomeworkLibraryInput<V>,
    requestId: string,
    options?: RequestOptions,
  ) {
    return this.client.post<LearningResponse<HomeworkLibraryDetail<V>>>(
      path(view),
      fields(view, input),
      {
        ...options,
        headers: { ...options?.headers, "Idempotency-Key": id(requestId) },
      },
    );
  }
  /** Copy the reviewed exercise and its media into a separate, editable record. */
  copy(
    source: string,
    revision: string,
    input: HomeworkExerciseInput,
    requestId: string,
    options?: RequestOptions,
  ) {
    return this.client.post<
      LearningResponse<HomeworkLibraryDetail<"exercises">>
    >(
      path("exercises"),
      { ...fields("exercises", input), copy_id: id(source) },
      condition(
        {
          ...options,
          headers: { ...options?.headers, "Idempotency-Key": id(requestId) },
        },
        revision,
      ),
    );
  }
  update<V extends HomeworkView>(
    view: V,
    item: string,
    revision: string,
    input: HomeworkLibraryInput<V>,
    options?: RequestOptions,
  ) {
    return this.client.patch<LearningResponse<HomeworkLibraryDetail<V>>>(
      path(view) + "/" + id(item),
      fields(view, input),
      condition(options, revision),
    );
  }
  setStatus<V extends HomeworkView>(
    view: V,
    item: string,
    revision: string,
    value: LibraryStatus,
    options?: RequestOptions,
  ) {
    return this.client.patch<LearningResponse<HomeworkLibraryDetail<V>>>(
      path(view) + "/" + id(item),
      { status: status(value) },
      condition(options, revision),
    );
  }
  remove(
    view: HomeworkView,
    item: string,
    revision: string,
    options?: RequestOptions,
  ) {
    return this.client.delete<LearningResponse<{ id: string }>>(
      path(view) + "/" + id(item),
      condition(options, revision),
    );
  }
}
