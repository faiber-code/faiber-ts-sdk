/**
 * Generate local SDK inventories for services awaiting their first canonical
 * snapshot. This does not populate remote-baseline, semantic or wire evidence.
 * Once certified, use the normal capability discovery instead of this bootstrap.
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { archiveSourceRevision } from "./service-source-snapshots.mjs";
import { extractFamily, familyContracts } from "./family-contracts.mjs";
import { sourceIndex } from "./capability-source.mjs";

const sdk=resolve(import.meta.dirname,"..");
const target=join(sdk,"contracts/service-capabilities");
const pins=JSON.parse(readFileSync(join(sdk,"service-source-revisions.json"),"utf8"));
const manifest=JSON.parse(readFileSync(join(sdk,"service-contracts.json"),"utf8"));
const universe=JSON.parse(readFileSync(join(target,"service-universe.json"),"utf8")).services;
const digest=value=>createHash("sha256").update(value).digest("hex");
const write=process.argv.includes("--write");
let location=process.env.FAIBER_SERVICES_ROOT;
for (let base=dirname(sdk); !location && dirname(base)!==base; base=dirname(base)) {
  const dir=join(base,"Service");
  if (existsSync(join(dir,"infera-camera","src"))) location=dir;
}
assert.ok(location,"Set FAIBER_SERVICES_ROOT to your local Service directory");
const temporary=mkdtempSync(join(tmpdir(),"faiber-capabilities-"));

function inventory(name) {
  const pin = pins[name];
  assert.ok(pin && pin.directory==="infera-"+name, "Missing SDK pin for "+name);
  const service=universe[name];
  const base=join(temporary,pin.directory);
  archiveSourceRevision(join(location,pin.directory),pin.revision,base);
  const endpoints=extractFamily(name,temporary);
  assert.deepEqual(endpoints,manifest[name],name+": stale HTTP manifest");
  const source_files=readdirSync(base,{recursive:true,withFileTypes:true}).filter(item=>item.isFile()).map(item=>{
    const file=join(item.parentPath,item.name);
    return {path:relative(temporary,file),checksum:digest(readFileSync(file))};
  }).sort((a,b)=>a.path.localeCompare(b.path));
  const source_tree_checksum=digest(JSON.stringify(source_files));
  const indexed=new Map();
  for(const path of service.sources) assert.ok(existsSync(join(base,path)),name+" missing "+path);
  const operations=endpoints.map(row=>{
    const id=row.method+" "+row.path;
    const desc=familyContracts[name][name+":"+id];
    const raw=readFileSync(join(temporary,row.source),"utf8");
    if(!indexed.has(row.source)) indexed.set(row.source,sourceIndex(raw,row.source));
    const fn=indexed.get(row.source).functions.find(entry=>entry.name===row.handler);
    const line=fn?.line ?? (row.inline_handler?raw.slice(0,raw.indexOf(row.inline_handler.body)).split("\n").length:null);
    assert.ok(line, "Missing source location: "+name+" "+id);
    const source_checksum=digest(JSON.stringify({source_tree_checksum,registration:row}));
    return {
      id, registration:row, source_checksum,
      handler:{path:row.source,line,name:row.handler,signature:row.signature??row.inline_handler?.signature},
      review:{status:"pending",meaning:desc.purpose,authorization:desc.auth},
      sdk:{
        status:"requires_wire_verification",
        package:"@faiber/faiber-"+name,
        exported_operation:name[0].toUpperCase()+name.slice(1)+"Api.operations."+desc.methodName,
        query:desc.query??null, input:desc.input??null,response:desc.response,
      },
      manage:{status:"requires_workflow_verification"}
    };
  });
  const result={
    schema_version:"1.0",service:name,...service,inventory_source:"sdk",
    inventory_revision:pin.revision,sdk_source_revision:pin.revision,canonical_revision:null,
    source_tree_checksum,source_files,
    source_decision:{status:"pending",revision:pin.revision,source_tree_checksum,
      reason:"Local SDK source snapshot. Remote main and deployed compatibility have not been verified."},
    relationship_review:{status:"pending"},
    router_reconciliation:{unresolved:[],duplicates:[]},
    operations
  };
  const path=join(target,name+".json");
  const content=JSON.stringify(result,null,2)+"\n";
  if(write) {
    if(existsSync(path)) {
      const current=JSON.parse(readFileSync(path,"utf8"));
      assert.ok(!current.canonical_revision && current.source_decision?.status==="pending" &&
        current.operations.every(op=>op.review.status==="pending" && !op.sdk?.test_evidence),
        name+": refusing to replace separately reviewed capability evidence");
    }
    writeFileSync(path,content);
  } else assert.equal(readFileSync(path,"utf8"),content,name+": stale initial inventory");
  console.log(name+": "+operations.length+" source-bound SDK capability entries");
}
try {
  for (const name of Object.keys(familyContracts)) inventory(name);
} finally {
  rmSync(temporary,{recursive:true,force:true});
}
