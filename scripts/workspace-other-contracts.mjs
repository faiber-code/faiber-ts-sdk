// Wire projections shared with the typed workspace clients.
export default {
  "asset:GET /api/v1/bank-transactions/{id}": {
    "response": "Awaited<ReturnType<import(\"./statement.js\").AssetStatementApi[\"show\"]>>[\"data\"]"
  },
  "asset:POST /api/v1/bank-transactions/list": {
    "response": "Awaited<ReturnType<import(\"./statement.js\").AssetStatementApi[\"list\"]>>[\"data\"]"
  },
  "asset:POST /api/v1/bank-transactions/search": {
    "response": "Awaited<ReturnType<import(\"./statement.js\").AssetStatementApi[\"search\"]>>[\"data\"]"
  },
  "asset:GET /api/v1/club/gift-options": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"giftOptions\"]>>[\"data\"]"
  },
  "asset:GET /api/v1/club/gifts": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"gifts\"]>>[\"data\"]"
  },
  "asset:POST /api/v1/club/gifts": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"createGift\"]>>[\"data\"]"
  },
  "asset:GET /api/v1/club/gifts/{id}": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"gift\"]>>[\"data\"]"
  },
  "asset:PATCH /api/v1/club/gifts/{id}": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"editGift\"]>>[\"data\"]"
  },
  "asset:POST /api/v1/club/gifts/{id}/rotate": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"rotateGift\"]>>[\"data\"]"
  },
  "asset:GET /api/v1/club/members": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"members\"]>>[\"data\"]"
  },
  "asset:GET /api/v1/club/members/{id}": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"member\"]>>[\"data\"]"
  },
  "asset:POST /api/v1/club/preview": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"preview\"]>>[\"data\"]"
  },
  "asset:GET /api/v1/club/statistics": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"statistics\"]>>[\"data\"]"
  },
  "asset:POST /api/v1/me/club/redeem": {
    "response": "Awaited<ReturnType<import(\"./club.js\").AssetClubApi[\"redeem\"]>>[\"data\"]"
  },
  "asset:GET /api/v1/dashboard/ledger": {
    "response": "Awaited<ReturnType<import(\"./index.js\").AssetApi[\"ledgerReport\"]>>[\"data\"]"
  },
  "asset:GET /api/v1/plans/marketplace/{project}/offers/{store}": {
    "response": "Awaited<ReturnType<import(\"./marketplace.js\").MarketplaceAssetOperations[\"offers\"]>>[\"data\"]"
  },
  "asset:POST /api/v1/plans/marketplace/{project}/orders": {
    "response": "Awaited<ReturnType<import(\"./marketplace.js\").MarketplaceAssetOperations[\"createOrder\"]>>[\"data\"]"
  },
  "asset:GET /api/v1/plans/marketplace/{project}/orders/{id}": {
    "response": "Awaited<ReturnType<import(\"./marketplace.js\").MarketplaceAssetOperations[\"order\"]>>[\"data\"]"
  },
  "asset:POST /api/v1/plans/marketplace/{project}/orders/{id}/verify": {
    "response": "Awaited<ReturnType<import(\"./marketplace.js\").MarketplaceAssetOperations[\"verify\"]>>[\"data\"]"
  },
  "chat:GET /api/v1/me/inbox": {
    "response": "Awaited<ReturnType<import(\"./personal.js\").PersonalChatApi[\"listInbox\"]>>[\"data\"]"
  },
  "chat:GET /api/v1/me/inbox/insights": {
    "response": "Awaited<ReturnType<import(\"./personal.js\").PersonalChatApi[\"inboxInsights\"]>>[\"data\"]"
  },
  "chat:POST /api/v1/me/inbox/search": {
    "response": "Awaited<ReturnType<import(\"./personal.js\").PersonalChatApi[\"searchInbox\"]>>[\"data\"]"
  },
  "chat:GET /api/v1/studio/library/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./studio-library.js\").StudioLibrary[\"entry\"]>>[\"data\"]"
  },
  "chat:PATCH /api/v1/studio/library/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./studio-library.js\").StudioLibrary[\"revise\"]>>[\"data\"]"
  },
  "chat:POST /api/v1/studio/library/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./studio-library.js\").StudioLibrary[\"remember\"]>>[\"data\"]"
  },
  "chat:POST /api/v1/studio/library/search": {
    "response": "Awaited<ReturnType<import(\"./studio-library.js\").StudioLibrary[\"search\"]>>[\"data\"]"
  },
  "chat:GET /api/v1/studio/library/statistics": {
    "response": "Awaited<ReturnType<import(\"./studio-library.js\").StudioLibrary[\"statistics\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/acquisition": {
    "response": "Awaited<ReturnType<import(\"./acquisition.js\").CrmAcquisition[\"catalogue\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/acquisition": {
    "response": "Awaited<ReturnType<import(\"./acquisition.js\").CrmAcquisition[\"create\"]>>[\"data\"]",
    "input": "import(\"./acquisition.js\").AcquisitionInput"
  },
  "crm:PATCH /api/v1/acquisition/{id}": {
    "response": "Awaited<ReturnType<import(\"./acquisition.js\").CrmAcquisition[\"revise\"]>>[\"data\"]",
    "input": "import(\"./acquisition.js\").AcquisitionInput"
  },
  "crm:GET /api/v1/acquisition/statistics": {
    "response": "Awaited<ReturnType<import(\"./acquisition.js\").CrmAcquisition[\"statistics\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/activities/{id}": {
    "response": "Awaited<ReturnType<import(\"./journal.js\").CrmActivityJournal[\"read\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/activities/index": {
    "response": "Awaited<ReturnType<import(\"./journal.js\").CrmActivityJournal[\"list\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/activities/search": {
    "response": "Awaited<ReturnType<import(\"./journal.js\").CrmActivityJournal[\"search\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/activities/statistics": {
    "response": "Awaited<ReturnType<import(\"./journal.js\").CrmActivityJournal[\"statistics\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/automation/monitor/jobs/{id}/cancel": {
    "response": "Awaited<ReturnType<import(\"./monitor.js\").CrmAutomationMonitor[\"cancel\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/automation/monitor/list": {
    "response": "Awaited<ReturnType<import(\"./monitor.js\").CrmAutomationMonitor[\"list\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/automation/monitor/records": {
    "response": "Awaited<ReturnType<import(\"./monitor.js\").CrmAutomationMonitor[\"records\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/automation/monitor/records/{id}": {
    "response": "Awaited<ReturnType<import(\"./monitor.js\").CrmAutomationMonitor[\"detail\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/automation/monitor/statistics": {
    "response": "Awaited<ReturnType<import(\"./monitor.js\").CrmAutomationMonitor[\"statistics\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/automation/monitor/subscriptions": {
    "response": "Awaited<ReturnType<import(\"./monitor.js\").CrmAutomationMonitor[\"subscriptions\"]>>[\"data\"]"
  },
  "crm:PATCH /api/v1/automation/monitor/subscriptions/{id}": {
    "response": "Awaited<ReturnType<import(\"./monitor.js\").CrmAutomationMonitor[\"setActive\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/directory/companies": {
    "response": "Awaited<ReturnType<import(\"./directory.js\").CustomerDirectoryApi[\"companies\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/directory/companies/{id}/archive": {
    "response": "Awaited<ReturnType<import(\"./directory.js\").CustomerDirectoryApi[\"archive\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/directory/companies/labels": {
    "response": "Awaited<ReturnType<import(\"./directory.js\").CustomerDirectoryApi[\"labels\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/directory/contacts": {
    "response": "Awaited<ReturnType<import(\"./directory.js\").CustomerDirectoryApi[\"contacts\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/directory/contacts/{id}/archive": {
    "response": "Awaited<ReturnType<import(\"./directory.js\").CustomerDirectoryApi[\"archive\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/directory/contacts/labels": {
    "response": "Awaited<ReturnType<import(\"./directory.js\").CustomerDirectoryApi[\"labels\"]>>[\"data\"]"
  },
  "crm:PATCH /api/v1/leads/{id}/attribution": {
    "response": "Awaited<ReturnType<import(\"./acquisition.js\").CrmAcquisition[\"assign\"]>>[\"data\"]"
  },
  "crm:DELETE /api/v1/pipelines/{id}/design": {
    "response": "Awaited<ReturnType<import(\"./design.js\").CrmPipelineDesign[\"archive\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/pipelines/{id}/design": {
    "response": "Awaited<ReturnType<import(\"./design.js\").CrmPipelineDesign[\"read\"]>>[\"data\"]"
  },
  "crm:PATCH /api/v1/pipelines/{id}/design": {
    "response": "Awaited<ReturnType<import(\"./design.js\").CrmPipelineDesign[\"revise\"]>>[\"data\"]"
  },
  "crm:PATCH /api/v1/pipelines/{id}/order": {
    "response": "Awaited<ReturnType<import(\"./design.js\").CrmPipelineDesign[\"order\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/pipelines/{id}/stages": {
    "response": "Awaited<ReturnType<import(\"./design.js\").CrmPipelineDesign[\"add\"]>>[\"data\"]"
  },
  "crm:DELETE /api/v1/pipelines/{id}/stages/{stage}": {
    "response": "Awaited<ReturnType<import(\"./design.js\").CrmPipelineDesign[\"remove\"]>>[\"data\"]"
  },
  "crm:PATCH /api/v1/pipelines/{id}/stages/{stage}": {
    "response": "Awaited<ReturnType<import(\"./design.js\").CrmPipelineDesign[\"edit\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/pipelines/design": {
    "response": "Awaited<ReturnType<import(\"./design.js\").CrmPipelineDesign[\"list\"]>>[\"data\"]"
  },
  "crm:POST /api/v1/pipelines/design": {
    "response": "Awaited<ReturnType<import(\"./design.js\").CrmPipelineDesign[\"create\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/reports/runs": {
    "response": "Awaited<ReturnType<import(\"./index.js\").CrmApi[\"listReportRuns\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/sales-insights": {
    "response": "Awaited<ReturnType<import(\"./index.js\").CrmApi[\"salesInsights\"]>>[\"data\"]"
  },
  "crm:PATCH /api/v1/teams/{id}": {
    "response": "Awaited<ReturnType<import(\"./teams.js\").CrmTeamManagement[\"revise\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/teams/{id}/review": {
    "response": "Awaited<ReturnType<import(\"./teams.js\").CrmTeamManagement[\"review\"]>>[\"data\"]"
  },
  "crm:PATCH /api/v1/teams/{id}/roster": {
    "response": "Awaited<ReturnType<import(\"./teams.js\").CrmTeamManagement[\"roster\"]>>[\"data\"]"
  },
  "crm:GET /api/v1/workspace/settings": {
    "response": "Awaited<ReturnType<import(\"./monitor.js\").CrmAutomationMonitor[\"settings\"]>>[\"data\"]"
  },
  "drm:GET /api/v1/media/organization": {
    "response": "Awaited<ReturnType<import(\"./index.js\").DrmApi[\"organization\"]>>[\"data\"]"
  },
  "drm:GET /api/v1/statistics/activity": {
    "response": "Awaited<ReturnType<import(\"./index.js\").DrmApi[\"activity\"]>>[\"data\"]"
  },
  "drm:PATCH /api/v1/tags/{id}": {
    "response": "Awaited<ReturnType<import(\"./index.js\").DrmApi[\"updateTag\"]>>[\"data\"]"
  },
  "flow:GET /api/v1/operations/catalog": {
    "response": "Awaited<ReturnType<import(\"./automations.js\").AutomationApi[\"catalog\"]>>[\"data\"]"
  },
  "flow:POST /api/v1/operations/flows": {
    "response": "Awaited<ReturnType<import(\"./automations.js\").AutomationApi[\"create\"]>>[\"data\"]"
  },
  "flow:DELETE /api/v1/operations/flows/{id}": {
    "response": "Awaited<ReturnType<import(\"./automations.js\").AutomationApi[\"remove\"]>>[\"data\"]"
  },
  "flow:GET /api/v1/operations/flows/{id}": {
    "response": "Awaited<ReturnType<import(\"./automations.js\").AutomationApi[\"detail\"]>>[\"data\"]"
  },
  "flow:PUT /api/v1/operations/flows/{id}": {
    "response": "Awaited<ReturnType<import(\"./automations.js\").AutomationApi[\"edit\"]>>[\"data\"]"
  },
  "flow:PATCH /api/v1/operations/flows/{id}/status": {
    "response": "Awaited<ReturnType<import(\"./automations.js\").AutomationApi[\"setEnabled\"]>>[\"data\"]"
  },
  "flow:POST /api/v1/operations/flows/search": {
    "response": "Awaited<ReturnType<import(\"./automations.js\").AutomationApi[\"search\"]>>[\"data\"]"
  },
  "flow:GET /api/v1/operations/runs": {
    "response": "Awaited<ReturnType<import(\"./automations.js\").AutomationApi[\"history\"]>>[\"data\"]"
  },
  "flow:GET /api/v1/operations/runs/{id}": {
    "response": "Awaited<ReturnType<import(\"./automations.js\").AutomationApi[\"run\"]>>[\"data\"]"
  },
  "flow:GET /api/v1/statistics/activity": {
    "response": "Awaited<ReturnType<import(\"./index.js\").FlowApi[\"activity\"]>>[\"data\"]"
  },
  "idp:GET /api/v1/users/{user_id}/role-options": {
    "response": "Awaited<ReturnType<import(\"./resources.js\").IdpUserResource[\"roleOptions\"]>>[\"data\"]"
  },
  "idp:GET /api/v1/users/insights": {
    "response": "Awaited<ReturnType<import(\"./resources.js\").IdpUserResource[\"insights\"]>>[\"data\"]"
  },
  "idp:GET /api/v1/users/labels": {
    "response": "Awaited<ReturnType<import(\"./resources.js\").IdpUserResource[\"labels\"]>>[\"data\"]"
  },
  "idp:GET /api/v1/users/roster": {
    "response": "Awaited<ReturnType<import(\"./resources.js\").IdpUserResource[\"roster\"]>>[\"data\"]"
  },
  "knowledge:GET /api/v1/knowledge-bases/{id}/map": {
    "response": "Awaited<ReturnType<import(\"./index.js\").KnowledgeApi[\"editorMap\"]>>[\"data\"]"
  },
  "knowledge:GET /api/v1/statistics/activity": {
    "response": "Awaited<ReturnType<import(\"./index.js\").KnowledgeApi[\"activity\"]>>[\"data\"]"
  },
  "lms:GET /api/v1/classrooms/sessions/{id}/register": {
    "response": "Awaited<ReturnType<import(\"./register.js\").ClassroomRegisters[\"get\"]>>[\"data\"]"
  },
  "lms:PATCH /api/v1/classrooms/sessions/{id}/register": {
    "response": "Awaited<ReturnType<import(\"./register.js\").ClassroomRegisters[\"save\"]>>[\"data\"]"
  },
  "lms:PATCH /api/v1/courses/{course_id}/sessions/reorder": {
    "response": "Awaited<ReturnType<import(\"./index.js\").LmsApi[\"reorderCourseSessions\"]>>[\"data\"]"
  },
  "lms:GET /api/v1/homeworks/assignments/{id}/messages": {
    "response": "Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"thread\"]>>[\"data\"]"
  },
  "lms:POST /api/v1/homeworks/assignments/{id}/messages": {
    "response": "Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"postMessage\"]>>[\"data\"]"
  },
  "lms:GET /api/v1/homeworks/assignments/{id}/messages/{message}/file": {
    "response": "Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"file\"]>>[\"data\"]",
    "binaryDownload": true
  },
  "lms:POST /api/v1/homeworks/assignments/{id}/messages/read": {
    "response": "Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"markRead\"]>>[\"data\"]"
  },
  "lms:POST /api/v1/homeworks/assignments/batch": {
    "response": "Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"assign\"]>>[\"data\"]"
  },
  "lms:POST /api/v1/homeworks/assignments/preview": {
    "response": "Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"preview\"]>>[\"data\"]"
  },
  "lms:GET /api/v1/homeworks/library": {
    "response": "Awaited<ReturnType<import(\"./library.js\").HomeworkLibraryApi[\"list\"]>>[\"data\"]"
  },
  "lms:POST /api/v1/homeworks/library/{kind}": {
    "input": "import(\"./library.js\").HomeworkLibraryInput<import(\"./library.js\").HomeworkView>",
    "response": "Awaited<ReturnType<import(\"./library.js\").HomeworkLibraryApi[\"create\"]>>[\"data\"]"
  },
  "lms:DELETE /api/v1/homeworks/library/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./library.js\").HomeworkLibraryApi[\"remove\"]>>[\"data\"]"
  },
  "lms:GET /api/v1/homeworks/library/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./library.js\").HomeworkLibraryApi[\"detail\"]>>[\"data\"]"
  },
  "lms:PATCH /api/v1/homeworks/library/{kind}/{id}": {
    "input": "import(\"./library.js\").HomeworkLibraryInput<import(\"./library.js\").HomeworkView>",
    "response": "Awaited<ReturnType<import(\"./library.js\").HomeworkLibraryApi[\"update\"]>>[\"data\"]"
  },
  "lms:GET /api/v1/homeworks/reviews": {
    "response": "Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"reviews\"]>>[\"data\"]"
  },
  "lms:GET /api/v1/homeworks/reviews/{id}": {
    "response": "Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"review\"]>>[\"data\"]"
  },
  "lms:PATCH /api/v1/homeworks/reviews/{id}": {
    "response": "Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"decide\"]>>[\"data\"]"
  },
  "lms:GET /api/v1/reports/activity": {
    "response": "Awaited<ReturnType<import(\"./index.js\").LmsApi[\"activity\"]>>[\"data\"]"
  },
  "lms:GET /api/v1/reports/activity/classrooms": {
    "response": "Awaited<ReturnType<import(\"./index.js\").LmsApi[\"activityClassrooms\"]>>[\"data\"]"
  },
  "lms:GET /api/v1/reports/participation": {
    "response": "Awaited<ReturnType<import(\"./index.js\").LmsApi[\"participation\"]>>[\"data\"]"
  },
  "messenger:GET /api/v1/campaigns": {
    "response": "Awaited<ReturnType<import(\"./campaigns.js\").CampaignsApi[\"list\"]>>[\"data\"]"
  },
  "messenger:POST /api/v1/campaigns": {
    "response": "Awaited<ReturnType<import(\"./campaigns.js\").CampaignsApi[\"send\"]>>[\"data\"]"
  },
  "messenger:GET /api/v1/campaigns/{id}": {
    "response": "Awaited<ReturnType<import(\"./campaigns.js\").CampaignsApi[\"show\"]>>[\"data\"]"
  },
  "messenger:POST /api/v1/campaigns/{id}/cancel": {
    "response": "Awaited<ReturnType<import(\"./campaigns.js\").CampaignsApi[\"cancel\"]>>[\"data\"]"
  },
  "messenger:POST /api/v1/campaigns/preview": {
    "response": "Awaited<ReturnType<import(\"./campaigns.js\").CampaignsApi[\"preview\"]>>[\"data\"]"
  },
  "messenger:GET /api/v1/deliveries": {
    "response": "Awaited<ReturnType<import(\"./history.js\").DeliveryHistoryApi[\"list\"]>>[\"data\"]"
  },
  "messenger:GET /api/v1/deliveries/{id}": {
    "response": "Awaited<ReturnType<import(\"./history.js\").DeliveryHistoryApi[\"show\"]>>[\"data\"]"
  },
  "messenger:POST /api/v1/deliveries/search": {
    "response": "Awaited<ReturnType<import(\"./history.js\").DeliveryHistoryApi[\"search\"]>>[\"data\"]"
  },
  "messenger:GET /api/v1/notifications/{id}/sms-deliveries/{service_id}": {
    "response": "Awaited<ReturnType<import(\"./index.js\").MessengerApi[\"smsDelivery\"]>>[\"data\"]"
  },
  "messenger:POST /api/v1/services/paused": {
    "response": "Awaited<ReturnType<import(\"./connections.js\").DeliveryConnections[\"create\"]>>[\"data\"]"
  },
  "messenger:GET /api/v1/statistics/notifications": {
    "response": "Awaited<ReturnType<import(\"./index.js\").MessengerApi[\"notificationStatistics\"]>>[\"data\"]"
  },
  "messenger:GET /api/v1/template-directory": {
    "response": "Awaited<ReturnType<import(\"./library.js\").TemplateLibraryApi[\"list\"]>>[\"data\"]"
  },
  "messenger:POST /api/v1/template-directory": {
    "response": "Awaited<ReturnType<import(\"./library.js\").TemplateLibraryApi[\"catalog\"]>>[\"data\"]"
  },
  "messenger:GET /api/v1/templates/{id}/review": {
    "response": "Awaited<ReturnType<import(\"./library.js\").TemplateLibraryApi[\"review\"]>>[\"data\"]"
  },
  "messenger:DELETE /api/v1/templates/contents/{content_id}": {
    "response": "Awaited<ReturnType<import(\"./library.js\").TemplateLibraryApi[\"removeVariant\"]>>[\"data\"]"
  },
  "messenger:POST /api/v1/templates/with-content": {
    "response": "Awaited<ReturnType<import(\"./library.js\").TemplateLibraryApi[\"create\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/catalog/emalls/preview": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"emallsCatalogPreview\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/inventory/transfers": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"transferStock\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blocks/{host}/{target_id}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"list\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/blocks/{host}/{target_id}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"create\"]>>[\"data\"]"
  },
  "modules:DELETE /api/v1/manage/blocks/{host}/{target_id}/{link_id}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"detach\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blocks/{host}/{target_id}/{link_id}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"get\"]>>[\"data\"]"
  },
  "modules:PATCH /api/v1/manage/blocks/{host}/{target_id}/{link_id}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"move\"]>>[\"data\"]"
  },
  "modules:PUT /api/v1/manage/blocks/{host}/{target_id}/{link_id}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"update\"]>>[\"data\"]"
  },
  "modules:PUT /api/v1/manage/blocks/{host}/{target_id}/{link_id}/copy": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"makeIndependent\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blocks/{host}/{target_id}/{link_id}/history": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"history\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blocks/{host}/{target_id}/{link_id}/history/{version}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"version\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/blocks/{host}/{target_id}/link": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"link\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blocks/library": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"library\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/blocks/library": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"createSource\"]>>[\"data\"]"
  },
  "modules:DELETE /api/v1/manage/blocks/library/{content_id}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"removeSource\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blocks/library/{content_id}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"source\"]>>[\"data\"]"
  },
  "modules:PATCH /api/v1/manage/blocks/library/{content_id}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"reviseSource\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blocks/library/{content_id}/history": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"sourceHistory\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blocks/library/{content_id}/history/{version}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"sourceVersion\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blocks/library/{content_id}/pages/{resource}": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"destinations\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blocks/library/{content_id}/review": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"impact\"]>>[\"data\"]"
  },
  "modules:PUT /api/v1/manage/blocks/library/{content_id}/sync": {
    "response": "Awaited<ReturnType<import(\"./blocks.js\").PageBlocks[\"syncSource\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/catalog": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ProductCatalog[\"list\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/catalog/review": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ProductCatalog[\"review\"]>>[\"data\"]"
  },
  "modules:PATCH /api/v1/manage/catalog/status": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ProductCatalog[\"status\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/order-queue": {
    "response": "Awaited<ReturnType<import(\"./reports.js\").ModulesReportsApi[\"listOrders\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/order-queue": {
    "response": "Awaited<ReturnType<import(\"./reports.js\").ModulesReportsApi[\"searchOrders\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/reports/editorial": {
    "response": "Awaited<ReturnType<import(\"./reports.js\").ModulesReportsApi[\"activity\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/reports/inventory": {
    "response": "Awaited<ReturnType<import(\"./reports.js\").ModulesReportsApi[\"stockSummary\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/reports/movements": {
    "response": "Awaited<ReturnType<import(\"./reports.js\").ModulesReportsApi[\"activity\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/reports/orders": {
    "response": "Awaited<ReturnType<import(\"./reports.js\").ModulesReportsApi[\"activity\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/reports/posts": {
    "response": "Awaited<ReturnType<import(\"./reports.js\").ModulesReportsApi[\"activity\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/reports/products": {
    "response": "Awaited<ReturnType<import(\"./reports.js\").ModulesReportsApi[\"activity\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/reports/submissions": {
    "response": "Awaited<ReturnType<import(\"./reports.js\").ModulesReportsApi[\"activity\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/search-appearance": {
    "response": "Awaited<ReturnType<import(\"./search-appearance.js\").SearchAppearanceApi[\"audit\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/search-appearance": {
    "response": "Awaited<ReturnType<import(\"./search-appearance.js\").SearchAppearanceApi[\"create\"]>>[\"data\"]"
  },
  "modules:DELETE /api/v1/manage/search-appearance/{scope}/{id}": {
    "response": "Awaited<ReturnType<import(\"./search-appearance.js\").SearchAppearanceApi[\"remove\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/search-appearance/{scope}/{id}": {
    "response": "Awaited<ReturnType<import(\"./search-appearance.js\").SearchAppearanceApi[\"entry\"]>>[\"data\"]"
  },
  "modules:PATCH /api/v1/manage/search-appearance/{scope}/{id}": {
    "response": "Awaited<ReturnType<import(\"./search-appearance.js\").SearchAppearanceApi[\"revise\"]>>[\"data\"]"
  },
  "modules:DELETE /api/v1/manage/search-appearance/{scope}/{id}/link": {
    "response": "Awaited<ReturnType<import(\"./search-appearance.js\").SearchAppearanceApi[\"unlink\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/search-appearance/{scope}/{id}/link": {
    "response": "Awaited<ReturnType<import(\"./search-appearance.js\").SearchAppearanceApi[\"link\"]>>[\"data\"]"
  },
  "modules:PUT /api/v1/manage/search-appearance/{scope}/{id}/link": {
    "response": "Awaited<ReturnType<import(\"./search-appearance.js\").SearchAppearanceApi[\"replace\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/site": {
    "response": "Awaited<ReturnType<import(\"./site.js\").SiteApi[\"read\"]>>[\"data\"]"
  },
  "modules:PUT /api/v1/manage/site": {
    "response": "Awaited<ReturnType<import(\"./site.js\").SiteApi[\"save\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/site/publish": {
    "response": "Awaited<ReturnType<import(\"./site.js\").SiteApi[\"publish\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/site/revisions": {
    "response": "Awaited<ReturnType<import(\"./site.js\").SiteApi[\"history\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/site/revisions/{version}": {
    "response": "Awaited<ReturnType<import(\"./site.js\").SiteApi[\"version\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/site/revisions/{version}/restore": {
    "response": "Awaited<ReturnType<import(\"./site.js\").SiteApi[\"restore\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/site/withdraw": {
    "response": "Awaited<ReturnType<import(\"./site.js\").SiteApi[\"withdraw\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/stock-index": {
    "response": "Awaited<ReturnType<import(\"./reports.js\").ModulesReportsApi[\"stockIndex\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/submissions": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"submissionIndex\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/submissions/{id}": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"submission\"]>>[\"data\"]"
  },
  "modules:PATCH /api/v1/manage/submissions/{id}": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"reviewSubmission\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/public/site": {
    "response": "Awaited<ReturnType<import(\"./site.js\").SiteApi[\"publicProfile\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/shop/orders/{id}/fulfillment": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"fulfillOrder\"]>>[\"data\"]"
  },
  "payment:GET /api/v1/payment/gateways": {
    "response": "Awaited<ReturnType<import(\"./index.js\").PaymentApi[\"checkoutGateways\"]>>[\"data\"]"
  },
  "payment:GET /api/v1/transactions/{uuid}/detail": {
    "response": "Awaited<ReturnType<import(\"./management.js\").PaymentManagementApi[\"detail\"]>>[\"data\"]"
  },
  "payment:GET /api/v1/transactions/{uuid}/inquiry": {
    "response": "Awaited<ReturnType<import(\"./index.js\").PaymentTransactionsApi[\"inquire\"]>>[\"data\"]"
  },
  "payment:POST /api/v1/transactions/queue": {
    "response": "Awaited<ReturnType<import(\"./management.js\").PaymentManagementApi[\"queue\"]>>[\"data\"]"
  },
  "payment:GET /api/v1/transactions/statistics": {
    "response": "Awaited<ReturnType<import(\"./management.js\").PaymentManagementApi[\"statistics\"]>>[\"data\"]"
  },
  "profile:GET /api/v1/profile/{uuid}/addresses": {
    "response": "Awaited<ReturnType<import(\"./address-book.js\").AddressBook[\"list\"]>>[\"data\"]"
  },
  "profile:POST /api/v1/profile/{uuid}/addresses": {
    "response": "Awaited<ReturnType<import(\"./address-book.js\").AddressBook[\"create\"]>>[\"data\"]"
  },
  "profile:DELETE /api/v1/profile/{uuid}/addresses/{address_id}": {
    "response": "Awaited<ReturnType<import(\"./address-book.js\").AddressBook[\"remove\"]>>[\"data\"]"
  },
  "profile:GET /api/v1/profile/{uuid}/addresses/{address_id}": {
    "response": "Awaited<ReturnType<import(\"./address-book.js\").AddressBook[\"get\"]>>[\"data\"]"
  },
  "profile:PATCH /api/v1/profile/{uuid}/addresses/{address_id}": {
    "response": "Awaited<ReturnType<import(\"./address-book.js\").AddressBook[\"update\"]>>[\"data\"]"
  },
  "profile:GET /api/v1/regions": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ProfileApi[\"regions\"]>>[\"data\"]"
  },
  "reservation:GET /api/v1/booking-desk": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"list\"]>>[\"data\"]"
  },
  "reservation:POST /api/v1/booking-desk": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"create\"]>>[\"data\"]"
  },
  "reservation:GET /api/v1/booking-desk/{id}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"detail\"]>>[\"data\"]"
  },
  "reservation:PATCH /api/v1/booking-desk/{id}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"revise\"]>>[\"data\"]"
  },
  "reservation:GET /api/v1/booking-desk/{id}/alternatives": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"alternatives\"]>>[\"data\"]"
  },
  "reservation:POST /api/v1/booking-desk/{id}/cancel": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"cancel\"]>>[\"data\"]"
  },
  "reservation:POST /api/v1/booking-desk/{id}/move": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"move\"]>>[\"data\"]"
  },
  "reservation:GET /api/v1/booking-desk/availability": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"availability\"]>>[\"data\"]"
  },
  "reservation:DELETE /api/v1/booking-desk/availability/{id}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"withdrawOpening\"]>>[\"data\"]"
  },
  "reservation:GET /api/v1/booking-desk/availability/{id}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"opening\"]>>[\"data\"]"
  },
  "reservation:PATCH /api/v1/booking-desk/availability/{id}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"moveOpening\"]>>[\"data\"]"
  },
  "reservation:GET /api/v1/booking-desk/catalog": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"catalog\"]>>[\"data\"]"
  },
  "reservation:GET /api/v1/booking-desk/directory/{kind}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"directory\"]>>[\"data\"]",
    "auth": "Requires list, detail or mutation access for the selected booking resource and its project scope"
  },
  "reservation:POST /api/v1/booking-desk/directory/{kind}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"add\"]>>[\"data\"]",
    "auth": "Requires list, detail or mutation access for the selected booking resource and its project scope"
  },
  "reservation:GET /api/v1/booking-desk/directory/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"entry\"]>>[\"data\"]",
    "auth": "Requires list, detail or mutation access for the selected booking resource and its project scope"
  },
  "reservation:PATCH /api/v1/booking-desk/directory/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"toggle\"]>>[\"data\"]",
    "auth": "Requires list, detail or mutation access for the selected booking resource and its project scope"
  },
  "reservation:PUT /api/v1/booking-desk/directory/{kind}/{id}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"replace\"]>>[\"data\"]",
    "auth": "Requires list, detail or mutation access for the selected booking resource and its project scope"
  },
  "reservation:POST /api/v1/booking-desk/directory/{kind}/{id}/remove": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"remove\"]>>[\"data\"]",
    "auth": "Requires list, detail or mutation access for the selected booking resource and its project scope"
  },
  "reservation:GET /api/v1/booking-desk/planning/{provider}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"planning\"]>>[\"data\"]"
  },
  "reservation:PUT /api/v1/booking-desk/planning/{provider}": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"hours\"]>>[\"data\"]"
  },
  "reservation:POST /api/v1/booking-desk/planning/{provider}/generate": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"generate\"]>>[\"data\"]"
  },
  "reservation:POST /api/v1/booking-desk/planning/{provider}/link": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"link\"]>>[\"data\"]"
  },
  "reservation:POST /api/v1/booking-desk/planning/{provider}/preview": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"preview\"]>>[\"data\"]"
  },
  "reservation:POST /api/v1/booking-desk/planning/{provider}/unlink": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"unlink\"]>>[\"data\"]"
  },
  "reservation:POST /api/v1/booking-desk/search": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"search\"]>>[\"data\"]"
  },
  "reservation:GET /api/v1/booking-desk/slots": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"slots\"]>>[\"data\"]"
  },
  "reservation:GET /api/v1/booking-desk/statistics": {
    "response": "Awaited<ReturnType<import(\"./desk.js\").BookingDesk[\"statistics\"]>>[\"data\"]"
  },
  "session:POST /api/v1/config/livekit/setup-check": {
    "response": "Awaited<ReturnType<import(\"./room-control.js\").RoomControl[\"inspectConnection\"]>>[\"data\"]"
  },
  "session:GET /api/v1/rooms/{room_id}/analytics/activity": {
    "response": "Awaited<ReturnType<import(\"./room-control.js\").RoomControl[\"roomActivity\"]>>[\"data\"]"
  },
  "session:DELETE /api/v1/rooms/{room_id}/operations": {
    "response": "Awaited<ReturnType<import(\"./room-control.js\").RoomControl[\"remove\"]>>[\"data\"]"
  },
  "session:GET /api/v1/rooms/{room_id}/operations": {
    "response": "Awaited<ReturnType<import(\"./room-control.js\").RoomControl[\"detail\"]>>[\"data\"]"
  },
  "session:PATCH /api/v1/rooms/{room_id}/operations": {
    "response": "Awaited<ReturnType<import(\"./room-control.js\").RoomControl[\"revise\"]>>[\"data\"]"
  },
  "session:GET /api/v1/rooms/analytics/activity": {
    "response": "Awaited<ReturnType<import(\"./room-control.js\").RoomControl[\"activity\"]>>[\"data\"]"
  },
  "session:GET /api/v1/rooms/operations": {
    "response": "Awaited<ReturnType<import(\"./room-control.js\").RoomControl[\"list\"]>>[\"data\"]"
  },
  "session:POST /api/v1/rooms/operations": {
    "response": "Awaited<ReturnType<import(\"./room-control.js\").RoomControl[\"schedule\"]>>[\"data\"]"
  },
  "task:GET /api/v1/projects/{id}/access-options": {
    "response": "Awaited<ReturnType<import(\"./board.js\").TaskBoard[\"accessOptions\"]>>[\"data\"]"
  },
  "task:GET /api/v1/work-board/{id}/statistics": {
    "response": "Awaited<ReturnType<import(\"./board.js\").TaskBoard[\"statistics\"]>>[\"data\"]"
  },
  "task:POST /api/v1/work-board/search": {
    "response": "Awaited<ReturnType<import(\"./board.js\").TaskBoard[\"search\"]>>[\"data\"]"
  },
  "task:PATCH /api/v1/work-items/{id}/comments/{comment_id}": {
    "response": "Awaited<ReturnType<import(\"./index.js\").TaskApi[\"updateComment\"]>>[\"data\"]"
  },
  "version:GET /api/v1/management/releases/{id}": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ReleaseCatalog[\"release\"]>>[\"data\"]"
  },
  "version:PUT /api/v1/management/releases/{id}": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ReleaseCatalog[\"setNotes\"]>>[\"data\"]"
  },
  "version:PATCH /api/v1/management/releases/{id}/status": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ReleaseCatalog[\"setReleaseActive\"]>>[\"data\"]"
  },
  "version:POST /api/v1/management/releases/search": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ReleaseCatalog[\"releases\"]>>[\"data\"]"
  },
  "version:GET /api/v1/management/services/{id}": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ReleaseCatalog[\"service\"]>>[\"data\"]"
  },
  "version:PUT /api/v1/management/services/{id}": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ReleaseCatalog[\"setTitle\"]>>[\"data\"]"
  },
  "version:PATCH /api/v1/management/services/{id}/status": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ReleaseCatalog[\"setServiceActive\"]>>[\"data\"]"
  },
  "version:POST /api/v1/management/services/search": {
    "response": "Awaited<ReturnType<import(\"./catalog.js\").ReleaseCatalog[\"services\"]>>[\"data\"]"
  },
  "version:GET /api/v1/statistics/activity": {
    "response": "Awaited<ReturnType<import(\"./index.js\").VersionApi[\"activity\"]>>[\"data\"]"
  },
  "task:POST /api/v1/plans/marketplace/orders/{id}/activate": {
    "response": "import(\"./types.js\").TaskResponse<{ status:string }>"
  },
  "modules:GET /api/v1/shop/write-capabilities": {
    "response": "void",
    "purpose": "Read write protocol availability from the response headers (HTTP 204)."
  },
  "modules:GET /api/v1/manage/blog-index": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"blogIndex\"]>>[\"data\"]"
  },
  "modules:DELETE /api/v1/manage/blog-posts/{id}": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"removeBlogPost\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/blog-posts/{id}": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"managedBlogPost\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/blog-posts/{id}/draft": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"startBlogDraft\"]>>[\"data\"]"
  },
  "modules:PATCH /api/v1/manage/blog-posts/{id}/visibility": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"setBlogVisibility\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/content-index": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"editorialIndex\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/content/{id}/detach-blog": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"detachBlogDocument\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/content/{id}/history": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"editorialHistory\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/content/{id}/notes": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"reviewNotes\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/content/{id}/notes": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"addReviewNote\"]>>[\"data\"]"
  },
  "modules:PATCH /api/v1/manage/content/{id}/notes/{note}": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"resolveReviewNote\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/content/{id}/publish-blog": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"publishBlogDocument\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/content/{id}/review": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"setContentReview\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/manage/content/{id}/revisions/{revision}": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"contentRevision\"]>>[\"data\"]"
  },
  "modules:POST /api/v1/manage/content/{id}/withdraw": {
    "response": "Awaited<ReturnType<import(\"./index.js\").ModulesApi[\"withdrawContent\"]>>[\"data\"]"
  },
  "asset:POST /api/v1/internal/ai-credits/reconcile": {
    "response": "{data:{plan_rial:string;topup_rial:string;reserved_rial:string;debt_rial:string;next_expiry:string|null;used_rial:string}}"
  },
  "asset:GET /api/v1/internal/marketplace/{project}/orders/{profile_id}/{id}": {
    "response": "ApiEnvelope<{tier:string;duration_days:number;amount_rial:number;receipt:import(\"./marketplace.js\").MarketplaceReceipt}>"
  },
  "lms:GET /api/v1/certificates/owned-templates/{id}/background": {
    "response": "ArrayBuffer",
    "binaryDownload": true
  },
  "lms:POST /api/v1/certificates/owned-templates/preview": {
    "response": "ArrayBuffer",
    "binaryDownload": true
  },
  "lms:GET /api/v1/homeworks/teaching-options": {
    "response": "Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"roster\"]>>[\"data\"] | Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"exercises\"]>>[\"data\"] | Awaited<ReturnType<import(\"./teaching.js\").TeachingApi[\"classrooms\"]>>[\"data\"]"
  },
  "modules:GET /api/v1/catalog/torob/connection": {
    "response": "{status:string;shop_domain:string;can_configure:boolean;connection_id?:string;approve_url?:string|null;checked_at?:string;last_webhook_accepted_at?:string|null}"
  },
  "modules:POST /api/v1/public/catalog/torob/v3/products": {
    "response": "{api_version:\"torob_api_v3\";current_page:number|null;total:number|null;max_pages:number|null;next_cursor:string|null;products:Array<{page_unique:string;product_group_id:string;page_url:string;title:string;short_desc:string|null;image_links:string[];current_price:number;availability:boolean;spec:Record<string,string>;date_added:string;date_updated:string}>}",
    "auth": "Torob signed catalog client with matching audience"
  },
  "payment:GET /api/v1/internal/profile-credit/{project}/availability": {
    "response": "{data:{available:boolean;min_rial:number;max_rial:number;presets_rial:number[]}}"
  },
  "payment:POST /api/v1/internal/profile-credit/{project}/payments": {
    "response": "{data:{transaction:string;redirect_url:string;next_action:{type:\"redirect\";url:string}}}"
  },
  "payment:GET /api/v1/internal/profile-credit/{project}/payments/{order}": {
    "response": "{data:{order_id:string;transaction:string;amount_rial:number;verified:boolean;status:string|null}}"
  },
  "payment:GET /api/v1/internal/virtual-properties/{product}/orders/{order}": {
    "response": "ApiEnvelope<{uuid:string;amount:number;status:string|null;service_name:string;service_model_type:string;service_model_id:string;live_payment:true}>"
  },
  "payment:GET /api/v1/internal/wallet-checkouts/{product}/transactions/{id}": {
    "response": "ApiEnvelope<{uuid:string;amount:number;status:string|null;service_name:string;service_model_type:string;service_model_id:string;live_payment:true}>"
  },
  "payment:GET /api/v1/internal/virtual-properties/{product}/readiness": {
    "response": "ApiEnvelope<{live_gateway_ready:true}>"
  },
  "profile:GET /api/v1/fitness/admin/catalog/items": {
    "response": "ApiEnvelope<{rows:import(\"./fitness-admin.js\").FitnessCatalogItem[];total:number;writable:boolean}>",
    "auth": "Scoped fitness manager with read access to the selected gym"
  },
  "profile:DELETE /api/v1/fitness/admin/catalog/items/{id}": {
    "response": "ApiEnvelope<{item:import(\"./fitness-admin.js\").FitnessCatalogItem}>",
    "auth": "Scoped fitness manager with profile:fitness_catalog:write"
  },
  "profile:GET /api/v1/fitness/admin/catalog/items/{id}": {
    "response": "ApiEnvelope<{item:import(\"./fitness-admin.js\").FitnessCatalogItem;writable:boolean}>",
    "auth": "Scoped fitness manager with read access to the selected gym"
  },
  "profile:PUT /api/v1/fitness/admin/catalog/items/{id}": {
    "response": "ApiEnvelope<{item:import(\"./fitness-admin.js\").FitnessCatalogItem}>",
    "auth": "Scoped fitness manager with profile:fitness_catalog:write"
  },
  "profile:GET /api/v1/fitness/admin/customers/{id}/orders": {
    "response": "ApiEnvelope<{rows:import(\"./fitness-admin.js\").FitnessOrder[];total:number}>",
    "auth": "Scoped fitness manager with read access to the selected gym"
  },
  "profile:GET /api/v1/fitness/admin/offers": {
    "response": "ApiEnvelope<{version:number;writable:boolean;offers:import(\"./fitness-admin.js\").FitnessOffer[]}>",
    "auth": "Scoped fitness manager with read access to the selected gym"
  },
  "profile:PUT /api/v1/fitness/admin/offers": {
    "response": "ApiEnvelope<{item:import(\"./fitness-admin.js\").FitnessOffer}>",
    "auth": "Scoped fitness manager with profile:fitness_offer:write"
  },
  "session:POST /api/v1/admin/wallets/{user_id}/credits": {
    "response": "ApiEnvelope<{credited:true}>"
  },
  "session:GET /api/v1/admin/wallets/summary": {
    "response": "ApiEnvelope<{deposits_toman:number;usage_toman:number;grants_toman:number}>"
  },
  "session:GET /api/v1/public/attendance-pricing": {
    "response": "ApiEnvelope<{minute_rate_toman:number;welcome_credit_toman:number;bill_quick_session_host:boolean;video_rates:Record<string,number>}>"
  },
  "session:GET /api/v1/public/live-sessions/{invite}": {
    "response": "ApiEnvelope<{name:string;starts_at:string|null;ends_at:string|null;ended:boolean;server_time:string;brand:import(\"./live-types.js\").PublicRoomBrand}>"
  },
  "session:POST /api/v1/public/live-sessions/{invite}/join": {
    "response": "ApiEnvelope<{token:string;url:string;room_id:string;guest_id:string;display_name:string}>",
    "input": "{display_name:string}",
    "jsonBody": true
  },
  "session:GET /api/v1/public/live-sessions/{room}/presentation": {
    "response": "ApiEnvelope<import(\"./live-types.js\").PresentationState>"
  },
  "session:GET /api/v1/rooms/{room}/presentation": {
    // Preserve the published teacher query for newer servers. Older revisions ignore it.
    "optionalQueryFields": { "sheet": "number" },
    "response": "ApiEnvelope<import(\"./live-types.js\").PresentationState>"
  },
  "session:POST /api/v1/public/live-sessions/{room}/presentation": {
    "response": "ApiEnvelope<{revision:number}>",
    "input": "import(\"./live-types.js\").PresentationAction",
    "actionEncoding": "json",
    "jsonBody": true
  },
  "session:POST /api/v1/rooms/{room}/presentation": {
    "response": "ApiEnvelope<{revision:number}>",
    "input": "import(\"./live-types.js\").PresentationAction",
    "actionEncoding": "json",
    "jsonBody": true
  },
  "session:POST /api/v1/rooms/{room}/presentation/control": {
    "response": "ApiEnvelope<{revision:number}>",
    "input": "import(\"./live-types.js\").PresentationAction",
    "actionEncoding": "json",
    "jsonBody": true
  },
  "session:GET /api/v1/public/live-sessions/{room}/presentation/files/{file}": {
    "response": "ArrayBuffer",
    "binaryDownload": true
  },
  "session:GET /api/v1/rooms/{room}/presentation/files/{file}": {
    "response": "ArrayBuffer",
    "binaryDownload": true
  },
  "session:POST /api/v1/recordings/{recording_id}/composition-review": {
    "response": "ApiEnvelope<{review_id:string;recording_id:string;previous_egress_id:string;status:\"scheduled\"}>",
    "input": "import(\"./live-types.js\").CompositionReview"
  },
  "session:GET /api/v1/rooms/{room_id}/teacher-branding": {
    "response": "ApiEnvelope<import(\"./live-types.js\").PublicRoomBrand>"
  },
  "session:PUT /api/v1/rooms/{room}/presentation/files/{file}": {
    "response": "ApiEnvelope<import(\"./live-types.js\").PresentationFile>",
    "input": "Blob | ArrayBuffer | Uint8Array",
    "binaryContentType": "application/octet-stream"
  },
  "session:POST /api/v1/session-invitations/{invite}/admit": {
    "response": "ApiEnvelope<{room_id:string}>"
  },
  "session:GET /api/v1/standalone-sessions": {
    "response": "ApiEnvelope<{items:import(\"./live-types.js\").StandaloneSession[];has_more:boolean;open_only?:boolean}>"
  },
  "session:DELETE /api/v1/standalone-sessions/{id}": {
    "response": "ApiEnvelope<{id:string}>"
  },
  "session:POST /api/v1/teacher-branding/assets": {
    "response": "ApiEnvelope<{asset_key:string;url:string}>"
  },
  "session:GET /api/v1/video-lessons/{id}/tutoring": {
    "response": "ApiEnvelope<import(\"./live-types.js\").TutoringState>"
  },
  "session:POST /api/v1/video-lessons/{id}/tutoring": {
    "response": "ApiEnvelope<{answer:string}|{pending:true}>"
  },
  "session:GET /api/v1/wallet/sessions": {
    "response": "ApiEnvelope<import(\"./live-types.js\").WalletPage<import(\"./live-types.js\").ClassBill>>"
  },
  "session:POST /api/v1/wallet/topups": {
    "response": "ApiEnvelope<{order_id:string;redirect_url:string}>"
  },
  "session:POST /api/v1/wallet/topups/{id}/verify": {
    "response": "ApiEnvelope<{status:string}>"
  },
  "session:GET /api/v1/wallet/transactions": {
    "response": "ApiEnvelope<import(\"./live-types.js\").WalletPage<import(\"./live-types.js\").WalletMovement>>"
  }
};
