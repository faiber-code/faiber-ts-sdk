/** Reports use consecutive half-open intervals on the caller's calendar. */
export type LearningScope = "auto" | "all" | "own";
export type LearningMeasure = "sessions" | "completed" | "eligible" | "unmarked" | "present" | "absent" | "enrollments" | "assigned" | "resolved" | "exams";
export interface LearningActivityQuery {
    mode?: LearningScope;
    /** A named classroom additionally requires the corresponding read grant. */
    classroom_id?: string;
}
export interface LearningClassroomsQuery {
    mode?: LearningScope;
    search?: string;
    unmarked?: boolean;
    page?: number;
    size?: number;
}
interface LearningSnapshot {
    scope: "own" | "all";
    as_of: string;
}
export interface LearningActivityReport extends LearningSnapshot {
    intervals: number;
    classroom: { id: string; name: string; supervised: boolean } | null;
    current: { classrooms: number; learners: number; ungraded: number };
    buckets: { bucket: number; metric: LearningMeasure; total: number }[];
}
export interface LearningClassroom {
    id: string;
    name: string;
    /** Substitutes do not receive enrollment data. */
    learners: number | null;
    sessions: number;
    completed: number;
    present: number;
    absent: number;
    unmarked: number;
    oldest_unmarked: string | null;
}
export interface LearningClassrooms extends LearningSnapshot {
    total: number;
    items: LearningClassroom[];
}
export interface LearningResponse<T> {
    status: string;
    message: string;
    data: T;
}
/** The grouped participation view uses the same calendar boundaries as activity. */
export type ParticipationGroup = "classroom" | "course" | "teacher" | "student" | "support";
export type ParticipationQuery = {
    by: ParticipationGroup;
    mode?: LearningScope;
    attention?: "all" | "absent" | "unmarked";
    order?: "sessions" | "recent" | "unmarked" | "attendance" | "absent";
    /** Name search is available for classrooms and courses. */
    search?: string;
    page?: number;
    size?: number;
} & ({ within: ParticipationGroup; within_id: string } | { within?: never; within_id?: never });
export interface ParticipationCounts {
    /** For individual learner views, sessions are recorded attendance entries only. */
    sessions: number;
    completed: number;
    eligible: number;
    unmarked: number;
    /** Includes late arrivals. Excused marks are excluded from the attendance denominator. */
    present: number;
    absent: number;
    excused: number;
}
export interface ParticipationLabel {
    id: string;
    name: string | null;
    first_name?: string | Record<string, string> | null;
    last_name?: string | Record<string, string> | null;
}
export interface ParticipationRow extends ParticipationLabel, ParticipationCounts {
    classrooms: number;
    supervised: boolean;
    first_at: string;
    last_at: string;
    unmarked_at: string | null;
    unmarked_session_id: string | null;
}
export interface ParticipationReport extends LearningSnapshot {
    from: string;
    until: string;
    by: ParticipationGroup;
    within: (ParticipationLabel & { by: ParticipationGroup }) | null;
    /** Across all matching groups, before pagination. */
    totals: ParticipationCounts;
    total: number;
    items: ParticipationRow[];
}
