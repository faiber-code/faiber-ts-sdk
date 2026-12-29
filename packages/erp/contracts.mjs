// Reviewed against the mounted ERP API, permission middleware and PostgreSQL projections.
export const erpContract = {
  "erp:GET /api/v1/erp/session": {
    "methodName": "session",
    "typeBase": "Session",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpSession>",
    "purpose": "Read the organization, current grants, installed modules and settings revision.",
    "auth": "Any ERP service permission"
  },
  "erp:PUT /api/v1/erp/settings": {
    "methodName": "configure",
    "typeBase": "Configure",
    "response": "import(\"./types.js\").ErpEnvelope<null>",
    "purpose": "Set currency before the first project or order, require separate approval and install optional modules.",
    "auth": "erp:configure or admin:erp:configure in this organization",
    "input": "import(\"./types.js\").ErpSettings"
  },
  "erp:GET /api/v1/erp/catalog": {
    "methodName": "catalog",
    "typeBase": "Catalog",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpCatalogEntry[]>",
    "purpose": "Find catalog entries by code, barcode or name. Excludes product recipes and financial configuration.",
    "auth": "erp:list or admin:erp:list in this organization",
    "query": "import(\"./types.js\").ErpCatalogFilter"
  },
  "erp:GET /api/v1/erp/catalog/{kind}/{code}": {
    "methodName": "master",
    "typeBase": "Master",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpMaster>",
    "purpose": "Read one catalog record including its revision and any component requirements.",
    "auth": "erp:read or admin:erp:read in this organization",
    "pathTypes": {
      "kind": "import(\"./types.js\").ErpCatalogKind",
      "code": "string"
    }
  },
  "erp:PUT /api/v1/erp/catalog/{kind}/{code}": {
    "methodName": "saveMaster",
    "typeBase": "SaveMaster",
    "response": "import(\"./types.js\").ErpEnvelope<null>",
    "purpose": "Create with revision zero or replace one catalog record using its latest revision. Unit and tracking are immutable.",
    "auth": "erp:master or admin:erp:master in this organization",
    "pathTypes": {
      "kind": "import(\"./types.js\").ErpCatalogKind",
      "code": "string"
    },
    "input": "import(\"./types.js\").ErpMasterWrite"
  },
  "erp:POST /api/v1/erp/catalog/{kind}/{code}/toggle": {
    "methodName": "toggleMaster",
    "typeBase": "ToggleMaster",
    "response": "import(\"./types.js\").ErpEnvelope<null>",
    "purpose": "Activate or deactivate one record. Refuses deactivation when inventory or open orders depend on it.",
    "auth": "erp:master or admin:erp:master in this organization",
    "pathTypes": {
      "kind": "import(\"./types.js\").ErpCatalogKind",
      "code": "string"
    },
    "input": "import(\"./types.js\").ErpRevision"
  },
  "erp:GET /api/v1/erp/orders": {
    "methodName": "orders",
    "typeBase": "Orders",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpOrderHeader[]>",
    "purpose": "Search order headers without line details or scheduling information.",
    "auth": "erp:list or admin:erp:list in this organization",
    "query": "import(\"./types.js\").ErpOrderFilter"
  },
  "erp:GET /api/v1/erp/orders/{id}": {
    "methodName": "order",
    "typeBase": "Order",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpOrder>",
    "purpose": "Read a complete order with holds, inspections and fulfilled quantities.",
    "auth": "erp:read or admin:erp:read in this organization",
    "pathTypes": {
      "id": "string"
    }
  },
  "erp:POST /api/v1/erp/orders": {
    "methodName": "createOrder",
    "typeBase": "CreateOrder",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpOrderResult>",
    "purpose": "Create an unapproved order with a unique reference. Drafts do not reserve stock.",
    "auth": "erp:create or admin:erp:create in this organization",
    "input": "import(\"./types.js\").ErpDraft"
  },
  "erp:PUT /api/v1/erp/orders/{id}": {
    "methodName": "updateOrder",
    "typeBase": "UpdateOrder",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpOrderResult>",
    "purpose": "Replace an unapproved draft. Its reference and kind must match.",
    "auth": "erp:update or admin:erp:update in this organization",
    "pathTypes": {
      "id": "string"
    },
    "input": "import(\"./types.js\").ErpOrderEdit"
  },
  "erp:POST /api/v1/erp/orders/{id}/approve": {
    "methodName": "approve",
    "typeBase": "Approve",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpOrderResult>",
    "purpose": "Approve a draft subject to the budget, capacity and inventory checks for its kind.",
    "auth": "erp:approve or admin:erp:approve in this organization",
    "pathTypes": {
      "id": "string"
    },
    "input": "import(\"./types.js\").ErpRevision"
  },
  "erp:POST /api/v1/erp/orders/{id}/inspect": {
    "methodName": "inspect",
    "typeBase": "Inspect",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpOrderResult>",
    "purpose": "Record inspection results before fulfillment. A rejected inspection can be repeated.",
    "auth": "erp:inspect or admin:erp:inspect in this organization",
    "pathTypes": {
      "id": "string"
    },
    "input": "import(\"./types.js\").ErpCheck"
  },
  "erp:POST /api/v1/erp/orders/{id}/fulfill": {
    "methodName": "fulfill",
    "typeBase": "Fulfill",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpOrderResult>",
    "purpose": "Post remaining quantities or specify a partial purchase or sale by line. Updates stock and records invoices atomically.",
    "auth": "erp:fulfill or admin:erp:fulfill in this organization",
    "pathTypes": {
      "id": "string"
    },
    "input": "import(\"./types.js\").ErpFulfillment"
  },
  "erp:POST /api/v1/erp/orders/{id}/returns": {
    "methodName": "returnGoods",
    "typeBase": "ReturnGoods",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpOrderResult>",
    "purpose": "Return a shipment in part or in full. Stock, return history and a linked credit are committed together.",
    "auth": "erp:return or admin:erp:return in this organization",
    "pathTypes": {
      "id": "string"
    },
    "input": "import(\"./types.js\").ErpReturnInput"
  },
  "erp:POST /api/v1/erp/orders/{id}/cancel": {
    "methodName": "cancel",
    "typeBase": "Cancel",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpOrderResult>",
    "purpose": "Release holds and cancel a document before its first fulfillment. Supply a reason.",
    "auth": "erp:cancel or admin:erp:cancel in this organization",
    "pathTypes": {
      "id": "string"
    },
    "input": "import(\"./types.js\").ErpCancellation"
  },
  "erp:GET /api/v1/erp/planning": {
    "methodName": "planning",
    "typeBase": "Planning",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpRequirements>",
    "purpose": "Calculate net requirements by SKU for a warehouse through an optional inclusive ISO date.",
    "auth": "erp:plan or admin:erp:plan in this organization",
    "query": "import(\"./types.js\").ErpPlanningFilter",
    "requiredQuery": true
  },
  "erp:GET /api/v1/erp/stock": {
    "methodName": "stock",
    "typeBase": "Stock",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpBin[]>",
    "purpose": "List quantity, reservations and usable balance by warehouse, SKU and lot.",
    "auth": "erp:report or admin:erp:report in this organization",
    "query": "import(\"./types.js\").ErpLocationFilter"
  },
  "erp:GET /api/v1/erp/movements": {
    "methodName": "movements",
    "typeBase": "Movements",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpMove[]>",
    "purpose": "Trace stock movements and reservations in descending sequence.",
    "auth": "erp:report or admin:erp:report in this organization",
    "query": "import(\"./types.js\").ErpLocationFilter"
  },
  "erp:GET /api/v1/erp/summary": {
    "methodName": "summary",
    "typeBase": "Summary",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpSummary>",
    "purpose": "Read counts of outstanding operations, late orders and exceptions.",
    "auth": "erp:report or admin:erp:report in this organization"
  },
  "erp:GET /api/v1/erp/audit": {
    "methodName": "audit",
    "typeBase": "Audit",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpAuditEntry[]>",
    "purpose": "Inspect revision snapshots, optionally narrowed to an exact record key.",
    "auth": "erp:audit or admin:erp:audit in this organization",
    "query": "import(\"./types.js\").ErpAuditFilter"
  },
  "erp:GET /api/v1/erp/outbox": {
    "methodName": "outbox",
    "typeBase": "Outbox",
    "response": "import(\"./types.js\").ErpEnvelope<import(\"./types.js\").ErpOutboxEntry[]>",
    "purpose": "Read unacknowledged accounting invoices in creation order. Set status to all to include acknowledged invoices.",
    "auth": "erp:export or admin:erp:export in this organization",
    "query": "import(\"./types.js\").ErpInvoiceFilter"
  },
  "erp:POST /api/v1/erp/outbox/{id}/ack": {
    "methodName": "acknowledge",
    "typeBase": "Acknowledge",
    "response": "import(\"./types.js\").ErpEnvelope<null>",
    "purpose": "Save the downstream accounting receipt. Repeating the same receipt is safe.",
    "auth": "erp:acknowledge or admin:erp:acknowledge in this organization",
    "pathTypes": {
      "id": "string"
    },
    "input": "import(\"./types.js\").ErpReceipt"
  },
  "erp:GET /health": {
    "methodName": "health",
    "typeBase": "Health",
    "response": "import(\"./types.js\").ErpHealth",
    "purpose": "Check ERP process liveness.",
    "auth": "Public metadata or health endpoint"
  },
  "erp:GET /ready": {
    "methodName": "ready",
    "typeBase": "Ready",
    "response": "\"\"",
    "purpose": "Probe the database. The response is empty on success and the service returns HTTP 503 when unavailable.",
    "auth": "Public metadata or health endpoint",
    "textResponse": true
  },
  "erp:GET /api/v1/integration/flow": {
    "methodName": "flow",
    "typeBase": "Flow",
    "response": "import(\"./types.js\").ErpFlowMetadata",
    "purpose": "Discover the ERP Flow queue and its event fields.",
    "auth": "Public metadata or health endpoint"
  },
  "erp:GET /api/openapi.json": {
    "methodName": "openApi",
    "typeBase": "OpenApi",
    "response": "import(\"./types.js\").ErpOpenApi",
    "purpose": "Read the service route manifest and required permissions.",
    "auth": "Public metadata or health endpoint"
  }
};
export const erpContracts = erpContract;
