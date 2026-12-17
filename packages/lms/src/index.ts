import { HomeworkLibraryApi } from "./library.js";
import { TeachingApi } from "./teaching.js";
import { ClassroomRegisters } from "./register.js";
import type * as Activity from "./activity.js";
import { LmsNotificationSettingsApi, LmsEligibleContactsApi } from "./notification-settings.js";
import { LmsMediaApi } from "./media.js";
import { InteractiveLearningApi } from "./interactive.js";
import { RestResource, ServiceApi, type AxiosResponse, type Identifier, type QueryParams, type PageQuery, type RequestOptions } from "@faiber/sdk-core";
import type * as T from "./types.js";
import type { ClassroomCalendarRequest, ClassroomCalendarQuery } from "./calendar.types.js";
import type * as O from "./operations.types.js";
type R<E extends T.LmsEntity, C, U, Q extends QueryParams = PageQuery> = RestResource<E, C, U, T.LmsListResponse<E>, T.LmsResponse<E>, Q, import("./wire.types.js").LmsEmptyMutationResponse>;
import { LmsOperations } from "./operations.js";

export interface LmsReportResponses {
    teachers: O.ReportTeachersGetResponse;
    consultants: O.ReportConsultantsGetResponse;
    courses: O.ReportCoursesGetResponse;
    students: O.ReportStudentsGetResponse;
    classrooms: O.ReportClassroomsGetResponse;
}

/** Exact server-side totals and the complete responses used to calculate them. */
export interface LmsStudentStatistics {
    counts: {
        classroom_count: number;
        homework_count: number;
        exam_count: number;
    };
    responses: {
        summary: AxiosResponse<O.ReportStudentSummaryGetResponse>;
        classrooms: AxiosResponse<O.ClassroomIndexClassroomGetResponse>;
        homeworkAssignments: AxiosResponse<O.HomeworkIndexAssignmentGetResponse>;
        examAttempts: AxiosResponse<O.ExamIndexAttemptGetResponse>;
    };
}

function assignmentListQuery(params?: T.HomeworkAssignmentListQuery): O.HomeworkIndexAssignmentGetQuery | undefined {
    if (!params) return undefined;
    const { statuses, ...query } = params;
    return {
        ...query,
        ...(statuses?.length ? { status: statuses.join(",") } : {}),
    };
}

/** Delivery details for assigning a selected exercise to one learner. */
export interface HomeworkItemAssignmentInput {
    user_id: string;
    status: T.HomeworkAssignmentStatus;
    classroom_id?: string | null;
    teacher_user_id?: string | null;
    consultant_user_id?: string | null;
    support_user_id?: string | null;
    due_at?: string | null;
    answer_text?: string | null;
    score?: number | null;
}

/** Complete CRUD surface for homework-item delivery assignments. */
export class HomeworkAssignmentsApi extends ServiceApi {
    private readonly operations = new LmsOperations(this.client);
    list(params?: T.HomeworkAssignmentListQuery, options?: RequestOptions) {
        return this.operations.homeworkIndexAssignmentGet(assignmentListQuery(params), options);
    }
    show(id: Identifier, options?: RequestOptions) {
        return this.operations.homeworkShowAssignmentGet(id, options);
    }
    /** Creates a delivery. homework_id must be the exercise's id, not its parent homework_id or bank id. Requires lms:homework:create. */
    create(data: O.HomeworkStoreAssignmentPostInput, options?: RequestOptions<O.HomeworkStoreAssignmentPostInput>) {
        return this.operations.homeworkStoreAssignmentPost(data, options);
    }
    /**
     * Assigns a selected homework-bank exercise, using item.id instead of its parent item.homework_id.
     * Requires lms:homework:create and a learner user_id. Returns the full assignment Axios response.
     * Invalid local item/learner data throws TypeError; server validation, access, and network failures reject with AxiosError.
     * Forward signal/progress/timeout options through the authenticated SDK transport. Existing placeholders need backend validation.
     */
    createForItem(item: T.HomeworkBankItem, data: HomeworkItemAssignmentInput, options?: RequestOptions<O.HomeworkStoreAssignmentPostInput>) {
        if (!item.id?.trim() || !item.question_text?.trim() || item.status !== "active") {
            throw new TypeError("Select an active homework exercise with an id and question text, not a bank");
        }
        if (!data.user_id?.trim()) throw new TypeError("A learner user_id is required");
        return this.create({ ...data, homework_id: item.id }, options);
    }
    update(id: Identifier, data: O.HomeworkUpdateAssignmentPatchInput, options?: RequestOptions<O.HomeworkUpdateAssignmentPatchInput>) {
        return this.operations.homeworkUpdateAssignmentPatch(id, data, options);
    }
    delete(id: Identifier, options?: RequestOptions) {
        return this.operations.homeworkDestroyAssignmentDelete(id, options);
    }
}

function classroomSessionRoomId(reference: T.ClassroomSessionRoomReference): string | null {
    return typeof reference === "string" ? reference : reference.session_room_id;
}

function sessionUiUrl(path: string, baseUrl?: string): string {
    if (!baseUrl) return path;
    try { return new URL(path, baseUrl).toString(); }
    catch { return `${baseUrl.replace(/\/$/, "")}${path}`; }
}

/** Builds the authenticated LMS exam page URL from an exam-attempt UUID. */
export function examPageUrl(attemptId: Identifier, lmsBaseUrl?: string): string {
    return sessionUiUrl(`/dashboard/exam/${encodeURIComponent(attemptId)}`, lmsBaseUrl);
}

/** Builds the public certificate verification page URL from its public code. */
export function certificateViewUrl(code: Identifier, lmsBaseUrl?: string): string {
    return sessionUiUrl(`/certificate/${encodeURIComponent(code)}`, lmsBaseUrl);
}

/** Builds the public, generated certificate SVG URL from its public code. */
export function certificateImageUrl(code: Identifier, lmsBaseUrl?: string): string {
    return sessionUiUrl(`/api/v1/public/certificates/${encodeURIComponent(code)}/image.svg`, lmsBaseUrl);
}

/** Builds the Session UI URL for an LMS classroom session, or `null` before a room is provisioned. */
export function classroomSessionViewUrl(reference: T.ClassroomSessionRoomReference, sessionBaseUrl?: string): string | null {
    const roomId = classroomSessionRoomId(reference);
    return roomId ? sessionUiUrl(`/view/room/${encodeURIComponent(roomId)}`, sessionBaseUrl) : null;
}

/** Builds the Session recording UI URL for an LMS classroom session, or `null` before a room is provisioned. */
export function classroomSessionRecordingUrl(reference: T.ClassroomSessionRoomReference, sessionBaseUrl?: string): string | null {
    const roomId = classroomSessionRoomId(reference);
    return roomId ? sessionUiUrl(`/view/recording/${encodeURIComponent(roomId)}`, sessionBaseUrl) : null;
}

/** Classroom name, course name, legacy code, or exact short ID plus the normal list filters. */
export interface ClassroomSearchInput extends O.ClassroomIndexClassroomGetQuery { search: string; }

export class LmsApi extends ServiceApi {
    readonly notificationSettings = new LmsNotificationSettingsApi(this.client);
    readonly eligibleContacts = new LmsEligibleContactsApi(this.client);
    /** Transfer learner-owned LMS records atomically (user_data:transfer).
     * Supply a stable Idempotency-Key through idempotencyKey; repeat the same IDs to replay.
     * 422: invalid/missing users or key; 409: active attempts, collisions or key reuse.
     * Office financial records and staff assignments are excluded. See package README for scope.
     */
    transferUserData(data: T.TransferUserDataInput, idempotencyKey: string, options?: RequestOptions<T.TransferUserDataInput>) {
        return this.operations.transferUserDataPost(data, idempotencyKey, options);
    }
    readonly media = new LmsMediaApi(this.client);
    readonly interactive = new InteractiveLearningApi(this.client);
    readonly operations = new LmsOperations(this.client);
    readonly courses: R<T.Course, T.CreateCourseInput, T.UpdateCourseInput, O.CourseIndexCourseGetQuery> = new RestResource(this.client, "/api/v1/courses", { supported: ["list", "show", "create", "update", "delete"] });
    readonly courseCategories: R<T.CourseCategory, T.CreateCourseCategoryInput, T.UpdateCourseCategoryInput> = new RestResource(this.client, "/api/v1/courses/categories", { supported: ["list", "show", "create", "update", "delete"] });
    /** @deprecated This resource is not mounted by the supported LMS revision; all methods reject before HTTP. */
    readonly videoSections: R<T.VideoSection, T.CreateVideoSectionInput, T.UpdateVideoSectionInput> = new RestResource(this.client, "/api/v1/courses/video-sections", { supported: [] });
    readonly classrooms: RestResource<T.Classroom, T.CreateClassroomInput, T.UpdateClassroomInput, O.ClassroomIndexClassroomGetResponse, T.LmsResponse<T.Classroom>, O.ClassroomIndexClassroomGetQuery, import("./wire.types.js").LmsEmptyMutationResponse> = new RestResource(this.client, "/api/v1/classrooms", { supported: ["list", "show", "create", "update", "delete"] });
    readonly classroomSessions: RestResource<T.ClassroomSession, T.CreateClassroomSessionInput, T.UpdateClassroomSessionInput, T.ClassroomSessionPageResponse, T.LmsResponse<T.ClassroomSession>, O.ClassroomIndexSessionGetQuery> = new RestResource(this.client, "/api/v1/classrooms/sessions", { supported: ["list", "show", "create", "update"] });
    readonly exams: R<T.Exam, T.CreateExamInput, T.UpdateExamInput, T.ExamListQuery> = new RestResource(this.client, "/api/v1/exams", { supported: ["list", "show", "create", "update", "delete"] });
    /** Exam definitions, explicitly named as the exam-bank layer. */
    readonly examBanks: R<T.ExamBank, T.CreateExamInput, T.UpdateExamInput, T.ExamListQuery> = new RestResource(this.client, "/api/v1/exams", { supported: ["list", "show", "create", "update", "delete"] });
    readonly examQuestions: R<T.ExamQuestion, T.CreateExamQuestionInput, T.UpdateExamQuestionInput, O.ExamIndexQuestionGetQuery> = new RestResource(this.client, "/api/v1/exams/questions", { supported: ["list", "show", "create", "update", "delete"] });
    /** Items/questions contained by exam banks. Filter lists with `exam_id`. */
    readonly examBankItems: R<T.ExamBankItem, T.CreateExamQuestionInput, T.UpdateExamQuestionInput, O.ExamIndexQuestionGetQuery> = new RestResource(this.client, "/api/v1/exams/questions", { supported: ["list", "show", "create", "update", "delete"] });
    readonly examSessions: R<T.ExamSession, T.CreateExamSessionInput, T.UpdateExamSessionInput, T.ExamSessionListQuery> = new RestResource(this.client, "/api/v1/exams/sessions", { supported: ["list", "show", "create", "update", "delete"] });
    readonly homeworks: R<T.Homework, T.CreateHomeworkInput, T.UpdateHomeworkInput, T.HomeworkListQuery> = new RestResource(this.client, "/api/v1/homeworks", { supported: ["list", "show", "create", "update", "delete"] });
    readonly homeworkBanks: R<T.HomeworkBank, T.CreateHomeworkBankInput, T.UpdateHomeworkBankInput, T.HomeworkBankListQuery> = new RestResource(this.client, "/api/v1/homework-banks", { supported: ["list", "show", "create", "update", "delete"] });
    readonly homeworkQuestions: R<T.HomeworkQuestion, T.CreateHomeworkQuestionInput, T.UpdateHomeworkQuestionInput, O.HomeworkIndexQuestionGetQuery> = new RestResource(this.client, "/api/v1/homeworks/questions", { supported: ["list", "show", "create", "update"] });
    /** Delivered homework-bank items, with typed status and relationship filters. */
    readonly homeworkAssignments = new HomeworkAssignmentsApi(this.client);
    readonly certificates: R<T.Certificate, T.CreateCertificateInput, T.UpdateCertificateInput, T.CertificateListQuery> = new RestResource(this.client, "/api/v1/certificates", { supported: ["list", "show", "create", "update"] });
    readonly certificateTemplates: R<T.CertificateTemplate, T.CreateCertificateTemplateInput, T.UpdateCertificateTemplateInput> = new RestResource(this.client, "/api/v1/certificates/templates", { supported: ["list", "show", "create", "update"] });
    /** @deprecated This resource is not mounted by the supported LMS revision; all methods reject before HTTP. */
    readonly events: R<T.Event, T.CreateEventInput, T.UpdateEventInput> = new RestResource(this.client, "/api/v1/events", { supported: [] });
    readonly interactiveContent: R<T.InteractiveContent, T.CreateInteractiveContentInput, T.UpdateInteractiveContentInput> = new RestResource(this.client, "/api/v1/interactive/content", { supported: [] });
    readonly grades: R<T.Grade, T.CreateGradeInput, T.UpdateGradeInput> = new RestResource(this.client, "/api/v1/config/grades", { supported: ["list", "show", "create", "update"] });
    readonly classroomTypes: R<T.ClassroomType, T.CreateClassroomTypeInput, T.UpdateClassroomTypeInput> = new RestResource(this.client, "/api/v1/config/classroom-types", { supported: ["list", "show", "create", "update"] });
    /** @deprecated This resource is not mounted by the supported LMS revision; all methods reject before HTTP. */
    readonly textTemplates: R<T.TextTemplate, T.CreateTextTemplateInput, T.UpdateTextTemplateInput> = new RestResource(this.client, "/api/v1/config/text-templates", { supported: [] });
    /** Lists authorized classrooms with relationship, role-assignment, status, course, and time filters.
     * Each row includes student_count (distinct current members) alongside nullable capacity.
     * Requires lms:classroom:read or scoped lms:classroom:read_own; authorization and validation
     * failures retain the backend HTTP error through Axios. Counts cover the whole classroom,
     * independently of page size; the service batches counts for the returned page.
     */
    listClassrooms(params?: O.ClassroomIndexClassroomGetQuery, options?: RequestOptions) { return this.operations.classroomIndexClassroomGet(params, options); }
    /** Searches authorized classrooms by name, course name, legacy code, or exact short ID.
     * @param input Search text and optional pagination/status/course/relationship filters.
     * @param options Axios headers, timeout and cancellation signal.
     * @returns Full Axios response with paginated classrooms and their derived short_id.
     * Requires lms:classroom:read or scoped lms:classroom:read_own. Matching is case-insensitive;
     * short-ID collisions return all authorized matches. HTTP failures reject with AxiosError.
     */
    searchClassrooms(input: ClassroomSearchInput, options?: RequestOptions) { return this.listClassrooms(input, options); }
    /** Reads one classroom with its course and teacher, consultant, and support profiles. */
    classroom(id: Identifier, options?: RequestOptions) { return this.operations.classroomShowClassroomGet(id, options); }
    /** Deletes one classroom. Requires `lms:classroom:delete`. */
    deleteClassroom(id: Identifier, options?: RequestOptions) { return this.operations.classroomDestroyClassroomDelete(id, options); }
    /** Lists classroom sessions, including course-session/type metadata and relationship filters. */
    listClassroomSessions(params?: O.ClassroomIndexSessionGetQuery, options?: RequestOptions) { return this.operations.classroomIndexSessionGet(params, options); }
    /** Lists homework-bank definitions; their todo/project items are exposed by `homeworkBankItems`. */
    listHomeworks(params?: T.HomeworkListQuery, options?: RequestOptions) { return this.operations.homeworkIndexHomeworkGet(params, options); }
    /** Lists delivered assignments with user, status, classroom, and time filters. */
    listAssignments(params?: T.HomeworkAssignmentListQuery, options?: RequestOptions) { return this.operations.homeworkIndexAssignmentGet(assignmentListQuery(params), options); }
    /** Creates a delivery assignment from a reusable homework/project bank item. */
    createAssignment(data: O.HomeworkStoreAssignmentPostInput, options?: RequestOptions<O.HomeworkStoreAssignmentPostInput>) { return this.operations.homeworkStoreAssignmentPost(data, options); }
    /** Reads one homework/project assignment record. */
    assignment(id: Identifier, options?: RequestOptions) { return this.operations.homeworkShowAssignmentGet(id, options); }
    /** Updates assignment delivery, ownership, answer, score, or status fields. */
    updateAssignment(id: Identifier, data: O.HomeworkUpdateAssignmentPatchInput, options?: RequestOptions<O.HomeworkUpdateAssignmentPatchInput>) { return this.operations.homeworkUpdateAssignmentPatch(id, data, options); }
    /** Deletes an assignment record without deleting its reusable bank item. */
    deleteAssignment(id: Identifier, options?: RequestOptions) { return this.operations.homeworkDestroyAssignmentDelete(id, options); }
    /** Returns the filterable todo/project questions belonging to one homework definition/bank. */
    homeworkBankItems(homeworkBankId: Identifier): R<T.HomeworkBankItem, O.HomeworkStoreBankHomeworkPostInput, O.HomeworkUpdateBankHomeworkPatchInput, O.HomeworkIndexBankHomeworkGetQuery> {
        return new RestResource(this.client, `/api/v1/homework-banks/${encodeURIComponent(homeworkBankId)}/homeworks`, { supported: ["list", "show", "create", "update", "delete"] });
    }
    /** Lists exam-bank items/questions for one bank. */
    listExamBankItems(examBankId: Identifier, params?: O.ExamIndexQuestionGetQuery, options?: RequestOptions) { return this.operations.examIndexQuestionGet({ ...params, exam_id: String(examBankId) }, options); }
    /** Lists exam users/attempts. */
    listExamUsers(params?: O.ExamIndexAttemptGetQuery, options?: RequestOptions) { return this.operations.examIndexAttemptGet(params, options); }
    /**
     * Read a learner's questions, saved answers and grading. Requires lms:exam:read or
     * lms:exam:read_own with candidate/assigned-reviewer scope. Authorized staff see answer
     * keys during active attempts; candidates receive keys only after the attempt ends.
     * Returns the complete Axios response; forbidden/missing attempts reject with AxiosError.
     */
    examDelivery(id: Identifier, options?: RequestOptions) {
        return this.operations.examShowAttemptDeliveryGet(id, options);
    }
    /** Reads one exam user/attempt. */
    examUser(id: Identifier, options?: RequestOptions) { return this.operations.examShowAttemptGet(id, options); }
    /** Updates scoring, deadline, extension, description, or status for an exam user/attempt. */
    updateExamUser(id: Identifier, data: O.ExamUpdateAttemptPatchInput, options?: RequestOptions<O.ExamUpdateAttemptPatchInput>) { return this.operations.examUpdateAttemptPatch(id, data, options); }
    /** Lists exams with course and relationship-aware time filtering. */
    listExams(params?: T.ExamListQuery, options?: RequestOptions) { return this.operations.examIndexExamGet(params, options); }
    /** Lists exam sessions with explicit student, teacher, consultant, and support filters. */
    listExamSessions(params?: T.ExamSessionListQuery, options?: RequestOptions) { return this.operations.examIndexSessionGet(params, options); }
    /** Lists exam attempts; each returned attempt ID is suitable for examPageUrl. */
    listExamAttempts(params?: O.ExamIndexAttemptGetQuery, options?: RequestOptions) { return this.operations.examIndexAttemptGet(params, options); }
    /** Returns the access-checked report summary for one LMS user UUID. */
    studentSummary(userId: Identifier, params?: O.ReportStudentSummaryGetQuery, options?: RequestOptions) {
        return this.operations.reportStudentSummaryGet({ ...params, student_user_id: String(userId) }, options);
    }
    /**
     * Returns exact user-detail card counts without downloading and filtering global collections.
     *
     * Totals come from the backend's user-scoped pagination metadata. The complete Axios
     * responses are retained for callers that also need status, headers, request IDs, or
     * the student report summary.
     */
    async studentStatistics(userId: Identifier, options?: RequestOptions): Promise<LmsStudentStatistics> {
        const user_id = String(userId);
        const countPage = { page_number: 1, page_size: 1, user_id } as const;
        const [summary, classrooms, homeworkAssignments, examAttempts] = await Promise.all([
            this.studentSummary(userId, undefined, options),
            this.operations.classroomIndexClassroomGet(countPage, options),
            this.operations.homeworkIndexAssignmentGet(countPage, options),
            this.operations.examIndexAttemptGet(countPage, options),
        ]);
        return {
            counts: {
                // The report is enrollment-specific. The generic classroom list
                // is relationship-aware and can also include classes where the
                // same UUID is teacher/support, which inflates learner cards.
                classroom_count: summary.data.data.classroom_count,
                homework_count: homeworkAssignments.data.data.meta.total_items,
                exam_count: examAttempts.data.data.meta.total_items,
            },
            responses: { summary, classrooms, homeworkAssignments, examAttempts },
        };
    }
    /** Returns the canonical authenticated web page URL for an exam attempt. */
    examPageUrl(attemptId: Identifier) { return examPageUrl(attemptId, this.client.config.domains.lms); }
    /** Returns the canonical public certificate verification page URL. */
    certificateViewUrl(code: Identifier) { return certificateViewUrl(code, this.client.config.domains.lms); }
    /** Returns the canonical generated certificate SVG URL. */
    certificateImageUrl(code: Identifier) { return certificateImageUrl(code, this.client.config.domains.lms); }
    /**
     * Verifies a public, legacy, or verification code and returns certificate identity and result data.
     * This public endpoint does not require authentication; unknown codes return an Axios 404 error.
     */
    verifyCertificate(code: Identifier, options?: RequestOptions) { return this.operations.certificateVerifyCertificateGet(code, options); }
    /**
     * Generates or reads the cached SVG certificate document for a public, legacy, or verification code.
     * The returned Axios response data is the raw SVG string; cache state is available in response headers.
     */
    certificateSvg(code: Identifier, options?: RequestOptions) { return this.operations.certificateRenderCertificateImageGet(code, options); }
    readonly homeworkLibrary = new HomeworkLibraryApi(this.client);
    readonly teaching = new TeachingApi(this.client);
    readonly registers = new ClassroomRegisters(this.client);
    /** Sparse work and attendance totals without a classroom directory or learner records. */
    activity(edges: readonly string[], query: Activity.LearningActivityQuery = {}, options?: RequestOptions) {
        const { mode, classroom_id } = query;
        return this.client.get<Activity.LearningResponse<Activity.LearningActivityReport>>("/api/v1/reports/activity", { edges: edges.join(","), mode, classroom_id }, options);
    }
    /** Both classroom and reporting grants apply. Filters run before pagination. */
    activityClassrooms(edges: readonly string[], query: Activity.LearningClassroomsQuery = {}, options?: RequestOptions) {
        const { mode, search, unmarked, page, size } = query;
        return this.client.get<Activity.LearningResponse<Activity.LearningClassrooms>>("/api/v1/reports/activity/classrooms", { edges: edges.join(","), mode, search, unmarked, page, size }, options);
    }
    /** Compare sessions in the selected period. Requires both report and classroom read access. */
    participation(edges: readonly string[], query: Activity.ParticipationQuery, options?: RequestOptions) {
        const { by, mode, within, within_id, attention, order, search, page, size } = query;
        if (edges.length < 2 || edges.length > 101 || edges.some((e, i) => !Number.isFinite(Date.parse(e)) || (i > 0 && Date.parse(e) <= Date.parse(edges[i - 1]!)))) {
            throw new RangeError("Expected two to 101 increasing calendar boundaries");
        }
        if (!!within !== !!within_id || within === by || (by === "student" || within === "student") && (attention === "unmarked" || order === "unmarked")) {
            throw new RangeError("Invalid participation group or filter");
        }
        return this.client.get<Activity.LearningResponse<Activity.ParticipationReport>>("/api/v1/reports/participation", {
            edges: edges.join(","), by, mode, within, within_id, attention, order, search, page, size
        }, options);
    }
    dashboardFor(mode: Activity.LearningScope, options?: RequestOptions) {
        return this.client.get<T.DashboardResponse>("/api/v1/dashboard", { mode }, options);
    }
    dashboard(options?: RequestOptions) { return this.client.get<T.DashboardResponse>("/api/v1/dashboard", undefined, options); }
    /** Lists active classroom-session types in scheduler display order. */
    classroomSessionTypes(options?: RequestOptions) { return this.client.get<T.ClassroomSessionTypesResponse>("/api/v1/classrooms/session-types", undefined, options); }
    /**
     * Complete weekly calendar or selected local day in exactly one authenticated request.
     * Requires lms:classroom:read; education-facing visibility restrictions still apply.
     * Use date + IANA timezone for today, or RFC3339 midnight from/to spanning 1–7 local days.
     * Type counts respect date/teacher/classroom scope independently of selected types.
     * Returns the full Axios response. Forwards cancellation, timeout, adapters and headers.
     * Rejects with AxiosError on 400/422 query errors, 401/403 auth errors, 502 enrichment or transport errors.
     */
    classroomCalendar(params: ClassroomCalendarRequest, options?: RequestOptions) {
        const { teacher_ids, session_types, session_type_ids, ...selection } = params;
        const query: ClassroomCalendarQuery = {
            ...selection,
            ...(teacher_ids?.length ? { teacher_ids: teacher_ids.join(",") } : {}),
            ...(session_types?.length ? { session_types: session_types.join(",") } : {}),
            ...(session_type_ids?.length ? { session_type_ids: session_type_ids.join(",") } : {}),
        };
        return this.operations.classroomCalendarGet(query, options);
    }
    /** Lists classroom sessions scheduled for one local date, with lock, type, room, and profile metadata. */
    todayClassroomSessions(params?: T.TodayClassroomSessionListQuery, options?: RequestOptions) { return this.client.get<T.ClassroomSessionPageResponse>("/api/v1/classrooms/sessions/today", params, options); }
    /**
     * Builds recording archive, playback and DRM manifest links from any session row.
     * No request is made. The Session/DRM destinations still require their own permissions;
     * recordings may be empty and unpublished compositions return 404. Works before room provisioning.
     * Use drm.classroomSessionComposition(row) to fetch the preview manifest with SDK authentication.
     */
    classroomSessionMediaLinks(reference: T.ClassroomSessionMediaReference): T.ClassroomSessionMediaLinks {
        const room = reference.session_room_id;
        const composition = reference.media?.drm_mixed_media_id ?? reference.course_session?.drm_mixed_media_id;
        const sessionDomain = this.client.config.domains.session;
        return {
            room: classroomSessionViewUrl(reference, sessionDomain),
            recording: classroomSessionRecordingUrl(reference, sessionDomain),
            recordingsApi: room ? sessionUiUrl(`/api/v1/rooms/${encodeURIComponent(room)}/recordings`, sessionDomain) : null,
            playback: room ? sessionUiUrl(`/view/playback/${encodeURIComponent(room)}`, sessionDomain) : null,
            compositionManifest: composition ? sessionUiUrl(`/api/v1/mixed-media/${encodeURIComponent(composition)}/manifest`, this.client.config.domains.drm) : null,
        };
    }
    /** Returns Session UI and recording URLs, using the configured Session domain when available. */
    classroomSessionLinks(reference: T.ClassroomSessionRoomReference, sessionBaseUrl = this.client.config.domains.session): T.ClassroomSessionLinks {
        return {
            room: classroomSessionViewUrl(reference, sessionBaseUrl),
            recording: classroomSessionRecordingUrl(reference, sessionBaseUrl),
        };
    }
    courseSessions(id: Identifier, params?: O.CourseIndexSessionGetQuery, options?: RequestOptions) { return this.client.get<T.CourseSessionsResponse>(`/api/v1/courses/${encodeURIComponent(id)}/sessions`, params, options); }
    /** Atomic PATCH for a host with data.atomic_reorder. Requires lms:course:update or update_own on this course. */
    reorderCourseSessions(courseId: Identifier, data: T.ReorderCourseSessionsInput, options?: RequestOptions<T.ReorderCourseSessionsInput>) {
        const ids = new Set(data.expected_ids);
        if (!ids.size || ids.size !== data.expected_ids.length || ids.size !== data.ordered_ids.length
            || new Set(data.ordered_ids).size !== ids.size || data.ordered_ids.some(id => !ids.has(id))) {
            throw new RangeError("ordered_ids must be a permutation of the entire expected order");
        }
        return this.client.patch<T.ReorderCourseSessionsResponse, T.ReorderCourseSessionsInput>(`/api/v1/courses/${encodeURIComponent(courseId)}/sessions/reorder`, data, options);
    }
    /** Returns one course session, including its configured external or DRM video source. */
    courseSession(courseId: Identifier, sessionId: Identifier, options?: RequestOptions) { return this.client.get<T.LmsResponse<T.CourseSession>>(`/api/v1/courses/${encodeURIComponent(courseId)}/sessions/${encodeURIComponent(sessionId)}`, undefined, options); }
    /** Creates a course session with an optional external or DRM video source. */
    createCourseSession(courseId: Identifier, data: T.CreateCourseSessionInput, options?: RequestOptions<T.CreateCourseSessionInput>) { return this.client.post<T.LmsResponse<T.CourseSession>, T.CreateCourseSessionInput>(`/api/v1/courses/${encodeURIComponent(courseId)}/sessions`, data, options); }
    /** Updates a course session and supports clearing or replacing its video source. */
    updateCourseSession(courseId: Identifier, sessionId: Identifier, data: T.UpdateCourseSessionInput, options?: RequestOptions<T.UpdateCourseSessionInput>) { return this.client.patch<T.LmsResponse<T.CourseSession>, T.UpdateCourseSessionInput>(`/api/v1/courses/${encodeURIComponent(courseId)}/sessions/${encodeURIComponent(sessionId)}`, data, options); }
    addClassroomUser(id: Identifier, data: T.ClassroomUserInput, options?: RequestOptions<T.ClassroomUserInput>) { return this.client.post<T.ClassroomUserResponse, T.ClassroomUserInput>(`/api/v1/classrooms/${encodeURIComponent(id)}/users`, data, options); }
    /** Read the selected aggregate report. Requires lms:report:read; invalid dates and access errors reject with AxiosError. */
    report<K extends keyof LmsReportResponses>(kind: K, params?: O.ReportTeachersGetQuery, options?: RequestOptions) {
        return this.client.get<LmsReportResponses[K]>(`/api/v1/reports/${kind}`, params, options);
    }
    /** Lists active learner academy categories for the authenticated IDP session. */
    academyCategories(options?: RequestOptions) { return this.client.get<T.AcademyCategoriesResponse>("/api/v1/academy/categories", undefined, options); }
    /** Returns classroom records for Office/Profile integration using canonical UUID identifiers. */
    batchClassrooms(data: O.IntegrationBatchClassroomsPostInput, options?: RequestOptions<O.IntegrationBatchClassroomsPostInput>) {
        return this.operations.integrationBatchClassroomsPost(data, options);
    }
    /** Resolves legacy numeric classroom references to the LMS UUID identifiers used by current services. */
    resolveLegacyClassroomIds(data: O.IntegrationResolveLegacyIdsPostInput, options?: RequestOptions<O.IntegrationResolveLegacyIdsPostInput>) {
        return this.operations.integrationResolveLegacyIdsPost(data, options);
    }
    /** Lists active academy courses and the current learner's enrollment progress. */
    academyCourses(params?: T.AcademyCatalogQuery, options?: RequestOptions) { return this.client.get<T.AcademyCoursesResponse>("/api/v1/academy/courses", params, options); }
    /** Returns ordered sessions and lock/completion state for one academy course. */
    academyCourse(courseId: Identifier, options?: RequestOptions) { return this.client.get<T.AcademyCourseResponse>(`/api/v1/academy/courses/${encodeURIComponent(courseId)}`, undefined, options); }
    /** Enrolls the authenticated learner; paid courses return `pending_payment`. */
    academyEnroll(courseId: Identifier, options?: RequestOptions) { return this.client.post<T.AcademyEnrollmentStartResponse, Record<string, never>>(`/api/v1/academy/courses/${encodeURIComponent(courseId)}/enroll`, {}, options); }
    /** Lists enrollments owned by the authenticated learner. */
    academyEnrollments(options?: RequestOptions) { return this.client.get<T.AcademyEnrollmentsResponse>("/api/v1/academy/enrollments", undefined, options); }
    /** Completes an unlocked non-exam session idempotently. */
    completeAcademySession(enrollmentId: Identifier, sessionId: Identifier, data: T.AcademyCompleteSessionInput, options?: RequestOptions<T.AcademyCompleteSessionInput>) { return this.client.post<T.AcademySessionCompletionResponse, T.AcademyCompleteSessionInput>(`/api/v1/academy/enrollments/${encodeURIComponent(enrollmentId)}/sessions/${encodeURIComponent(sessionId)}/complete`, data, options); }
    /** Starts an unlocked exam attempt without exposing correct answers. */
    startAcademyExam(enrollmentId: Identifier, examId: Identifier, options?: RequestOptions) { return this.client.post<T.AcademyExamAttemptResponse, Record<string, never>>(`/api/v1/academy/enrollments/${encodeURIComponent(enrollmentId)}/exams/${encodeURIComponent(examId)}/attempts`, {}, options); }
    /** Submits answers once and returns the server-calculated score and pass state. */
    submitAcademyExam(attemptId: Identifier, data: T.AcademySubmitExamInput, options?: RequestOptions<T.AcademySubmitExamInput>) { return this.client.post<T.AcademyExamResultResponse, T.AcademySubmitExamInput>(`/api/v1/academy/attempts/${encodeURIComponent(attemptId)}/submit`, data, options); }
}
export * from "./types.js";
export * from "@faiber/sdk-core";
export * from "./operations.js";
export * from "./operations.types.js";

export * from "./interactive.js";

export * from "./media.js";

export * from "./contracts.types.js";

export * from "./notification-settings.js";

export * from "./branding.types.js";
// Preserve public DTO names when the reviewed operation generator emits aliases.
export type { LmsBranding as BrandingShowGetResponseData, LmsBranding as BrandingUpdatePutResponseData, LmsPublicBranding as BrandingPublicShowGetResponseData } from "./branding.types.js";

export * from "./wire.types.js";

export * from "./calendar.types.js";

export * from "./display.types.js";

export * from "./activity.js";
export * from "./register.js";

export * from "./teaching.js";
export * from "./library.js";
