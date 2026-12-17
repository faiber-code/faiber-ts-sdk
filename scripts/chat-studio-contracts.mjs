// Native Chat bb61d3b85e43 (routes, studio_images, studio_videos, service and session_cleanup).
// Both generate handlers share a Rust type name, but differ in accepted fields and billing.
const studio = name => 'import("./studio.js").'+name;
const envelope = name => 'import("./reviewed-wire.js").ChatEnvelope<'+studio(name)+'>';
const operation = (name, action, result, purpose, input) => ({
  methodName: "studio"+name,
  typeBase: "ChatStudio"+name,
  auth: "Signed-in member with Studio enabled, chat:ai and chat:studio:"+action,
  ...(input ? {input:studio(input)} : {}),
  ...(result ? {response:envelope(result)} : {binaryDownload:true, timeout:180000}),
  purpose
});

export const studioContracts={
  "GET /studio/image-models":operation("ImageModels","read","StudioImageCatalog","List allowed models and current pricing. An unavailable model cannot be used."),
  "POST /studio/images":{...operation("CreateImage","generate","StudioImageRun","Reserve the confirmed price for one image. Preserve request_id and references for transport retries. A stale price or ambiguous request may return 409.","StudioImageRequest"),timeout:180000},
  "GET /studio/images/{id}":operation("ImageRun","read","StudioImageRun","Check an owned image job. Only a completed job has downloadable content."),
  "GET /studio/images/{id}/content":operation("ImageContent","read","StudioImageContent","Load the completed image and its MIME type as a base64 JSON result."),
  "POST /studio/images/{id}/cancel":operation("CancelImage","cancel","StudioImageRun","Request cancellation of an image job. A concurrent completion can win."),
  "GET /studio/video-models":operation("VideoModels","read","StudioVideoCatalog","List available video choices, allowed durations, reference requirements and unit prices."),
  "POST /studio/videos":operation("CreateVideo","generate","StudioVideoRun","Start a metered video request after reviewing the model price. Pass confirmed_cost for current catalog validation on supported Chat deployments. Reuse an identical request_id only for the same request.","StudioVideoRequest"),
  "GET /studio/videos/{id}":operation("VideoRun","read","StudioVideoRun","Inspect an owned video job and its settlement status."),
  "GET /studio/videos/{id}/content":operation("VideoContent","read",null,"Download the completed MP4 as bytes. Failures reject with the original Axios error."),
  "POST /studio/audio/quote":operation("AudioQuote","generate","StudioAudioQuote","Price voice, music, effects or dubbing before reserving credits. Dubbing requires an enabled project and an HTTPS source.","StudioAudioQuoteRequest"),
  "POST /studio/audio":operation("CreateAudio","generate","StudioVideoRun","Submit the confirmed quote with a stable request UUID. Insufficient credit or a changed price rejects the request.","StudioAudioSubmission"),
  "GET /studio/audio/{id}":operation("AudioRun","read","StudioVideoRun","Check progress and output format for an owned audio or dubbing request."),
  "GET /studio/audio/{id}/content":operation("AudioContent","read",null,"Get completed audio or dubbed video bytes. Use the response Content-Type to select playback."),
  "POST /conversations/{id}/studio/audio-message":{
    ...operation("PlanAudioMessage","generate","StudioAudioMessages","Create a prompt and an assistant audio plan in an accessible AI conversation. This does not submit the render.","StudioAudioQuoteRequest"),
    auth:"Signed-in member with Studio enabled, chat:write, chat:ai, chat:studio:generate and access to the assistant"
  },
  "POST /messages/{id}/attachments":{
    methodName:"attachAssistantFiles",typeBase:"ChatAttachAssistantFiles",
    purpose:"Attach 1–20 distinct, completed uploads to an active assistant reply in its original conversation. Audio plans require matching owned renders.",
    auth:"chat:write, conversation membership and session upload access",
    input:studio("AssistantMessageFiles"),
    response:'import("./reviewed-wire.js").ChatEnvelope<import("./reviewed-wire.js").ChatHistoryMessage>'
  },
  "DELETE /internal/session-artifacts/{room}":{
    methodName:"cleanupSessionArtifacts",typeBase:"ChatCleanupSessionArtifacts",response:"void",
    purpose:"Server-only cleanup of archived session conversations. A 202 response means cleanup remains pending, while 204 confirms completion.",
    auth:"Trusted Session service signature in x-infera-session-cleanup-signature. Never send this header from a browser"
  }
};
export const studioOperationContracts=Object.fromEntries(Object.entries(studioContracts).map(([route,contract])=>{
 const [verb,path]=route.split(" ");
 return ["chat:"+verb+" /api/v1"+path,contract];
}));
