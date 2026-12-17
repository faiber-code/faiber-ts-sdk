// Wire projections shared with the typed workspace clients.
export default {
  "social:GET /api/v1/admin/social/review/content/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./reviews.js\").SocialReviews[\"detail\"]>>[\"data\"]",
    "purpose": "Use SocialReviews.detail through the authenticated social service and retain the complete response.",
    "auth": "social:content:read"
  },
  "social:GET /api/v1/admin/social/review/content/post/{id}/media/{asset_id}": {
    "response": "Awaited<ReturnType<import(\"./reviews.js\").SocialReviews[\"media\"]>>[\"data\"]",
    "purpose": "Use SocialReviews.media through the authenticated social service and retain the complete response.",
    "auth": "social:content:read",
    "binaryDownload": true
  },
  "social:POST /api/v1/admin/social/review/content/search": {
    "response": "Awaited<ReturnType<import(\"./reviews.js\").SocialReviews[\"search\"]>>[\"data\"]",
    "purpose": "Use SocialReviews.search through the authenticated social service and retain the complete response.",
    "auth": "social:content:read",
    "input": "import(\"./reviews.js\").ReviewSearch"
  },
  "social:POST /api/v1/admin/social/review/decisions/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./reviews.js\").SocialReviews[\"decide\"]>>[\"data\"]",
    "purpose": "Use SocialReviews.decide through the authenticated social service and retain the complete response.",
    "auth": "social:moderate",
    "input": "import(\"./reviews.js\").ReviewDecision"
  },
  "social:GET /api/v1/admin/social/review/pending/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./reviews.js\").SocialReviews[\"detail\"]>>[\"data\"]",
    "purpose": "Use SocialReviews.detail through the authenticated social service and retain the complete response.",
    "auth": "social:moderation:review or social:moderate"
  },
  "social:GET /api/v1/admin/social/review/pending/post/{id}/media/{asset_id}": {
    "response": "Awaited<ReturnType<import(\"./reviews.js\").SocialReviews[\"media\"]>>[\"data\"]",
    "purpose": "Use SocialReviews.media through the authenticated social service and retain the complete response.",
    "auth": "social:moderation:review or social:moderate",
    "binaryDownload": true
  },
  "social:POST /api/v1/admin/social/review/pending/search": {
    "response": "Awaited<ReturnType<import(\"./reviews.js\").SocialReviews[\"search\"]>>[\"data\"]",
    "purpose": "Use SocialReviews.search through the authenticated social service and retain the complete response.",
    "auth": "social:moderation:review or social:moderate",
    "input": "import(\"./reviews.js\").ReviewSearch"
  },
  "social:GET /api/v1/admin/social/review/reports/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./reviews.js\").SocialReviews[\"detail\"]>>[\"data\"]",
    "purpose": "Use SocialReviews.detail through the authenticated social service and retain the complete response.",
    "auth": "social:reports:manage"
  },
  "social:POST /api/v1/admin/social/review/reports/search": {
    "response": "Awaited<ReturnType<import(\"./reviews.js\").SocialReviews[\"search\"]>>[\"data\"]",
    "purpose": "Use SocialReviews.search through the authenticated social service and retain the complete response.",
    "auth": "social:reports:manage",
    "input": "import(\"./reviews.js\").ReviewSearch"
  },
  "social:GET /api/v1/admin/social/statistics/activity": {
    "response": "Awaited<ReturnType<import(\"./index.js\").SocialApi[\"activity\"]>>[\"data\"]",
    "purpose": "Use SocialApi.activity through the authenticated social service and retain the complete response.",
    "auth": "social:analytics:read",
    "query": "{edges: string}"
  }
};
