// The shared generator does not yet model per-request revisions or raw JPEGs.
import { readFileSync, writeFileSync } from "node:fs";
import { cameraContract } from "./contracts.mjs";

const operations = [
  "// Generated from the Camera route review by packages/camera/generate.mjs.",
  'import { ServiceApi, axios, type RawAxiosHeaders, type RequestOptions } from "@faiber/sdk-core";',
  'import type * as T from "./operations.types.js";',
  'import type { Adapter, Revision, UUID } from "./types.js";',
  "",
  "export class CameraOperations extends ServiceApi {"
];
const types = ["// Generated from the Camera route review by packages/camera/generate.mjs.", ""];
for (const [key, op] of Object.entries(cameraContract)) {
  const [method, path] = key.slice("camera:".length).split(" ");
  const { typeBase, purpose, methodName, response, auth } = op;
  const args = [];
  const docs = [];
  const properties = ["...options", 'method: "'+method+'"', 'url: `'+path.replace("{id}", "${encodeURIComponent(id)}")+'`'];
  if (path.includes("{id}")) {
    args.push(op.module ? "id: Adapter" : "id: UUID");
    const id = op.module ? "Registered adapter name" : path.includes("/preview/") ? "Source UUID" : path.includes("/alerts/") ? "Alert UUID" : "Record UUID";
    docs.push("@param id "+id+".");
  }
  if (op.input) {
    args.push("data: T."+typeBase+"Input");
    types.push("export type "+typeBase+"Input = "+op.input+";");
    docs.push("@param data "+(op.jpeg ? "Raw JPEG bytes." : "Typed JSON request."));
    properties.push("data");
  } else if (op.jsonEmpty) {
    properties.push("data: {}");
  }
  if (op.query) {
    args.push("params?: T."+typeBase+"Query");
    types.push("export type "+typeBase+"Query = "+op.query+";");
    docs.push("@param params Optional source, time, limit and operation-specific filters.");
    properties.push("params");
  }
  if (op.revision) {
    args.push("revision: Revision");
    docs.push("@param revision Snapshot revision for If-Match, including zero on the initial write.");
  }
  if (method !== "GET") {
    const enforced = ['"Content-Type": "'+(op.jpeg?"image/jpeg":"application/json")+'"'];
    if (op.revision) enforced.push('"If-Match": String(revision)');
    properties.push("headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "+enforced.join(", ")+" })");
  }
  if (op.binary) properties.push('responseType: "arraybuffer"');
  const input = op.input ? "T."+typeBase+"Input" : null;
  args.push("options?: RequestOptions"+(input?"<"+input+">":""));
  types.push("export type "+typeBase+"Response = "+response+";", "");
  const generics = "T."+typeBase+"Response"+(input?", "+input:"");
  operations.push(
    "  /**",
    "   * "+purpose,
    "   * Calls `"+method+" "+path+"` through FaiberClient. "+auth,
    ...docs.map(line=>"   * "+line),
    "   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.",
    "   * @returns The complete Axios response including "+(op.binary?"JPEG bytes":"the typed payload")+" and headers.",
    "   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.",
    "   */",
    "  "+methodName+"("+args.join(", ")+") {",
    "    return this.client.request<"+generics+">({",
    ...properties.map(property=>"      "+property+","),
    "    });",
    "  }"
  );
}
operations.push("}", "");
for (const [file, lines] of [["operations.ts", operations], ["operations.types.ts", types]]) {
  const url = new URL("./src/"+file, import.meta.url);
  const content = lines.join("\n");
  if (process.argv.includes("--check")) {
    if (readFileSync(url, "utf8") !== content) throw Error("Camera contract drift in "+file);
  } else writeFileSync(url, content);
}
