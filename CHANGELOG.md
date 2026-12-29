# Changelog

## 3.3.0

- Added per-action ownership scopes, book-specific capabilities and ownership indicators for ERP, Accounting and Camera.

## 3.2.0

- Added ERP, Accounting and Camera clients and the ERP invoice handoff.

## 3.1.0 — 2026-12-28

- CRM workflow node reads now expose `lead_count`. Both lead list methods expose `total_count` and `total_pages` for all visible matches in `response.data.data`.
- Counts and ownership enforcement require the matching CRM server. Workflow membership alone does not grant access to other owners’ leads.
- Session adds typed shared teaching board sheets, game moves and raw media support.

## 3.0.0 — 2026-12-17

- Game session lists now expose summaries. Use the authorized session detail request for members. Event history excludes private move payloads.
- Check for optional local model capabilities before reading Ollama settings. Handle the expanded messaging provider union and solo video classroom mode.
- Add typed workspace APIs for reviewed assistant actions, media, content, commerce, schedules, CRM, account and club management, and activity reports.
- Keep list, detail, report and mutation permissions separate. The new workflows require matching service versions and IDP grants. Package installation does not activate server features.

## 2.9.0 — 2026-12-13

- Add Chat forwarding and sender-only deletion with typed requests.
- Expose Studio image, video and audio workflows and the local engine client.
- Add task comment editing and deletion, marketplace and virtual property checkout, and State bot management.
- Support local PKCE, browser handoff for provider linking and OTP correlation tags.

## 2.5.0 — 2026-11-04

- Expose birth dates, creation timestamps and referrer user IDs in profile listings and search results.
- Type the live core data returned for every profile search hit.

## 2.4.0 — 2026-11-03

- Type embedded CRM lead profiles, owners, creators, courses, classrooms and terms across list, light-list and detail reads.
- Type embedded task profiles, creators and assignees without changing bare mutation or board responses.
- Document permission-scoped LMS enrichment, null behavior and explicit dashboard read-all visibility.
- Synchronize CRM source contracts with deployed main revision `05df606`.

## 1.2.0 — 2026-10-24

- Add `lms.classroomCalendar` and `lms.operations.classroomCalendarGet` for complete daily and weekly calendars in one authenticated request.
- Export explicit calendar request/response, session, profile, count, category, range and summary types.
- Include teacher/support summaries, classroom/course identity, actual session student counts, enrollment/capacity, timing and action metadata without frontend enrichment.
- Support multiple teachers, classroom and session-type filters, timezone-aware half-open local day/week ranges, and type badges independent of selected type filters.
- Document daily and weekly integration, null/zero semantics, undated supplementary exclusion, authorization, cancellation and errors. Existing paginated endpoints remain compatible.
- Requires the matching LMS calendar endpoint deployment; SDK publication alone does not deploy the backend.

## 1.1.0 — 2026-10-24

- Add deterministic six-character classroom and profile short IDs derived from existing UUIDs. Aliases may collide; canonical UUIDs remain the identifiers for mutations.
- Add `shortIdFromUuid`, `lms.searchClassrooms`, and `profile.searchProfiles`; include aliases in directory and advanced-search types.
- Search classroom/course names and profile email, names, phone, national code, or short ID through authenticated, paginated endpoints.
- Correct the minimal people-search response envelope and retain the existing profile-summary and classroom-count capabilities.
- Include the pending SDK changes on top of the published 1.0.0 release.

## 1.0.0 — unreleased integration candidate

This source version is pending full service, permission, workflow and consumer
acceptance. This integration candidate has not been published by this task.

- Align public request and response models with the selected backend handlers, including
  required/nullable fields, tagged unions, pagination, mutation receipts, and media responses.
- Preserve reviewed wire metadata when adding operation documentation. Recognize qualified
  Rust query extractors and serialize Rust unit responses as JSON null in generated types.
- Let REST resources declare service-specific delete responses. Infer audio Blob content
  types and use the fetch adapter for reviewed browser event streams while retaining
  per-request adapter overrides.
- Correct consumer guidance for Profile null updates and server-side confidential login.
  Source review, native runtime evidence, and deployed compatibility remain distinct.
- Match Version's required nullable response keys and distinct history shape, preserve
  required success-envelope fields and restrict slug/UUID inputs to strings.
- Select the tested Session source repair disabling compile-time development identity
  fallback, and document the actual peer status, configuration and permission boundaries.
- Preserve tracked shared Rust dependencies in immutable discovery/source snapshots.
  The incoming four-domain Summary source handoff is independently verified and remains
  pending composition, mounted HTTP acceptance and canonical integration.
- Follow the actual mounted router graphs for all19 SDK HTTP service inventories.
  Add explicit dynamic-method Session peer and CRM fallback operations and named State
  process health. Preserve wildcard separators while rejecting traversal/ambiguous escapes.
  Session uses the current notification-state source and root `/integration/flow`.
- Preserve source-reviewed Asset, IDP, Modules, Payment, Profile and LMS mounts.
  OIDC discovery and `/oauth2/*` use the service root; secure single-use token
  generation requires its target user UUID. Preserve nested shop/inventory/public
  routes, the daily-income route, and macro-defined role-list queries/permissions.
- Align Reservation with tested provider capacity/history repairs, expose capacity reports,
  preserve legacy claims while excluding them from public availability, and type
  unit-valued mutation/cancellation receipts as data:null. Cancellation is idempotent.
- Give process health, raw OpenAPI, OIDC discovery/JWKS/user-info/introspection and
  forward-auth their actual named wire shapes. CORS OPTIONS returns an empty body;
  forward-auth carries its principal in response headers.
- The coordinated IDP source candidate requires a server-only identity-project
  service credential for internal one-time-token calls. Host alone no longer
  authorizes issuance/exchange; missing configuration fails closed.
- Role summaries move from LMS to Profile (`sdk.profile.summaries`), using canonical
  role UUIDs and explicit Profile read/configuration permissions. The eight LMS
  summary operation methods and their fixed-role convenience methods are removed.
  Parent status grants no summary access. Existing LMS evaluations remain available.
- Preserve the 0.24.1 personal Chat, notification/contact, delivery and feedback APIs.
- Classroom responses include distinct current `student_count` independently of
  nullable enrollment capacity, with the corrected classroom list envelope.
- Manage conversations bind the current project and user; paged history retains
  cursor headers. Server-bound preferences cannot grant service permissions.
- Require Axios 1.20.0 or later within major1; preserve typed request options for
  actual encoded wire bodies. Update the development brace-expansion dependency.

Deploy the coordinated service contracts before using changed APIs. Summary live
provider/billing/browser acceptance, canonical integration and the remaining
semantic SDK/Manage gates remain release blockers. No agent-memory migration or
Knowledge instruction publication is included in this version declaration.
