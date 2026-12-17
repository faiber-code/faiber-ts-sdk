import type { ChatApi, StudioAudioQuoteRequest, StudioAudioSubmission, StudioAudioMessages, ChatHistoryMessage } from "@faiber/faiber-chat";

export async function studioTypes(chat: ChatApi, input: StudioAudioQuoteRequest, signal: AbortSignal) {
  const quote = (await chat.operations.studioAudioQuote(input, {signal})).data.data;
  const job: StudioAudioSubmission = {...input, confirmed_cost: quote.estimated_cost};
  const run = (await chat.operations.studioCreateAudio(job,{signal})).data.data;
  const message: StudioAudioMessages = (await chat.studio.planAudioMessage("room", input, {signal})).data.data;
  const reply: ChatHistoryMessage = (await chat.studio.attachFiles(message.assistant_message.id,{attachment_ids:["upload"]},{signal})).data.data;
  await chat.operations.routesCancelPost("connector-action",{signal});
  // @ts-expect-error a quote alone is insufficient to submit a metered job
  await chat.operations.studioCreateAudio(input);
  // @ts-expect-error file links are not attachment IDs
  await chat.operations.attachAssistantFiles(reply.id,{files:["file"]});
  return run;
}
