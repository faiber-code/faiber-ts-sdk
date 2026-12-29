// Exercise production registrations in disposable copies. Run with
// node --test scripts/family-contracts.test.mjs before updating source pins.
import test from "node:test";
import assert from "node:assert/strict";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { extractFamily } from "./family-contracts.mjs";
import { archiveSourceRevision } from "./service-source-snapshots.mjs";

const sdk=resolve(import.meta.dirname,"..");
const pins=JSON.parse(readFileSync(join(sdk,"service-source-revisions.json"),"utf8"));
const manifest=JSON.parse(readFileSync(join(sdk,"service-contracts.json"),"utf8"));
let root=process.env.FAIBER_SERVICES_ROOT;
for (let base=dirname(sdk); !root && dirname(base)!==base; base=dirname(base)) {
  for (const dir of ["Service","services"]) if (existsSync(join(base,dir,"infera-camera","src"))) root=join(base,dir);
}

function fixture(t, name) {
  const temp=mkdtempSync(join(tmpdir(),"faiber-drift-"));
  t.after(()=>rmSync(temp,{recursive:true,force:true}));
  const directory="infera-"+name;
  const destination=join(temp,directory), repo=join(root,directory);
  if (process.env.FAIBER_SERVICES_ROOT) {
    for(const dir of ["src","docs/"+name+"_service.yaml"]) cpSync(join(repo,dir),join(destination,dir),{recursive:true});
  } else archiveSourceRevision(repo,pins[name].revision,destination);
  assert.deepEqual(extractFamily(name,temp),manifest[name]);
  return (path, before, after, reason) => {
    const file=join(destination,"src",path+".rs");
    const content=readFileSync(file,"utf8");
    assert.ok(content.includes(before),"Missing fixture anchor "+before);
    try {
      writeFileSync(file,content.replace(before,after));
      assert.throws(()=>extractFamily(name,temp),reason);
    } finally { writeFileSync(file,content); }
  };
}

test("ERP rejects shadow mounts and unreviewed route changes",t=>{
  const mutate=fixture(t,"erp");
  mutate("auth",'&["list_own", "list_all"]','&["list_all"]',/Permission drift/);
  mutate("main",".merge(operations::routes(state))",'.merge(operations::routes(state)).nest("/new", external())',/Unreviewed nested mount/);
  mutate("operations/routes",'.route("/api/v1/erp/stock", get(stock))','.route("/new", get(stock))',/Unreviewed GET/);
});
test("Accounting checks the registrar, write discriminator and per-method grants",t=>{
  const mutate=fixture(t,"accounting");
  mutate("lib","AND ($2 OR created_by=$3) FOR UPDATE","FOR UPDATE",/Unreviewed accounting dispatch/);
  mutate("lib",'ends_with("/bounce")','ends_with("/refund")',/Unreviewed accounting dispatch/);
  mutate("routes",'"/api/v1/accounting/books", "list"','"/api/v1/accounting/books", "create"',/Permission drift/);
  mutate("routes",'("POST", "/api/v1/accounting/books", "create")','("DELETE", "/api/v1/accounting/books", "create")',/Unknown accounting registration/);
});
test("Camera detects stale mutation types, optimistic locking and binary transport",t=>{
  const mutate=fixture(t,"camera");
  mutate("auth",'actor.scope(required)?','actor.scope("list")?',/assert|false/);
  mutate("routes","upsert!(models, Model)","upsert!(models, Source)",/strictly equal/);
  mutate("routes","header::IF_MATCH","header::IF_RANGE",/IF_MATCH/);
  mutate("edge",'"image/jpeg"','"image/png"',/jpeg/);
  mutate("auth",'("GET", "config") => Some("read")','("GET", "config") => Some("list")',/Permission drift/);
});
