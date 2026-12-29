// Reviewed against the mounted Camera routes, edge routes and Flow metadata.
export const cameraContract = {};
const type = name => 'import("./types.js").' + name;
const success = name => type("Success") + "<" + type(name) + ">";
function operation(method, path, methodName, purpose, auth, response, flags = {}) {
  const {input, query, ...options} = flags;
  cameraContract["camera:"+method+" "+path] = {
    methodName, typeBase:methodName[0].toUpperCase()+methodName.slice(1), response, purpose, auth,
    ...(input ? {input:type(input)} : {}), ...(query ? {query:type(query)} : {}), ...options
  };
}
const publicRoute = "Public service metadata.";
operation("GET","/health","health","Check service and database health. HTTP 503 indicates database failure.",publicRoute,success("CameraHealth"));
operation("GET","/api/openapi.json","openApi","Inspect the service's Flow trigger manifest and declared permissions.",publicRoute,type("CameraOpenApi"));
operation("GET","/api/v1/integration/flow","flow","Inspect the queue and enabled automation actions.",publicRoute,success("FlowCatalog"));
const root = "/api/v1/camera/";
const permission = action => "Requires IDP "+
  (action==="install"?"camera:install_all":"camera:"+action+"_own or camera:"+action+"_all")+
  " via user Bearer token or secure session cookie.";
function read(name, action, purpose, response, query) {
  operation("GET",root+name,name,purpose,name==="identity"?"Requires any camera action permission via user Bearer token or secure session cookie.":permission(action),success(response),{query});
}
read("identity","list","Get the authenticated principal, available adapters and notification capabilities.","Identity");
read("index","list","List enabled flags, names and identifiers at the current revision, without camera configuration.","Directory");
read("config","read","Fetch the full configuration, node names and current revision.","Snapshot");
read("status","monitor","Inspect each reporting node's last heartbeat and online state.","NodeStatus[]");
read("audit","audit","Read the newest 200 configuration mutations in reverse revision order.","AuditEntry[]");
read("events","events","Read observations by source, time and label. Default 30, maximum 100, newest first.","Observation[]","EventFilter");
read("alerts","alerts","Read alerts by source, time and open state. Default 50, maximum 200, newest first.","Alert[]","AlertFilter");
operation("GET",root+"preview/{id}","preview","Read the latest JPEG. HTTP 404 indicates no active preview at the current revision.",permission("view"),type("JpegResponse"),{binary:true});
operation("POST",root+"alerts/{id}/acknowledge","acknowledge","Mark an alert acknowledged. Repeating the request preserves the first actor and timestamp.",permission("acknowledge"),success("Acknowledgement"),{jsonEmpty:true});
for (const [resource, noun, action, description] of [
  ["modules","Module","install","adapter module"],
  ["models","Model","install","model definition and checksum"],
  ["sources","Source","source","node and local source alias"],
  ["pipelines","Pipeline","pipeline","ordered analysis pipeline"],
  ["rules","Rule","rule","count threshold and alert delivery rule"],
  ["layouts","Layout","layout","ordered source grid"],
]) {
  const module = resource === "modules";
  const path = root+resource+"/{id}";
  const flags = {revision:true,module};
  operation("PUT",path,module?"installModule":"save"+noun,
    (module ? "Enable an " : "Create or replace the ") + description + ". A stale revision returns HTTP 409.",
    permission(action),success("Change"),{...flags,...(module ? {jsonEmpty:true} : {input:noun})});
  operation("DELETE",path,module?"uninstallModule":"remove"+noun,
    "Remove the "+description+". Validation rejects dangling dependencies. A stale revision returns HTTP 409.",
    permission(action),success("Change"),{...flags,jsonEmpty:true});
}
const worker = "Requires the assigned node's Bearer token. Use a separate server-side FaiberClient.";
const edge = "/api/v1/edge/";
operation("GET",edge+"config","edgeConfig","Fetch only active pipelines assigned to this node.",worker,success("NodeConfig"));
operation("POST",edge+"heartbeat","edgeHeartbeat","Report worker status and backlog. HTTP 409 requests a configuration refresh.",worker,success("Change"),{input:"Heartbeat"});
operation("POST",edge+"events","edgeEvent","Submit a sample under a stable event UUID. Replays do not create extra alerts.",worker,success("EventReceipt"),{input:"Observation"});
operation("POST",edge+"preview/{id}","edgePreview","Upload a privacy-filtered JPEG up to 128 KiB for an enabled source using the capture-time revision.",worker,success("Accepted"),{input:"JpegInput",jpeg:true,revision:true});
