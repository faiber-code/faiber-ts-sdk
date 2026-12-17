import { rm, readdir } from "node:fs/promises";
const packages = await readdir(new URL("../packages", import.meta.url), { withFileTypes: true });
await Promise.all(packages.filter((entry) => entry.isDirectory()).map((entry) => rm(new URL(`../packages/${entry.name}/dist`, import.meta.url), { recursive: true, force: true })));
// Some projects keep incremental build state beside tsconfig.json.
// A clean build must re-emit all files even if sources are unchanged.
await Promise.all(packages.filter(entry => entry.isDirectory()).map(entry =>
  rm(new URL(`../packages/${entry.name}/tsconfig.tsbuildinfo`, import.meta.url), { force: true })
));
