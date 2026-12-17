import { execFileSync } from "node:child_process";
import { readdirSync,readFileSync } from "node:fs";
for (const name of readdirSync(new URL("../packages", import.meta.url))) {
  const cwd=new URL(`../packages/${name}/`,import.meta.url);
  const pkg=JSON.parse(readFileSync(new URL("package.json",cwd)));
  const [packed]=JSON.parse(execFileSync("npm",["pack","--dry-run","--json"],{cwd,encoding:"utf8",shell:process.platform==="win32",maxBuffer:8*1024*1024}));
  const files=new Set(packed.files.map(f=>f.path));
  for (const file of ["README.md","package.json","provenance.json",pkg.main,pkg.types,pkg.main+".map"]) {
    if (!file || !files.has(file.replace(/^\.\//,""))) throw Error(`${name} missing ${file}`);
  }
  if(packed.name!==pkg.name || packed.version!==pkg.version || [...files].some(f=>/\.tsbuildinfo$|(^|\/)\.env/.test(f))) throw Error("Unexpected tarball for "+name);
  console.log(packed.name,packed.version,files.size,packed.integrity);
}
