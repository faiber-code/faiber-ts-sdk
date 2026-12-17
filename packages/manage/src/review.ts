/** Project-specific admission is outside the signed Agentic payload. Older Manage
 * servers omit it. Always use another signed review or execution for authority. */
export const MANAGE_ACTION_WORKSPACES = [
  "studio", "conversations", "gateways", "finance", "providers", "campaign", "roles",
  "people", "orders", "catalog", "blocks", "inventory", "website", "editor", "seo", "requests", "club",
  "taskBoard", "worlds", "bookings", "grading", "agenda", "academy", "rooms", "library", "knowledge", "teams", "pipeline", "services",
] as const;
export type ManageActionWorkspace = typeof MANAGE_ACTION_WORKSPACES[number];
export type ManageActionAdmission =
  | {mode: "workspace"; target: ManageActionWorkspace}
  | {mode: "ready" | "permission" | "unavailable"};
declare module "./durable.types.js" {
  interface ManageAgentActionReply {
    /** Present on detail reads only, refreshed with the current project principal.
     * Workspace targets are identifiers and never model-provided URLs. */
    admission?: ManageActionAdmission;
  }
}
export function readManageActionAdmission(value: unknown): ManageActionAdmission | undefined {
  if (value === undefined) return undefined;
  if (value && typeof value === "object" && !Array.isArray(value) && "mode" in value) {
    if (value.mode === "permission" || value.mode === "ready" || value.mode === "unavailable") {
      return {mode: value.mode};
    }
    if (value.mode === "workspace" && "target" in value) {
      const target = MANAGE_ACTION_WORKSPACES.find(key => key === value.target);
      if (target) return {mode: "workspace", target};
    }
  }
  return {mode: "unavailable"};
}
