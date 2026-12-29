/**
 * Follow the three service-specific Axum registration patterns. We inspect
 * production mounts independently from the reviewed TypeScript descriptors.
 * A new path, registrar, handler, permission, or transport must be reviewed.
 */
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { load as yaml } from "js-yaml";
import { balancedEnd, sourceIndex } from "./capability-source.mjs";
import { maskRust, productionRust } from "./rust-source.mjs";
// A scoped generator can be used from a minimal SDK checkout containing only
// the selected package. Missing review files are fatal for every selected service.
export const familyContracts = {};
for (const name of ["erp", "accounting", "camera"]) {
  const descriptor = new URL("../packages/"+name+"/contracts.mjs",import.meta.url);
  familyContracts[name] = existsSync(descriptor) ? (await import(descriptor))[name+"Contract"] : null;
}
const compact = value => value.replace(/\s/g,"");
const strings = value => [...value.matchAll(/"([^"]+)"/g)].map(m=>m[1]);
const publicPaths = ["/health","/ready","/api/openapi.json","/api/v1/integration/flow"];

function rustSources(directory) {
  const sources = {};
  function visit(base) {
    for (const entry of readdirSync(join(directory,base),{withFileTypes:true})) {
      const file = base+"/"+entry.name;
      if (entry.isDirectory()) visit(file);
      if (entry.isFile() && file.endsWith(".rs")) {
        const text = productionRust(readFileSync(join(directory,file),"utf8"));
        sources[file] = sourceIndex(text,file);
      }
    }
  }
  visit("src");
  return sources;
}

function declaration(file, name) {
  const found = file.functions.filter(fn=>fn.name===name);
  assert.equal(found.length,1,file.path+": expected one "+name+" declaration");
  return found[0];
}

function routes(file, name) {
  const {body} = declaration(file,name);
  const masked = maskRust(body);
  const calls = [...masked.matchAll(/\.route\s*\(/g)].map(match=>{
    const start = masked.indexOf("(",match.index);
    const end = balancedEnd(masked,start,"(",")");
    assert.ok(end>start,"Unbalanced registration in "+file.path);
    return body.slice(start+1,end).trim().replace(/,\s*$/,"");
  });
  assert.equal(calls.length,[...maskRust(file.source).matchAll(/\.route\s*\(/g)].length,
    file.path+": unreviewed route factory");
  return calls;
}

function actions(service, sources) {
  const result = new Map();
  if (service==="accounting") return result;
  const file = sources["src/auth.rs"];
  const guard = declaration(file, "authorize").body;
  assert.match(guard,/validate_for_service\s*\(/);
  if (service==="erp") {
    const grants = strings(file.source.match(/const PERMISSIONS[^=]+=\s*&\[([^\]]+)\]/)[1]);
    for (const [,method,path,scope] of declaration(file,"required").body.matchAll(
      /\(\s*"(\w+)"\s*,\s*"([^"]+)"\s*\)\s*=>\s*(PERMISSIONS|&\[[^\]]+\])/g)) {
      result.set(method+" "+path,scope==="PERMISSIONS"?grants:strings(scope));
    }
    assert.ok(compact(guard).includes("required_grants.iter().any(|grant|grants.contains(grant))"));
    assert.ok(compact(guard).includes('grant.ends_with("_own")'));
    assert.ok(compact(guard).includes('grant.ends_with("_all")&&grants.contains(grant)'));
  } else {
    for (const [,methods,resources,action] of declaration(file,"action").body.matchAll(
      /\(([^,()]*"[^,()]*),([^()]+)\)\s*=>\s*Some\("(\w+)"\)/g)) {
      for (const method of strings(methods)) for (const resource of strings(resources)) {
        result.set(method+" "+resource,action==="any"?["any"]:
          action==="install"?["install_all"]:[action+"_own",action+"_all"]);
      }
    }
    const registered=strings(file.source.match(/const OWNABLE[^=]+=\s*&\[([^\]]+)\]/)[1]);
    const operations=[...new Set([...result.values()].flat().filter(a=>a.endsWith("_own")).map(a=>a.slice(0,-4)))];
    assert.deepEqual(registered.sort(),operations.sort(),"Permission drift in Camera action scopes");
    assert.ok(compact(declaration(file,"registered").body).includes('grant=="install_all"'));
    const scope=compact(declaration(file,"scope").body);
    assert.ok(scope.includes('self.grants.contains(&all)') && scope.includes('OWNABLE.contains(&action)&&self.grants.contains(&own)'));
    assert.ok(compact(guard).includes("filter(|v|registered(v))"));
    assert.ok(compact(guard).includes('ifrequired!="any"{actor.scope(required)?;'));
    assert.ok(compact(guard).includes('verb!="GET"&&verb!="HEAD"&&header(h,"content-type")'));
    assert.match(guard,/Some\("application\/json"\)/);
    const node=declaration(file,"edge").body;
    assert.match(node,/strip_prefix\("Bearer "\)/);
    assert.match(node,/insert\(Node\(/);
    assert.deepEqual(result.get("GET identity"),["any"]);
    result.set("GET identity",[...new Set([...result.values()].flat().filter(a=>a!=="any"))].sort());
  }
  return result;
}

function accountingRoutes(sources, add) {
  const lib = sources["src/lib.rs"];
  const mounted = compact(declaration(lib,"app").body);
  assert.ok(mounted.includes("for&(method,path,_)inROUTES{router=router.route(path,ifmethod==\"GET\"{get(handle)}else{post(handle)}"));
  const body = compact(declaration(lib,"handle").body);
  for (const part of ["m==method&&p==matched.as_str()", "validate_for_service(", "scopes.contains_key(action)", 'value.ends_with("_all")', 'value.ends_with("_own")',
    "AND($2ORb.created_by=$1)", "AND($2ORcreated_by=$3)FORUPDATE", "AND($2ORcreated_by=$3)FORSHARE",
    'letoperation=ifmatched.as_str().ends_with("/bounce"){"bounce"}else{action};',
    "ctx.apply(operation,&body)", "ctx.get("]) {
    assert.ok(body.includes(part),"Unreviewed accounting dispatch: "+part);
  }
  const table = sources["src/routes.rs"].source.match(/const ROUTES[^=]+=\s*&\[([^\]]+)\]/)[1];
  const tuple = /\(\s*"(GET|POST)"\s*,\s*"([^"]+)"\s*,\s*"(\w+)"\s*,?\s*\)/g;
  assert.equal(table.replace(tuple,"").replace(/[,\s]/g,""),"","Unknown accounting registration");
  const methods = sources["src/methods.rs"];
  const apply = declaration(methods,"apply").body;
  const reports = declaration(sources["src/reports.rs"],"get").body;
  for (const [,method,path,action] of table.matchAll(tuple)) {
    const fields = {};
    if (path.includes("{book}")) fields.pathParam = path.includes("{id}")?"(Uuid, Uuid)":"Uuid";
    if (method==="GET" && fields.pathParam) {
      assert.ok(reports.includes('"'+action+'"'),"Missing accounting read "+action);
      if (action!=="read") fields.query="reports::Query";
    }
    if (method==="POST") {
      let implementation;
      if (action==="create") implementation=body;
      else {
        const operation=path.endsWith("/bounce")?"bounce":action;
        const arm=apply.match(new RegExp('"'+operation+'"(?:\\s*\\|\\s*"\\w+")*\\s*=>\\s*([^]*?)(?=\\n\\s*"\\w+"\\s*(?:\\||=>)|$)'));
        assert.ok(arm,"Missing accounting write "+operation);
        const delegated=arm[1].match(/self\.(invoice|payment)\(body/);
        implementation=delegated?declaration(methods,delegated[1]).body:arm[1];
      }
      const shape=compact(implementation).match(/:(?:models::)?(\w+)=decode\((?:body|&payload\(req\)\.await\?)/);
      assert.ok(shape,"Missing accounting payload for "+action);
      fields.body=shape[1];
    }
    const grants=action==="create"?[action]:[action+"_own",action+"_all"];
    if(method==="GET" && !fields.pathParam) grants.push("create");
    add(lib,"handle",method,path,grants,fields);
  }
}

function signature(fn) {
  const fields={};
  for (const [extractor,key] of [["Json","body"],["Query","query"],["Path","pathParam"]]) {
    const value=fn.signature.split("->")[0].match(new RegExp(":\\s*"+extractor+"\\s*<([^>]+)>"));
    if(value) fields[key]=value[1];
  }
  if (/\bbytes:\s*Bytes\b/.test(fn.signature)) fields.binary=true;
  return fields;
}

export function extractFamily(service, root) {
  assert.ok(familyContracts[service],service+": missing package contract review");
  const directory="infera-"+service;
  const base=join(root,directory);
  const sources=rustSources(base);
  const main=compact(declaration(sources["src/main.rs"],"main").body);
  assert.ok(main.includes("flow::attach("), service+": missing Flow registration");
  const aclName=service+"_service.yaml";
  const acl=yaml(readFileSync(join(base,"docs",aclName),"utf8")).endpoints;
  const idp=join(root,"infera-idp/entity/config/acl",aclName);
  if (existsSync(idp)) assert.deepEqual(yaml(readFileSync(idp,"utf8")).endpoints,acl,
    service+": IDP route mirror differs from service ACL");
  const byRoute = new Map(acl.map(row=>[row.method+" /"+row.route.replace(/^\//,""), row.permissions]));
  assert.equal(byRoute.size,acl.length,"Duplicate IDP registration");
  const permissions=actions(service,sources);
  const seen=new Set(), visited=new Set(), result=[];
  function add(file,handler,method,path,grants,fields={}) {
    const key=method+" "+path;
    assert.ok(!seen.has(key), "Duplicate "+key);
    seen.add(key);
    const review=familyContracts[service][service+":"+key];
    assert.ok(review,"Unreviewed "+key);
    const node=path.startsWith("/api/v1/edge/");
    if (!node && !publicPaths.includes(path)) {
      assert.ok(grants?.length,"No action for "+key);
      grants=grants.map(g=>service+":"+g);
      assert.deepEqual([...byRoute.get(key)??[]].sort(),[...grants].sort(),"Permission drift "+key);
      byRoute.delete(key);
      if (grants.length<=3) for (const grant of grants) {
        assert.ok(review.auth.includes(grant),"SDK permission drift "+key+" "+grant);
      }
    }
    const module=file.path.slice(4,-3).replaceAll("/","::");
    const entry={method,path,module,handler,permissions:grants,source:directory+"/"+file.path,
      ...fields,responseEnvelope:fields.binaryResponse?"raw-response":path==="/ready"?"no-content":
        path==="/api/openapi.json" || path==="/health" && service!=="camera"?"raw":"api",
      multipart:false,formUrlEncoded:false};
    if (handler!=="inline") entry.signature=declaration(file,handler).signature.replace(/\s+/g," ");
    if(service==="camera") {
      assert.equal(Boolean(fields.binary),Boolean(review.jpeg),"JPEG upload drift "+key);
      assert.equal(Boolean(fields.binaryResponse),Boolean(review.binary),"JPEG download drift "+key);
      assert.equal(Boolean(fields.requiredHeaders?.includes("If-Match")),Boolean(review.revision),"Concurrency drift "+key);
      if(method!=="GET") {
        entry.requiredHeaders??=["Content-Type"];
        entry.contentType=fields.binary?"image/jpeg":"application/json";
        assert.ok(review.input||review.jsonEmpty,"Missing typed camera request "+key);
      }
    }
    assert.equal(Boolean(fields.body||fields.binary),Boolean(review.input||review.jsonEmpty&&method==="PUT"),"Request body drift "+key);
    assert.equal(Boolean(fields.query),Boolean(review.query),"Query drift "+key);
    result.push(entry);
  }

  function mount(filePath, factory, prefix="") {
    const file = sources["src/"+filePath+".rs"];
    visited.add(file.path);
    for(const call of routes(file,factory)) {
      if(service==="accounting" && call.startsWith("path,")) {
        accountingRoutes(sources,add);
        continue;
      }
      if(service==="camera" && call.startsWith("&format!")) {
        assert.equal(compact(call),'&format!("/{resource}/{{id}}"),put(save).delete(remove)');
        assert.match(declaration(file,factory).body,/for resource in RESOURCES/);
        assert.match(declaration(file,"expected").body,/h\.get\(header::IF_MATCH\)/);
        const dispatch=declaration(file,"mutate").body;
        const mutations=new Map();
        for(const [,resource,table,model] of dispatch.matchAll(/"(\w+)"\s*=>\s*upsert!\((\w+),\s*(\w+)\)/g)) {
          assert.equal(resource,table,"Camera collection mismatch");
          mutations.set(resource,model);
        }
        assert.match(dispatch,/"modules"\s*=>\s*\{\s*check\(ADAPTERS\.contains/);
        const list=sources["src/models.rs"].source.match(/const RESOURCES[^=]+=\s*\[([^\]]+)\]/)[1];
        assert.deepEqual(strings(list).sort(),[...mutations.keys(),"modules"].sort());
        for(const resource of strings(list)) {
          for (const [method,handler] of [["PUT","save"],["DELETE","remove"]]) {
            const fn=declaration(file,handler);
            assert.match(fn.body,/expected\(&h\)/);
            const path=prefix+"/"+resource+"/{id}";
            const fields={...signature(fn),requiredHeaders:["If-Match","Content-Type"]};
            if(method==="PUT" && mutations.has(resource)) {
              assert.equal(fields.body,"Value");
              fields.body=mutations.get(resource);
              assert.equal(familyContracts.camera["camera:PUT "+path]?.input,'import("./types.js").'+fields.body);
            }
            add(file,handler,method,path,permissions.get(method+" "+resource),fields);
          }
        }
        continue;
      }
      const parsed=call.match(/^"([^"]+)"\s*,\s*(get|put|post|delete|patch)\(([^]*)\)$/);
      assert.ok(parsed,"Unknown mounted registrar: "+call);
      const [,local,verb,callback]=parsed;
      const path=prefix+local, method=verb.toUpperCase();
      if(publicPaths.includes(path)) {
        assert.ok(method==="GET" && callback.includes("async") && callback.includes("|"),path);
        const line=file.source.slice(0,file.source.indexOf(callback)).split("\n").length;
        add(file,"inline",method,path,[],{inline_handler:{path:directory+"/"+file.path,
          name:path,body:callback,signature:"get(closure)",line,end_line:line+callback.split("\n").length-1}});
        continue;
      }
      const fn=declaration(file,callback);
      const fields=signature(fn);
      if (service==="camera" && callback==="preview") {
        assert.match(fn.body,/header::CONTENT_TYPE,\s*"image\/jpeg"/);
        fields.binaryResponse=true;
      }
      if (service==="camera" && callback==="upload") {
        assert.match(fn.body,/v\s*==\s*"image\/jpeg"/);
        assert.match(fn.body,/expected\(&h\)/);
        fields.requiredHeaders=["If-Match","Content-Type"];
      }
      const grants=filePath==="edge"?["node:assigned"]:
        permissions.get(method+" "+(service==="camera"?local.split("/")[1]:path));
      add(file,callback,method,path,grants,fields);
    }
  }

  mount("flow","attach");
  if(service==="erp") {
    assert.ok(main.includes(".merge(operations::routes(state))"));
    assert.match(sources["src/operations/mod.rs"].source,/pub use routes::routes/);
    assert.match(sources["src/operations/routes.rs"].source,/\.route_layer\([^;]+authorize/);
    mount("main","main");
    mount("operations/routes","routes");
  } else {
    assert.ok(main.includes("flow::attach(app("));
    mount("lib","app");
    if (service==="camera") {
      const app=compact(declaration(sources["src/lib.rs"],"app").body);
      for(const [file,prefix,auth] of [["routes","/api/v1/camera","authorize"],["edge","/api/v1/edge","edge"]]) {
        assert.ok(app.includes('.nest("'+prefix+'",'+file+'::router(&state))'),"Unreviewed camera mount");
        assert.ok(declaration(sources["src/"+file+".rs"],"router").body.includes("auth::"+auth));
        mount(file,"router",prefix);
      }
    }
  }
  const mounts=[];
  for(const file of Object.values(sources)) {
    const code=maskRust(file.source);
    assert.ok(visited.has(file.path)||!/\.route\s*\(/.test(code),"Unreviewed router: "+file.path);
    assert.ok(!/\.(?:route_service|fallback_service)\s*\(/.test(code),"Unreviewed service mount: "+file.path);
    for (const match of code.matchAll(/\.(nest|merge|nest_service)\s*\(/g)) {
      mounts.push(match[1]);
      if (match[1]==="nest_service") {
        assert.match(file.source.slice(match.index),/^\.nest_service\(\s*"\/dashboard",\s*(?:panel|ServeDir::new\("panel\/dist"\))/);
      }
    }
  }
  const apiMounts=service==="erp"?["merge"]:service==="camera"?["nest","nest"]:[];
  assert.deepEqual(mounts.sort(),[...apiMounts,"nest_service"].sort(),"Unreviewed nested mount in "+service);
  assert.equal(byRoute.size,0,"Orphan ACL entries: "+[...byRoute.keys()]);
  assert.deepEqual([...seen].map(key=>service+":"+key).sort(),Object.keys(familyContracts[service]).sort());
  return result.sort((a,b)=>a.path.localeCompare(b.path)||a.method.localeCompare(b.method));
}
