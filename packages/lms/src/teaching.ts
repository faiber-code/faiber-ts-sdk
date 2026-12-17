import { id, proof } from "./homework-validation.js";
import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { LearningResponse, LearningScope } from "./activity.js";

export type HomeworkLane =
  | "inbox"
  | "waiting"
  | "returned"
  | "reviewed"
  | "all";
export interface HomeworkReviewQuery {
  mode?: LearningScope;
  lane?: HomeworkLane;
  classroom_id?: string;
  search?: string;
  overdue?: boolean;
  page?: number;
  size?: number;
}
export interface HomeworkLearner {
  user_id: string;
  first_name?: string | Record<string, string> | null;
  last_name?: string | Record<string, string> | null;
}
export interface HomeworkEntry extends HomeworkLearner {
  id: string;
  homework: string;
  exercise: string;
  exercise_id: string;
  classroom_id: string | null;
  classroom: string | null;
  status: string;
  lane: Exclude<HomeworkLane, "all"> | "other";
  overdue: boolean;
  due_at: string | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
}
export interface HomeworkQueue {
  scope: "own" | "all";
  counts: Record<HomeworkLane, number>;
  total: number;
  items: Array<HomeworkEntry & { unread: boolean }>;
}
export type HomeworkDecision = { request_id: string } & (
  | { decision: "reviewed"; score?: number | null; feedback?: string | null }
  | { decision: "incomplete"; feedback: string; score?: null }
);
export interface HomeworkReviewDetail {
  entry: HomeworkEntry;
  revision: string;
  can_score: boolean;
  question: string;
  instructions: string | null;
  answer: string | null;
  score: number | null;
  points: number;
  messages: number;
  history: Array<{
    id: string;
    decision: HomeworkDecision["decision"];
    feedback: string | null;
    score: number | null;
    points: number;
    created_at: string;
  }>;
}
export interface HomeworkReceipt {
  assignment_id: string;
  review_id: string;
  replayed: boolean;
}
export interface TeachingClassroom {
  id: string;
  name: string;
  course: string;
  course_id: string;
}
export interface TeachingExercise {
  id: string;
  homework: string;
  name: string;
  question: string;
  instructions: string | null;
  points: number;
}
export interface TeachingPage<T> {
  exercise?: { id: string; name: string } | null;
  classroom: TeachingClassroom | null;
  total: number;
  items: T[];
}
export interface TeachingFilter {
  page?: number;
  size?: number;
  search?: string;
  selected_id?: string;
}
export interface ExerciseBatch {
  request_id: string;
  classroom_id: string;
  /** ID of the exercise (homework question), not the parent homework bank. */
  homework_id: string;
  /** null intentionally targets all current students. A subset cannot be empty. */
  student_ids: readonly string[] | null;
  due_at?: string | null;
}
export interface ExercisePreview {
  revision: string;
  classroom_id: string;
  classroom: string;
  course: string;
  exercise_id: string;
  homework: string;
  exercise: string | null;
  question: string;
  instructions: string | null;
  points: number;
  due_at: string | null;
  learners: number;
  selected: number;
  prior: number;
}
export interface HomeworkDiscussionMessage {
  id: string;
  author_id: string;
  body: string;
  filename: string | null;
  created_at: string;
}
export interface HomeworkReply {
  /** Teachers can require the same exercise, recipient and discussion previously reviewed. */
  revision?: string;
  id: string;
  body?: string;
  file?: Blob;
  filename?: string;
}

const root = "/api/v1/homeworks";
function discussion(assignmentId: string) {
  return root + "/assignments/" + id(assignmentId) + "/messages";
}
function pick({ page, size, selected_id, search }: TeachingFilter) {
  return {
    page,
    size,
    search,
    selected_id: selected_id === undefined ? undefined : id(selected_id),
  };
}
function prepare(input: ExerciseBatch): ExerciseBatch {
  const { request_id, classroom_id, homework_id, student_ids, due_at } = input;
  const students = student_ids === null ? null : student_ids.map(id);
  if (
    students &&
    (!students.length ||
      new Set(students.map((key) => key.toLowerCase())).size !==
        students.length)
  )
    throw new RangeError(
      "Choose distinct learners or explicitly select the whole class",
    );
  if (
    due_at != null &&
    (!Number.isFinite(Date.parse(due_at)) ||
      !/(Z|[+-]\d\d:\d\d)$/i.test(due_at))
  )
    throw new TypeError("Expected an ISO due date including the time zone");
  return {
    request_id: id(request_id),
    classroom_id: id(classroom_id),
    homework_id: id(homework_id),
    student_ids: students,
    ...(due_at === undefined ? {} : { due_at }),
  };
}
export class TeachingApi extends ServiceApi {
  reviews(
    {
      mode,
      lane,
      classroom_id,
      search,
      overdue,
      page,
      size,
    }: HomeworkReviewQuery = {},
    options?: RequestOptions,
  ) {
    if (classroom_id !== undefined) id(classroom_id);
    return this.client.get<LearningResponse<HomeworkQueue>>(
      root + "/reviews",
      { mode, lane, classroom_id, search, overdue, page, size },
      options,
    );
  }
  review(assignmentId: string, options?: RequestOptions) {
    return this.client.get<LearningResponse<HomeworkReviewDetail>>(
      root + "/reviews/" + id(assignmentId),
      undefined,
      options,
    );
  }
  /** The revision covers the assignment, exercise, teacher and latest discussion. */
  decide(
    assignmentId: string,
    revision: string,
    decision: HomeworkDecision,
    options?: RequestOptions<HomeworkDecision>,
  ) {
    const { request_id, feedback, score } = decision;
    id(request_id);
    if (decision.decision !== "reviewed" && decision.decision !== "incomplete")
      throw new TypeError("Unknown decision");
    if (
      decision.decision === "incomplete" &&
      (!feedback?.trim() || score != null)
    )
      throw new TypeError(
        "Explain what the learner should revise and omit the grade",
      );
    if (score != null && (!Number.isFinite(score) || score < 0))
      throw new RangeError("Invalid score");
    if (feedback != null && Array.from(feedback.trim()).length > 4000)
      throw new RangeError("Feedback is too long");
    const body: HomeworkDecision =
      decision.decision === "incomplete"
        ? {
            request_id,
            decision: "incomplete",
            feedback: decision.feedback.trim(),
          }
        : {
            request_id,
            decision: "reviewed",
            ...(feedback === undefined ? {} : { feedback }),
            ...(score === undefined ? {} : { score }),
          };
    return this.client.patch<
      LearningResponse<HomeworkReceipt>,
      HomeworkDecision
    >(root + "/reviews/" + id(assignmentId), body, {
      ...options,
      headers: { ...options?.headers, "If-Match": proof(revision) },
    });
  }
  classrooms(
    query: TeachingFilter & { exercise_id?: string } = {},
    options?: RequestOptions,
  ) {
    return this.client.get<
      LearningResponse<TeachingPage<TeachingClassroom & { learners: number }>>
    >(
      root + "/teaching-options",
      {
        ...pick(query),
        ...(query.exercise_id === undefined
          ? {}
          : { exercise_id: id(query.exercise_id) }),
      },
      options,
    );
  }
  exercises(
    classroomId: string,
    query: TeachingFilter = {},
    options?: RequestOptions,
  ) {
    return this.client.get<LearningResponse<TeachingPage<TeachingExercise>>>(
      root + "/teaching-options",
      { ...pick(query), classroom_id: id(classroomId) },
      options,
    );
  }
  roster(
    classroomId: string,
    { page, size, selected_id }: Omit<TeachingFilter, "search"> = {},
    options?: RequestOptions,
  ) {
    return this.client.get<
      LearningResponse<TeachingPage<HomeworkLearner & { id: string }>>
    >(
      root + "/teaching-options",
      {
        page,
        size,
        selected_id: selected_id === undefined ? undefined : id(selected_id),
        classroom_id: id(classroomId),
        roster: true,
      },
      options,
    );
  }
  preview(input: ExerciseBatch, options?: RequestOptions<ExerciseBatch>) {
    return this.client.post<LearningResponse<ExercisePreview>, ExerciseBatch>(
      root + "/assignments/preview",
      prepare(input),
      options,
    );
  }
  /** Pass the preview's revision and identical body. Reuse both for a retry. */
  assign(
    revision: string,
    input: ExerciseBatch,
    options?: RequestOptions<ExerciseBatch>,
  ) {
    return this.client.post<LearningResponse<number>, ExerciseBatch>(
      root + "/assignments/batch",
      prepare(input),
      {
        ...options,
        headers: { ...options?.headers, "If-Match": proof(revision) },
      },
    );
  }
  thread(assignmentId: string, before?: string, options?: RequestOptions) {
    return this.client.get<LearningResponse<HomeworkDiscussionMessage[]>>(
      discussion(assignmentId),
      { before: before === undefined ? undefined : id(before) },
      options,
    );
  }
  postMessage(
    assignmentId: string,
    { id: messageId, body, file, filename, revision }: HomeworkReply,
    options?: RequestOptions<FormData>,
  ) {
    if (!body?.trim() && !file)
      throw new RangeError("Provide a message or attachment");
    if (body && Array.from(body.trim()).length > 4000)
      throw new RangeError("Message is too long");
    const data = new FormData();
    data.append("id", id(messageId));
    if (body?.trim()) data.append("body", body.trim());
    if (file) {
      const name =
        filename ??
        ("name" in file && typeof file.name === "string" ? file.name : "");
      if (
        file.size === 0 ||
        file.size > 5242880 ||
        !name.trim() ||
        new TextEncoder().encode(name).length > 240 ||
        /[\p{Cc}/\\]/u.test(name)
      )
        throw new RangeError("Invalid homework attachment");
      data.append("file", file, name);
    }
    return this.client.post<LearningResponse<string>, FormData>(
      discussion(assignmentId),
      data,
      revision === undefined
        ? options
        : {
            ...options,
            headers: { ...options?.headers, "If-Match": proof(revision) },
          },
    );
  }
  markRead(
    assignmentId: string,
    messageId: string,
    options?: RequestOptions<{ message_id: string }>,
  ) {
    return this.client.post<LearningResponse<null>, { message_id: string }>(
      discussion(assignmentId) + "/read",
      { message_id: id(messageId) },
      options,
    );
  }
  file(assignmentId: string, messageId: string, options?: RequestOptions) {
    return this.client.get<Blob>(
      discussion(assignmentId) + "/" + id(messageId) + "/file",
      undefined,
      { ...options, responseType: "blob" },
    );
  }
}
