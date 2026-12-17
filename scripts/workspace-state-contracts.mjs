// Wire projections shared with the typed workspace clients.
export default {
  "state:GET /api/v1/bot-populations": {
    "response": "Awaited<ReturnType<import(\"./bots.js\").StateBotApi[\"list\"]>>[\"data\"]",
    "purpose": "Use StateBotApi.list through the authenticated state service and retain the complete response.",
    "auth": "state:read"
  },
  "state:GET /api/v1/bot-populations/{key}": {
    "response": "Awaited<ReturnType<import(\"./bots.js\").StateBotApi[\"settings\"]>>[\"data\"]",
    "purpose": "Use StateBotApi.settings through the authenticated state service and retain the complete response.",
    "auth": "state:read"
  },
  "state:POST /api/v1/bot-populations/{key}": {
    "response": "Awaited<ReturnType<import(\"./bots.js\").StateBotApi[\"register\"]>>[\"data\"]",
    "purpose": "Use StateBotApi.register through the authenticated state service and retain the complete response.",
    "auth": "state:write"
  },
  "state:PUT /api/v1/bot-populations/{key}": {
    "response": "Awaited<ReturnType<import(\"./bots.js\").StateBotApi[\"update\"]>>[\"data\"]",
    "purpose": "Use StateBotApi.update through the authenticated state service and retain the complete response.",
    "auth": "state:write"
  },
  "state:GET /api/v1/bot-populations/{key}/roster": {
    "response": "Awaited<ReturnType<import(\"./bots.js\").StateBotApi[\"roster\"]>>[\"data\"]",
    "purpose": "Use StateBotApi.roster through the authenticated state service and retain the complete response.",
    "auth": "state:read"
  },
  "state:GET /api/v1/game-operations/sessions/{session_id}": {
    "response": "Awaited<ReturnType<import(\"./world-control.js\").WorldControl[\"session\"]>>[\"data\"]",
    "purpose": "Use WorldControl.session through the authenticated state service and retain the complete response.",
    "auth": "game_session:read"
  },
  "state:GET /api/v1/game-operations/statistics": {
    "response": "Awaited<ReturnType<import(\"./world-control.js\").WorldControl[\"statistics\"]>>[\"data\"]",
    "purpose": "Use WorldControl.statistics through the authenticated state service and retain the complete response.",
    "auth": "game_session:report"
  },
  "state:GET /api/v1/room-operations/{room_id}": {
    "response": "Awaited<ReturnType<import(\"./world-control.js\").WorldControl[\"room\"]>>[\"data\"]",
    "purpose": "Use WorldControl.room through the authenticated state service and retain the complete response.",
    "auth": "state:read"
  },
  "state:POST /api/v1/rooms/{room_id}/leave": {
    "response": "Awaited<ReturnType<import(\"./world-control.js\").WorldControl[\"leaveRoom\"]>>[\"data\"]",
    "purpose": "Use WorldControl.leaveRoom through the authenticated state service and retain the complete response.",
    "auth": "state:execute"
  },
  "state:GET /api/v1/world-operations": {
    "response": "Awaited<ReturnType<import(\"./world-control.js\").WorldControl[\"list\"]>>[\"data\"]",
    "purpose": "Use WorldControl.list through the authenticated state service and retain the complete response.",
    "auth": "state:read"
  },
  "state:GET /api/v1/world-operations/{world_id}": {
    "response": "Awaited<ReturnType<import(\"./world-control.js\").WorldControl[\"world\"]>>[\"data\"]",
    "purpose": "Use WorldControl.world through the authenticated state service and retain the complete response.",
    "auth": "state:read"
  },
  "state:GET /internal/asset-blobs/{sha256}": {
    "auth": "Trusted internal service token",
    "response": "ArrayBuffer",
    "binaryDownload": true,
    "purpose": "Download a server-only content-addressed asset by its SHA-256 digest."
  }
};
