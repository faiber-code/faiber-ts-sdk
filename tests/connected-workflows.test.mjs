import { DrmApi, organizationHeaders } from "../packages/drm/dist/index.js";
import { VersionApi } from "../packages/version/dist/index.js";
import { FlowApi } from "../packages/flow/dist/index.js";
import { SocialApi } from "../packages/social/dist/index.js";
import {TaskApi} from "../packages/task/dist/index.js";
import {PaymentApi} from "../packages/payment/dist/index.js";
import {ChatApi} from "../packages/chat/dist/index.js";
import {AssetApi} from "../packages/asset/dist/index.js";
import {KnowledgeApi} from '../packages/knowledge/dist/index.js';
import { CrmApi } from '../packages/crm/dist/index.js';
import { ModulesApi } from "../packages/modules/dist/index.js";
import test from 'node:test';
import assert from 'node:assert/strict';
import {FaiberClient} from '../packages/core/dist/index.js';
import {LmsApi} from '../packages/lms/dist/index.js';
import {ReservationApi} from '../packages/reservation/dist/index.js';
import {MessengerApi} from '../packages/messenger/dist/index.js';

function setup(name, Api){
 const calls=[];
 const client=new FaiberClient(name,{authMode:'cookie',domains:{[name]:'https://test.example'},axios:{adapter:async config=>{
   calls.push(config);
   return {config,status:200,statusText:'OK',headers:{},data:{status:'success',data:[]}};
 }}});
 return {calls,api:new Api(client)};
}
test('lesson reorder is one authenticated PATCH with a complete original order',async()=>{
 const {calls,api}=setup('lms',LmsApi);
 const data={expected_ids:['a','b'],ordered_ids:['b','a']};
 assert.throws(()=>api.reorderCourseSessions('c',{...data,ordered_ids:['b','b']}),RangeError);
 assert.throws(()=>api.reorderCourseSessions('c',{...data,ordered_ids:['b','d']}),RangeError);
 await api.reorderCourseSessions('class/name',data);
 assert.equal(calls.length,1);
 assert.equal(calls[0].method,'patch');
 assert.match(calls[0].url,/courses\/class%2Fname\/sessions\/reorder$/);
 assert.deepEqual(JSON.parse(calls[0].data),data);
});
test('booking bounds and pagination reach the reservation endpoint together',async()=>{
 const {calls,api}=setup('reservation',ReservationApi);
 const params={'page[number]':1,'page[size]':50,starts_from:'2026-09-10T00:00:00Z',starts_before:'2026-09-17T00:00:00Z'};
 await api.reservations.list(params);
 assert.deepEqual(calls[0].params,params);
});
test('delivery preparation is local and preserves retry identity, parameters and schedule',async()=>{
 const {calls,api}=setup('messenger',MessengerApi);
 const draft={channel:'in_app',template_id:8,recipients:['member',' member ','','second'],params:{message:'Hey'},scheduled_at:'2030-01-01T10:00:00Z',options:{tone:'quiet'}};
 const send=api.prepareDelivery(draft,'case-1');
 assert.deepEqual(send.recipients,['member','second']);
 assert.deepEqual(send.options,{tone:'quiet',correlation_id:'case-1'});
 assert.equal(draft.recipients.length,4);
 assert.throws(()=>api.prepareDelivery({...draft,recipients:[]},'case-1'),RangeError);
 assert.throws(()=>api.prepareDelivery(draft,''),TypeError);
 assert.equal(calls.length,0);
 await api.send(send);
 assert.deepEqual(JSON.parse(calls[0].data),send);
});

import { workflowCondition, publicationCondition, mediaCondition, uploadRanges } from "../packages/drm/dist/index.js";
test("DRM revision checks bind publication to the reviewed item",()=>{
 const value={id:"a",updated_at:"2026-01-02T03:04:05.000Z",manifest_version:5};
 const time=Date.parse(value.updated_at);
 assert.deepEqual(workflowCondition(3),{"If-Match":'"3"'});
 assert.deepEqual(mediaCondition(value),{"If-Match":'"'+time+'"'});
 assert.deepEqual(publicationCondition(value,{mixed_media_id:"a",revision:3}),{"If-Match":'"3:5:'+time+'"'});
 assert.throws(()=>publicationCondition(value,{mixed_media_id:"b",revision:3}),TypeError);
 assert.throws(()=>workflowCondition(-1),RangeError);
});
test("DRM multipart planning checks short, missing and foreign receipts",()=>{
 const session={id:"a",status:"uploading",total_bytes:17,part_size:5,parts:[
  {part_number:1,session_id:"a",size_bytes:5},{part_number:2,session_id:"a",size_bytes:3},{part_number:3,session_id:"b",size_bytes:5}]};
 const rows=uploadRanges(session,{size:17});
 assert.deepEqual(rows.map(row=>row.uploaded),[true,false,false,false]);
 assert.deepEqual(rows[3],{partNumber:4,start:15,end:17,uploaded:false});
 assert.throws(()=>uploadRanges(session,{size:18}),RangeError);
});

test("the editorial index omits detail calls and review transitions carry the reviewed ETag", async () => {
    const {calls,api}=setup("modules",ModulesApi);
    await api.editorialIndex({unresolved:true,page_size:10});
    assert.equal(calls.length,1);
    assert.deepEqual(calls[0].params,{unresolved:true,page_size:10});
    const note={request_id:"note",revision:4,body:"Check the examples."};
    await api.addReviewNote("a/b",note);
    assert.ok(calls[1].url.endsWith("/content/a%2Fb/notes"));
    assert.deepEqual(JSON.parse(calls[1].data),note);
    await api.reviewNotes("a/b",100);
    assert.equal(calls[2].params.offset,100);
    await api.resolveReviewNote("a/b","note",true);
    assert.equal(calls[3].method,"patch");
    await api.setContentReview("a/b","version",true);
    await api.withdrawContent("a/b","next");
    assert.equal(calls[4].headers.get("If-Match"),"version");
    assert.equal(calls[5].headers.get("If-Match"),"next");
});

test("reviewed fulfillment preserves entity tags and retry keys",async()=>{
 const {calls,api}=setup("modules",ModulesApi);
 assert.throws(()=>api.updateReviewedOrder("x",3,"*"),TypeError);
 await api.updateReviewedOrder("x/a",1,"abc");
 const body={request_id:"key1",stage:"dispatched",carrier:"Post",tracking:"004"};
 await api.fulfillOrder("x/a",body,'"def"');
 assert.deepEqual(calls.map(c=>[c.method,c.url,c.headers.get("If-Match")]),[
   ["patch","/api/v1/shop/orders/x%2Fa",'"abc"'],
   ["post","/api/v1/shop/orders/x%2Fa/fulfillment",'"def"']
 ]);
 assert.deepEqual(JSON.parse(calls[1].data),body);
});
test("transfers review both balances and keep reservations intact",async()=>{
 const {calls,api}=setup("modules",ModulesApi);
 const command={request_id:"key2",source:{id:"a",quantity:7,reserved:3},destination:{id:"b",quantity:0,reserved:0},quantity:4,reason:"Move"};
 assert.throws(()=>api.transferStock({...command,quantity:5}),RangeError);
 await api.transferStock(command);
 await api.adjustStock({request_id:"key3",reviewed:command.destination,warehouse_id:"b",variant_id:"v",type:"ADJUST",quantity:0,reason:"Count"});
 assert.equal(calls[0].url,"/api/v1/inventory/transfers");
 assert.deepEqual(JSON.parse(calls[0].data),command);
 assert.equal(JSON.parse(calls[1].data).quantity,0);
});

test("submission inbox defaults to metadata and reviews one exact revision",async()=>{
 const {calls,api}=setup("modules",ModulesApi);
 await api.submissionIndex({page_number:2,status:0});
 await api.submission("team/test");
 const decision={request_id:"key4",status:1,expected_revision:0,note:"Responded"};
 await api.reviewSubmission("team/test",decision);
 assert.equal(calls[0].params.include_contacts,undefined);
 assert.equal(calls[1].url,"/api/v1/manage/submissions/team%2Ftest");
 assert.deepEqual(JSON.parse(calls[2].data),decision);
});

test('CRM parent filters survive cursor pagination and activity/reminder writes are atomic',async()=>{
 const {calls,api}=setup('crm',CrmApi);
 const cursor={lead_id:'abc',limit:100,cursor:'last'};
 await api.listActivities(cursor);
 await api.listTasks({deal_id:'def',limit:20});
 assert.deepEqual(calls.map(c=>c.params),[cursor,{deal_id:'def',limit:20}]);
 const data={activity:{lead_id:'abc',activity_type:'note',subject:'Pricing'},reminder:{lead_id:'abc',title:'Follow up'}};
 await api.createActivityWithReminder(data,{headers:{'Idempotency-Key':'single-write'}});
 assert.equal(calls.length,3);
 assert.deepEqual(JSON.parse(calls[2].data),data);
 assert.equal(calls[2].headers.get('Idempotency-Key'),'single-write');
});

test('message preview, schedule, history and cancellation use independent requests',async()=>{
 const {calls,api}=setup('messenger',MessengerApi);
 const draft={name:'Afternoon',channel:'email',subject:'Event',body:'The clock',recipients:[{target:'nobody@example.test'}]};
 await api.campaigns.preview(draft);
 assert.equal(calls.length,1);
 const confirmation={draft,review:'confirmed-snapshot',request_id:'retry-safe',recipient_consent_confirmed:true};
 assert.throws(()=>api.campaigns.send({...confirmation,recipient_consent_confirmed:false}),TypeError);
 await api.campaigns.send(confirmation);
 await api.campaigns.list({channel:'email',page:2,size:25});
 await api.campaigns.show('space/name');
 await api.campaigns.cancel('space/name',{expected_recipients:1});
 assert.deepEqual(calls.map(c=>[c.method,c.url.split('/api/v1/').pop()]),[
 ['post','campaigns/preview'],['post','campaigns'],['get','campaigns'],['get','campaigns/space%2Fname'],['post','campaigns/space%2Fname/cancel']]);
 assert.deepEqual(JSON.parse(calls[1].data),confirmation);
 assert.equal(calls[2].params.page,2);
});

test('messenger reporting preserves each local date edge as an absolute timestamp',async()=>{
 const {calls,api}=setup('messenger',MessengerApi);
 const edges=['2026-03-20T00:00:00+03:30','2026-03-21T00:00:00+03:30'];
 assert.throws(()=>api.notificationStatistics([...edges].reverse()),RangeError);
 await api.notificationStatistics(edges);
 assert.equal(calls.length,1);
 assert.equal(calls[0].params.edges,'2026-03-19T20:30:00.000Z,2026-03-20T20:30:00.000Z');
});

test("knowledge relationships preserve direction, optimistic version and reviewed deletion",async()=>{
 const {calls,api}=setup("knowledge",KnowledgeApi);
 await api.editorMap("base/one");
 const input={from_item_id:"before",to_item_id:"after",edge_type:"requires"};
 assert.throws(()=>api.createEdge("base",{...input,to_item_id:"before"}),RangeError);
 assert.throws(()=>api.updateReviewedEdge("link",{expected_version:0}),RangeError);
 assert.throws(()=>api.deleteReviewedEdge("link",NaN),RangeError);
 await api.createEdge("base",input);
 await api.updateReviewedEdge("link",{status:"active",expected_version:1});
 await api.deleteReviewedEdge("link/one",2,{headers:{"X-Request-ID":"command"}});
 assert.match(calls[0].url,/knowledge-bases\/base%2Fone\/map$/);
 assert.equal(calls.length,4);
 assert.deepEqual(JSON.parse(calls[1].data),input);
 assert.deepEqual(JSON.parse(calls[2].data),{status:"active",expected_version:1});
 assert.match(calls[3].url,/edges\/link%2Fone$/);
 assert.equal(calls[3].headers.get("If-Match"),'"2"');
 assert.equal(calls[3].headers.get("X-Request-ID"),"command");
});

test("club operations scope filters and keep secrets out of the URL",async()=>{
 const {calls,api}=setup("asset",AssetApi);
 const tag="a".repeat(64);
 assert.throws(()=>api.club.archive("assets","bad","*"),RangeError);
 assert.throws(()=>api.club.statistics(["2026-03-19","2026-03-20"]),RangeError);
 await api.club.members({page_number:2,min_xp:"25",max_xp:100});
 await api.club.update("ranks","one/name",tag,{min_xp:"10"});
 await api.club.archive("actions","one",tag);
 await api.club.rotateGift("gift/2",4);
 await api.club.redeem("private_code");
 assert.deepEqual(calls[0].params,{page_number:2,min_xp:"25",max_xp:100});
 assert.match(calls[1].url,/ranks\/one%2Fname$/);
 assert.equal(calls[1].headers.get("If-Match"),'"'+tag+'"');
 assert.equal(calls[2].headers.get("If-Match"),'"'+tag+'"');
 assert.equal(calls[3].method,"post");assert.deepEqual(JSON.parse(calls[3].data),{expected_revision:4});
 assert.deepEqual(JSON.parse(calls[4].data),{code:"private_code"});
 assert.ok(!calls[4].url.includes("private_code"));
});

import {IdpApi} from '../packages/idp/dist/index.js';
test('IDP label lookups are bounded and deduplicated before transport',async()=>{
 const {calls,api}=setup('idp',IdpApi);
 const id='423899f9-617e-44ba-ae83-78dc10f6afda';
 for(const value of [[],[id+','],['00000000-0000-0000-0000-000000000000'],new Array(101).fill(id)])assert.throws(()=>api.users.labels(value),RangeError);
 await api.users.labels([id.toUpperCase(),id]);
 assert.equal(calls.length,1);
 assert.equal(calls[0].method,'get');
 assert.equal(calls[0].url,'/api/v1/users/labels');
 assert.deepEqual(calls[0].params,{ids:id});
});

import {SessionApi} from '../packages/session/dist/index.js';
test('operator room snapshots never use admission routes and conditional plans retain request IDs',async()=>{
 const {calls,api}=setup('session',SessionApi);
 const data={request_id:'local-request',name:'Demo',starts_at:'2026-03-19T13:30:00+03:30',capacity:8};
 assert.throws(()=>api.control.remove('id','*','retry'),RangeError);
 await api.control.list({stage:'live',page_number:2});
 await api.control.detail('r/a',{participant_page:3});
 await api.control.schedule({...data,manifest_version:5,drm_mixed_media_id:'class'});
 await api.control.revise('r/a','45',data);
 await api.control.remove('r/a','46','retry');
 await api.control.mute('r/a','u/a',true);
 assert.deepEqual(calls.map(c=>c.method),['get','get','post','patch','delete','put']);
 assert.ok(calls.slice(0,5).every(c=>c.url.endsWith('/operations')));
 assert.equal(calls[0].params.stage,'live');
 assert.ok(calls[1].url.includes('/r%2Fa/operations'));
 assert.equal(JSON.parse(calls[2].data).manifest_version,5);
 assert.equal(JSON.parse(calls[3].data).request_id,data.request_id);
 assert.equal(calls[3].headers.get('If-Match'),'"45"');
 assert.equal(calls[4].headers.get('If-Match'),'"46"');
 assert.equal(calls[4].params.request_id,'retry');
 assert.ok(calls[5].url.endsWith('/rooms/r%2Fa/participants/u%2Fa/mute'));
 assert.deepEqual(JSON.parse(calls[5].data),{muted:true});
});
import {StateApi} from "../packages/state/dist/index.js";
test("State scopes world changes, portal membership, match visibility and game prices", async()=>{
 const {calls,api}=setup("state",StateApi);
 const grant=api.control, revision="a".repeat(64);
 const room={name:"Forum",access:{mode:"invite_only",allowed_users:["u1"]},instance:{key:"home",kind:"venue",spawn:[0,0,1]}};
 await grant.list();
 await grant.world("a/b");
 await api.createRoom("a/b",room);
 await grant.room("i");
 await grant.reviseRoom("i",revision,{status:"paused"});
 await grant.reviseWorld("s",revision,{name:"Waves"});
 await grant.removeRoom("i",revision);
 await grant.removeWorld("s",revision);
 await grant.sessions({from:"2026-03-01T00:00:00Z",paid:false});
 await grant.session("match/1");
 await grant.events("match/1",{kind:"answer"});
 await grant.statistics(["2026-03-01T00:00:00Z","2026-03-02T00:00:00Z"],"island");
 await grant.entries();
 await grant.changeEntry("alpha/beta","314",{entryCoins:0,enabled:true,burnPercent:23.1});
 await grant.joinRoom("i",{user_id:"u1",resume:true});
 await grant.leaveRoom("i",{player_id:"p",ticket:"test"});
 assert.match(calls[1].url,/world-operations\/a%2Fb$/);
 assert.deepEqual(JSON.parse(calls[2].data),room);
 for (const call of calls.slice(4,8))assert.equal(call.headers.get("If-Match"),'"'+revision+'"');
 assert.equal(calls[8].params.paid,false);
 assert.match(calls[10].url,/sessions\/match%2F1\/events$/);
 assert.equal(calls[10].params.kind,"answer");
 assert.equal(calls[11].params.edges,"2026-03-01T00:00:00Z,2026-03-02T00:00:00Z");
 assert.equal(calls[11].params.game_id,"island");
 assert.match(calls[13].url,/worlds\/alpha%2Fbeta\/economy$/);
 assert.equal(calls[13].headers.get("If-Match"),'"314"');
 assert.equal(JSON.parse(calls[14].data).resume,true);
 assert.match(calls[15].url,/rooms\/i\/leave$/);
 assert.throws(()=>grant.changeEntry("alpha","*",{}),RangeError);
 assert.throws(()=>grant.removeRoom("i","314"),RangeError);
});

import {ProfileApi} from "../packages/profile/dist/index.js";
test("location lookup batches selected names and narrows a search to a province",async()=>{
 const {calls,api}=setup("profile",ProfileApi);
 const controller=new AbortController();
 await api.regions({level:"city",q:"تهران",page:3,province_id:"a",ids:["x","y"]},{signal:controller.signal});
 assert.equal(calls.length,1);
 assert.equal(calls[0].method,"get");
 assert.match(calls[0].url,/api\/v1\/regions$/);
 assert.equal(calls[0].params.ids,"x,y");
 assert.equal(calls[0].params.q,"تهران");
 assert.equal(calls[0].params.province_id,"a");
 assert.equal(calls[0].signal,controller.signal);
 for (const ids of [[],["a,b"],Array(61).fill("a")]) assert.throws(()=>api.regions({level:"country",ids}),RangeError);
});
test("operator addresses keep postal codes as text and bind changes to a reviewed identity record",async()=>{
 const {calls,api}=setup("profile",ProfileApi);
 const book=api.addressBook;
 const revision="6452".repeat(16);
 const controller=new AbortController();
 await book.list("u/1",{page:2,per_page:12});
 await book.get("u/1","a/b",{signal:controller.signal});
 await book.create("u/1",{title:"دفتر",postal_code:"۰۰۰۱۲"});
 await book.update("u/1","a/b",revision,{city:null},{headers:{"X-Request-ID":"qa"}});
 await book.remove("u/1","a/b",revision);
 assert.throws(()=>book.update("u","a","*",{city:"a"}),RangeError);
 assert.throws(()=>book.remove("u","a",""),RangeError);
 assert.deepEqual(calls.map(c=>c.method),["get","get","post","patch","delete"]);
 assert.match(calls[0].url,/profile\/u%2F1\/addresses$/);
 assert.equal(calls[0].params.page,2);
 assert.equal(calls[1].signal,controller.signal);
 for(const call of [calls[1],calls[3],calls[4]]) assert.match(call.url,/addresses\/a%2Fb$/);
 assert.equal(JSON.parse(calls[2].data).postal_code,"۰۰۰۱۲");
 assert.deepEqual(JSON.parse(calls[3].data),{city:null});
 assert.equal(calls[3].headers.get("X-Request-ID"),"qa");
 for(const call of calls.slice(3))assert.equal(call.headers.get("If-Match"),'"'+revision+'"');
});

test("scoped directory projections and reporting preserve intervals and role target",async()=>{
 const {api,calls}=setup("idp",IdpApi);
 const edges=["2026-03-20T03:30:00+03:30","2026-03-21T03:30:00+03:30"];
 await api.users.roster({page:2,status:"enabled",created_before:edges[1]});
 await api.users.list({has_session:false,created_from:edges[0]});
 await api.users.insights(edges);
 await api.users.roleOptions("id/2");
 assert.match(calls[0].url,/users\/roster$/);
 assert.equal(calls[0].params.created_before,edges[1]);
 assert.equal(calls[1].params.has_session,false);
 assert.equal(calls[1].params.created_from,edges[0]);
 assert.equal(calls[2].params.edges,edges.join(","));
 assert.match(calls[3].url,/id%2F2\/role-options$/);
 for(const invalid of [[],edges.slice().reverse(),[edges[0],edges[0]],["2020-03-02","2020-03-03"]])assert.throws(()=>api.users.insights(invalid),RangeError);
});

test("reviewed contact patches only send changes and carry an opaque precondition",async()=>{
 const {api,calls}=setup("idp",IdpApi);
 await api.users.create({email:"original@qa.example",display_name:"Sample"});
 await api.users.updateReviewed("x/y","2".repeat(64),{phone:null,display_name:"Edited"},{headers:{"X-Request-ID":"test"}});
 assert.match(calls[1].url,/users\/x%2Fy$/);
 assert.equal(calls[1].method,"patch");
 assert.deepEqual(JSON.parse(calls[1].data),{phone:null,display_name:"Edited"});
 assert.equal(calls[1].headers.get("if-match"),'"'+"2".repeat(64)+'"');
 assert.equal(calls[1].headers.get("x-request-id"),"test");
 assert.throws(()=>api.users.updateReviewed("x","old",{phone:null}),RangeError);
 assert.equal(calls.length,2);
});

test("localized profile edits can clear a single language and preserve the other",async()=>{
 const {api,calls}=setup("profile",ProfileApi);
 const tag="f".repeat(64),changes={first_name:{fa:null},job:"Training"};
 await api.updateNames("target/id",tag,changes);
 assert.equal(calls[0].method,"patch");
 assert.equal(calls[0].headers.get("if-match"),'"'+tag+'"');
 assert.match(calls[0].url,/profile\/target%2Fid$/);
 assert.deepEqual(JSON.parse(calls[0].data),changes);
 assert.throws(()=>api.updateNames("target",tag,{email:"test@qa.example"}),RangeError);
 assert.throws(()=>api.updateNames("target","",changes),RangeError);
});

test("unused role deletion and audience scope use independent preconditions",async()=>{
 const {api,calls}=setup("idp",IdpApi);
 await api.visibility.saveRoleScope("test/role",{revision:3,target_role_ids:[]});
 await api.visibility.saveRoleScope("test/role",{revision:4,target_role_ids:null});
 await api.roles.deleteReviewed("test/role","d".repeat(64));
 assert.deepEqual(JSON.parse(calls[0].data),{revision:3,target_role_ids:[]});
 assert.deepEqual(JSON.parse(calls[1].data),{revision:4,target_role_ids:null});
 assert.match(calls[2].url,/acl\/roles\/test%2Frole$/);
 assert.equal(calls[2].method,"delete");
 assert.equal(calls[2].headers.get("If-Match"),'"'+"d".repeat(64)+'"');
 assert.throws(()=>api.roles.deleteReviewed("role","*"),RangeError);
});

test("reviewed deletion and status changes keep independent proofs",async()=>{
 const {api,calls}=setup("idp",IdpApi);
 assert.throws(()=>api.users.deleteReviewed("a","*"),RangeError);
 assert.throws(()=>api.setStatusReviewed("a","",{enabled:true}),RangeError);
 await api.setStatusReviewed("a/b","a".repeat(64),{enabled:false});
 await api.users.deleteReviewed("a/b","b".repeat(64),{headers:{"X-Request-ID":"command"}});
 assert.match(calls[0].url,/users\/a%2Fb\/status$/);
 assert.equal(calls[0].method,"patch");
 assert.deepEqual(JSON.parse(calls[0].data),{enabled:false});
 assert.equal(calls[0].headers.get("if-match"),'"'+"a".repeat(64)+'"');
 assert.match(calls[1].url,/users\/a%2Fb$/);
 assert.equal(calls[1].method,"delete");
 assert.equal(calls[1].headers.get("if-match"),'"'+"b".repeat(64)+'"');
 assert.equal(calls[1].headers.get("x-request-id"),"command");
});

test("personal inbox separates labels, private search, transcript cursors and reports",async()=>{
 const {api,calls}=setup("chat",ChatApi);
 await api.personal.listInbox({unread:true,kind:"group",limit:12});
 const input={q:"exact %",participant_id:"user",cursor:"key"};
 const controller=new AbortController();
 await api.personal.searchInbox(input,{signal:controller.signal});
 const edges=["2026-02-01T00:00:00+03:30","2026-03-01T00:00:00+03:30"];
 await api.personal.inboxInsights(edges);
 assert.match(calls[0].url,/\/me\/inbox$/);
 assert.equal(calls[0].params.unread,true);
 assert.match(calls[1].url,/\/me\/inbox\/search$/);
 assert.equal(calls[1].method,"post");
 assert.deepEqual(JSON.parse(calls[1].data),input);
 assert.equal(calls[1].signal,controller.signal);
 assert.equal(calls[2].params.edges,edges.join(","));
 await api.personal.inboxActivity({limit:8});
 assert.deepEqual(JSON.parse(calls[3].data),{limit:8,summary:true});
 assert.throws(()=>api.personal.inboxInsights(edges.slice().reverse()),RangeError);
 assert.throws(()=>api.personal.inboxInsights(["2026-01-02","2026-03-02"]),RangeError);
});

test("chat reviews bind to the exact message and preserve original shape",async()=>{
 const {api,calls}=setup("chat",ChatApi);
 const tag="c".repeat(64),payload={content:{text:"Hello",lang:"en"}};
 await api.editReviewedMessage("id/abc",tag,payload);
 await api.deleteReviewedOwnMessage("id/abc",tag);
 assert.equal(calls[0].method,"put");
 assert.deepEqual(JSON.parse(calls[0].data),payload);
 assert.equal(calls[1].method,"delete");
 assert.match(calls[1].url,/messages\/id%2Fabc\/own$/);
 assert.equal(calls[0].headers.get("if-match"),'"'+tag+'"');
 assert.equal(calls[1].headers.get("if-match"),'"'+tag+'"');
 assert.throws(()=>api.deleteReviewedOwnMessage("x","*"),RangeError);
});

test("payment filters remain in the request body and each decision uses a reviewed revision",async()=>{
 const {api,calls}=setup("payment",PaymentApi);
 const tag="c".repeat(64),edges=["2026-03-01T00:00:00+03:30","2026-04-01T00:00:00+03:30"];
 const ctrl=new AbortController();
 const filters={q:"order sample",minimum:20};
 await api.management.queue(filters);
 await api.management.statistics(edges,{gateway_id:7});
 await api.management.detail("one/two");
 await api.management.verify("one",tag);
 await api.management.reject("one",tag);
 await api.management.createGateway({name:"Example",provider:"zarinpal"});
 await api.management.updateGateway(7,tag,{priority:2},{signal:ctrl.signal});
 await api.management.removeGateway(7,tag);
 assert.ok(calls[0].url.endsWith("/transactions/queue"));
 assert.deepEqual(JSON.parse(calls[0].data),filters);
 assert.deepEqual(calls[1].params,{edges:edges.join(","),gateway_id:7});
 assert.ok(calls[2].url.endsWith("/one%2Ftwo/detail"));
 assert.ok(calls[3].url.endsWith("/verify"));
 assert.ok(calls[4].url.endsWith("/reject"));
 for(const i of [3,4,6,7])assert.equal(calls[i].headers["If-Match"],'"'+tag+'"');
 assert.equal(calls[5].headers["If-None-Match"],"*");
 assert.equal(calls[6].signal,ctrl.signal);
 assert.equal(calls[7].method,"delete");
 assert.throws(()=>api.management.statistics([...edges].reverse()),RangeError);
 assert.throws(()=>api.management.reject("one","*"),TypeError);
});

test("connection setup offers a paused create, conditional changes and independent read-only inspections",async()=>{
 const {api,calls}=setup("messenger", MessengerApi);
 const tag="c".repeat(64),data={name:"Email",channel:"email",provider:"smtp",options:{host:"smtp.example.org",port:587,from_email:"sender@example.org"}};
 await api.connections.create(data);
 await api.connections.inspect(17);
 await api.connections.update(17,tag,{priority:50});
 await api.connections.remove(17,tag);
 assert.ok(calls[0].url.endsWith("/services/paused"));
 assert.equal(JSON.parse(calls[0].data).enabled,false);
 assert.equal(calls[0].headers.get("If-None-Match"),"*");
 assert.ok(calls[1].url.endsWith("/services/setup-check"));
 assert.deepEqual(calls[1].params,{id:17});
 assert.deepEqual(JSON.parse(calls[2].data),{priority:50});
 for(const i of [2,3])assert.equal(calls[i].headers.get("if-match"),'"'+tag+'"');
 assert.equal(calls[3].method,"delete");
 assert.throws(()=>api.connections.update(17,"*",{enabled:true}),TypeError);
 assert.throws(()=>api.connections.inspect(-1),RangeError);
 const pay=setup("payment", PaymentApi);
 await pay.api.management.inspectGateway(12);
 assert.ok(pay.calls[0].url.endsWith("/gateways/setup-check"));
 assert.deepEqual(pay.calls[0].params,{id:12});
 const rooms=setup("session",SessionApi);
 await rooms.api.control.inspectConnection();
 assert.ok(rooms.calls[0].url.endsWith("/config/livekit/setup-check"));
 assert.equal(rooms.calls[0].method,"post");
});

test("site drafts, publication and restoration are distinct and never use the public path to write",async()=>{
 const {api,calls}=setup("modules",ModulesApi);
 const tag="cbbb0460-1fad-469e-8952-49e64ff761d1";
 const body={details:{title:"Example",origin:"https://site.example.com"},seal_progress:"preparing"};
 await api.site.read();
 await api.site.save(tag,body);
 await api.site.publish(tag,{confirm_origin:body.details.origin});
 await api.site.withdraw(tag);
 await api.site.history(21);
 await api.site.version(7);
 await api.site.restore(tag,7);
 await api.site.publicProfile();
 for(const i of [1,2,3,6])assert.equal(calls[i].headers.get("if-match"),'"'+tag+'"');
 assert.equal(calls[1].method,"put");
 assert.deepEqual(JSON.parse(calls[1].data),body);
 assert.ok(calls[2].url.endsWith("/site/publish"));
 assert.ok(calls[3].url.endsWith("/site/withdraw"));
 assert.equal(calls[4].params.before,21);
 assert.ok(calls[5].url.endsWith("/revisions/7"));
 assert.ok(calls[6].url.endsWith("/revisions/7/restore"));
 assert.ok(calls[7].url.endsWith("/public/site"));
 assert.equal(calls[7].method,"get");
 assert.throws(()=>api.site.restore("*",7),TypeError);
 assert.throws(()=>api.site.version(0),RangeError);
});
test("search appearance keeps the metadata revision separate from the page and its current links",async()=>{
 const {api,calls}=setup("modules",ModulesApi),seo=api.searchAppearance;
 const page="db353cab-6ee3-4307-bae1-bcdec84839db";
 const id="a248c2cc-87af-4f4d-b824-1c73a8ba9a4c",a="d".repeat(64),b="e".repeat(64);
 const input={id,meta_title:"Page",meta_description:"Description",meta_keyword:"",meta_url:"/new",meta_ld:null};
 await seo.audit({scope:"product",issue:"duplicate_url",active:false,page:3,search:"%_"});
 await seo.page("product",page);
 await seo.entry(id);
 await seo.create(input);
 await seo.revise(input,a);
 await seo.link("product",page,b,{id,revision:a,other:"ignored"});
 await seo.replace("product",page,b,{id,revision:a});
 await seo.unlink("product",page,b);
 await seo.remove(id,a);
 assert.deepEqual(calls.map(c=>c.method),["get","get","get","post","patch","post","put","delete","delete"]);
 assert.equal(calls[0].params.issue,"duplicate_url");
 assert.equal(calls[0].params.active,false);
 assert.equal(calls[0].params.search,"%_");
 assert.ok(calls[2].url.endsWith("/library/"+id));
 for(const i of [4,8])assert.equal(calls[i].headers.get("if-match"),'"'+a+'"');
 for(const i of [5,6,7]){
   assert.ok(calls[i].url.endsWith("/product/"+page+"/link"));
   assert.equal(calls[i].headers.get("if-match"),'"'+b+'"');
 }
 assert.deepEqual(JSON.parse(calls[5].data),{id,revision:a});
 assert.throws(()=>seo.remove(id,"*"),TypeError);
 assert.throws(()=>seo.link("tag",page,b,{id,revision:a}),TypeError);
 assert.throws(()=>seo.replace("product",page,b,{id,revision:"stale"}),TypeError);
 assert.throws(()=>seo.page("post",".."),TypeError);
});

test("module reports keep order filters out of URLs and public queues, with exact boundaries", async()=>{
 const {api,calls}=setup("modules",ModulesApi), reports=api.reports;
 const edges=["2026-03-20T20:30:00Z","2026-03-22T00:00:00+03:30"];
 await reports.activity("orders",edges);
 await reports.stockSummary(0);
 await reports.listOrders({page:2,search:"private",buyer:"not allowed"});
 await reports.searchOrders({stage:"packed",buyer:"local",search:"private",payment:"paid"});
 await reports.orderActivity({per_page:50,buyer:"not allowed"});
 await reports.stockIndex({level:"low",page:5,matrix:true,warehouse_page:2});
 assert.deepEqual(calls.map(c=>c.method),["get","get","get","post","post","post"]);
 assert.equal(calls[0].params.edges,edges.join(","));
 assert.equal(calls[1].params.threshold,0);
 assert.equal(calls[2].params.page,2);
 assert.ok(!("search" in calls[2].params)&&!("buyer" in calls[2].params));
 assert.ok(calls[3].url.endsWith("/manage/order-queue"));
 assert.deepEqual(JSON.parse(calls[3].data),{stage:"packed",buyer:"local",search:"private",payment:"paid"});
 assert.deepEqual(JSON.parse(calls[4].data),{per_page:50,summary:true});
 assert.equal(JSON.parse(calls[5].data).warehouse_page,2);
 assert.throws(()=>reports.activity("orders",[...edges].reverse()),RangeError);
 assert.throws(()=>reports.activity("../orders",edges),TypeError);
 assert.throws(()=>reports.stockSummary(-1),RangeError);
});

test("the asset statement sends exact calendar boundaries without member or transaction lookups", async()=>{
 const {api,calls}=setup("asset",AssetApi);
 const edges=["2026-03-20T20:30:00Z","2026-03-22T00:00:00+03:30","2026-03-22T20:30:00Z"];
 await api.ledgerReport(edges);
 assert.equal(calls[0].method,"get");
 assert.ok(calls[0].url.endsWith("/dashboard/ledger"));
 assert.equal(calls[0].params.edges,edges.join(","));
 assert.throws(()=>api.ledgerReport(edges.slice(1)),RangeError);
 assert.throws(()=>api.ledgerReport([...edges].reverse()),RangeError);
 assert.equal(calls.length,1);
});

test("Delivery scopes use explicit paths and do not put contacts in query strings",async()=>{
 const {calls,api}=setup("messenger",MessengerApi);
 const input={q:"private@example.test",campaign_id:"8a77c161-5567-4e20-8111-fb2cb649b780",channel:"email",state:"sent",page:1};
 await api.history.list(input);
 assert.equal(calls[0].method,"get");
 assert.match(calls[0].url,/\/api\/v1\/deliveries$/);
 assert.equal(calls[0].params.channel,"email");
 assert.ok(!("q" in calls[0].params)&&!("campaign_id" in calls[0].params));
 await api.history.search(input);
 assert.equal(calls[1].method,"post");
 assert.match(calls[1].url,/\/deliveries\/search$/);
 assert.deepEqual(JSON.parse(calls[1].data),input);
 assert.throws(()=>api.history.show("1/other"),RangeError);
 await api.history.show("9007199254740993");
 assert.match(calls[2].url,/\/deliveries\/9007199254740993$/);
 await api.smsDelivery("9007199254740993","7");
 assert.match(calls[3].url,/\/notifications\/9007199254740993\/sms-deliveries\/7$/);
});

test("Templates share the reviewed version across channel changes",async()=>{
 const {calls,api}=setup("messenger",MessengerApi);
 const tag="c".repeat(64),v=api.library;
 const content={channel:"email",text:"Welcome {name}",options:{subject:"Welcome"}};
 await v.list();
 await v.catalog();
 await v.create({template:{name:"welcome",fa_name:"سلام"},content});
 await v.review(90);
 assert.throws(()=>v.add(90,"old",content),TypeError);
 assert.throws(()=>v.review(-1),RangeError);
 await v.revise(90,tag,{channel_id:null});
 await v.add(90,tag,content);
 await v.edit(91,tag,{text:"Hi {name}"});
 await v.removeVariant(91,tag);
 await v.remove(90,tag);
 assert.deepEqual(calls.map(c=>[c.method,c.url.split("/api/v1/")[1]]),[
 ["get","template-directory"],["post","template-directory"],["post","templates/with-content"],["get","templates/90/review"],
 ["patch","templates/90"],["post","templates/90/contents"],["patch","templates/contents/91"],["delete","templates/contents/91"],["delete","templates/90"]
 ]);
 for(const call of calls.slice(4))assert.equal(call.headers.get("If-Match"),'"'+tag+'"');
});

test("CRM reports use the same local boundaries as scoped sales drill-downs",async()=>{
 const {calls,api}=setup("crm",CrmApi);
 const edges=["2026-07-14T20:30:00Z","2026-07-15T20:30:00Z"];
 await api.salesInsights(edges,"mine");
 assert.equal(calls[0].url,"/api/v1/sales-insights");
 assert.deepEqual(calls[0].params,{edges:edges.join(","),scope:"mine"});
 const filters=[
  {company_id:"co",created_from:edges[0],created_before:edges[1]},
  {contact_id:"ct",closed_from:edges[0],closed_before:edges[1],status:"won"},
  {owner_user_id:"me",due:"unscheduled"},
  {company_id:"co",status:"do_not_contact"}
 ];
 await api.listLeads(filters[0]);await api.listDeals(filters[1]);await api.listTasks(filters[2]);await api.listContacts(filters[3]);
 assert.deepEqual(calls.slice(1).map(c=>c.params),filters);
});

test("CRM directory separates names, private search, explicit clears and reversible archives",async()=>{
 const {calls,api}=setup("crm",CrmApi);
 await api.directory.labels("contacts",{q:"Name",page:1,profile_id:"private",archived:true});
 await api.directory.contacts({q:"private@example.org",company_id:"co",status:"do_not_contact"});
 await api.directory.companies({archived:true});
 await api.directory.archive("contacts","person",{version:3,archived:false},"restore-request");
 await api.updateCompany("co",{version:2,clear_fields:["domain"]},{headers:{"Idempotency-Key":"edit-request"}});
 assert.deepEqual(calls.map(c=>c.url),["/api/v1/directory/contacts/labels","/api/v1/directory/contacts","/api/v1/directory/companies","/api/v1/directory/contacts/person/archive","/api/v1/companies/co"]);
 assert.deepEqual(JSON.parse(calls[0].data),{q:"Name",page:1});
 assert.equal(JSON.parse(calls[1].data).q,"private@example.org");
 assert.equal(calls[1].params?.q,undefined);
 assert.equal(JSON.parse(calls[2].data).archived,true);
 assert.equal(calls[3].headers.get("Idempotency-Key"),"restore-request");
 assert.deepEqual(JSON.parse(calls[3].data),{version:3,archived:false});
 assert.deepEqual(JSON.parse(calls[4].data),{version:2,clear_fields:["domain"]});
 assert.throws(()=>api.directory.archive("contacts","..",{version:4,archived:false},"key"));
});

test("CRM team review binds a single roster revision, current ids and an operation key to changes",async()=>{
 const {calls,api}=setup("crm",CrmApi),revision="d".repeat(64);
 await api.teams.review("t");
 await api.teams.revise("t",revision,{name:"North",description:"",manager_user_id:null},"metadata");
 await api.teams.roster("t",revision,{upsert:[{user_id:"person",title:"Lead",capacity:80.25}],remove:["other"]},"members");
 await api.teams.remove("t",revision,6,"empty");
 assert.deepEqual(calls.map(c=>[c.method,c.url]),[["get","/api/v1/teams/t/review"],["patch","/api/v1/teams/t"],["patch","/api/v1/teams/t/roster"],["delete","/api/v1/teams/t"]]);
 assert.deepEqual(calls.slice(1).map(c=>c.headers.get("Idempotency-Key")),["metadata","members","empty"]);
 for(const c of calls.slice(1))assert.equal(c.headers.get("If-Match"),'"'+revision+'"');
 assert.equal(JSON.parse(calls[1].data).manager_user_id,null);
 assert.equal(JSON.parse(calls[2].data).upsert[0].capacity,80.25);
 assert.equal(JSON.parse(calls[3].data).version,6);
 assert.throws(()=>api.teams.remove("t","*",3,"invalid"));
 assert.throws(()=>api.teams.review(".."));
});

test("teaching summaries keep calendar boundaries and learner data separate",async()=>{
 const {calls,api}=setup("lms",LmsApi);
 const signal=new AbortController().signal;
 const edges=["2026-03-19T20:30:00Z","2026-03-20T20:30:00Z","2026-03-21T20:30:00Z"];
 await api.activity(edges,{mode:"own",classroom_id:"classA",search:"not-a-report-field"},{signal});
 await api.activityClassrooms(edges.slice(1),{page:2,size:10,mode:"auto",search:"درس",unmarked:true,classroom_id:"other"});
 await api.dashboardFor("all");
 assert.deepEqual(calls.map(c=>c.method),["get","get","get"]);
 assert.match(calls[0].url,/reports\/activity$/);
 assert.equal(calls[0].signal,signal);
 assert.deepEqual(calls[0].params,{mode:"own",classroom_id:"classA",edges:edges.join(",")});
 assert.match(calls[1].url,/reports\/activity\/classrooms$/);
 assert.deepEqual(calls[1].params,{page:2,size:10,mode:"auto",search:"درس",unmarked:true,edges:edges.slice(1).join(",")});
 assert.deepEqual(calls[2].params,{mode:"all"});
});

test("attendance edits include the reviewed register revision, preserving measured evidence",async()=>{
 const {calls,api}=setup("lms",LmsApi);
 const session="0f5bdd35-54f6-4064-854a-0f699c1cb62a",revision="7".repeat(64);
 const item={user_id:"196fa93b-a64f-414e-af81-86289365f3af",status:"late",online:true,attended_seconds:788,ratings:{}};
 const batch={items:[item],request_id:"44fe19f9-1a9d-4c33-838d-89799ba21c10",confirm_economy:true};
 await api.registers.get(session,{status:"unmarked",page:1,size:40});
 assert.throws(()=>api.registers.save(session,"*",batch),TypeError);
 assert.throws(()=>api.registers.save(session,revision,{...batch,items:[item,item]}),RangeError);
 await api.registers.save(session,revision,batch);
 assert.equal(calls.length,2);
 assert.deepEqual(calls[0].params,{status:"unmarked",page:1,size:40});
 assert.ok(calls[1].url.endsWith("/classrooms/sessions/"+session+"/register"));
 assert.equal(calls[1].method,"patch");
 assert.equal(calls[1].headers.get("if-match"),'"'+revision+'"');
 assert.deepEqual(JSON.parse(calls[1].data),{...batch,items:[{user_id:item.user_id,status:"late",online:true}]});
});

test('teacher options separate roster and exercise access and require an explicit batch audience',async()=>{
 const {calls,api:{teaching}}=setup('lms',LmsApi);
 const [room,exercise,learner,key]=[1,2,3,4].map(n=>'1e572a20-211e-4294-bbb6-00000000000'+n);
 await teaching.classrooms({page:1,search:'al',roster:true});
 await teaching.exercises(room,{page:2,size:8,selected_id:exercise,roster:true});
 await teaching.roster(room,{search:'hidden',size:10});
 assert.ok(!('roster' in calls[0].params));
 assert.ok(!('roster' in calls[1].params));
 assert.equal(calls[1].params.classroom_id,room);
 assert.equal(calls[1].params.selected_id,exercise);
 assert.equal(calls[2].params.roster,true);
 assert.ok(!('search' in calls[2].params));
 const batch={request_id:key,classroom_id:room,homework_id:exercise,student_ids:[learner]};
 assert.throws(()=>teaching.preview({...batch,student_ids:[]}),RangeError);
 assert.throws(()=>teaching.preview({...batch,student_ids:[learner,learner]}),RangeError);
 assert.throws(()=>teaching.preview({...batch,student_ids:undefined}),TypeError);
 assert.throws(()=>teaching.assign('stale',batch),TypeError);
 await teaching.preview({...batch,arbitrary:true});
 await teaching.assign('f'.repeat(64),batch);
 assert.equal(calls[3].url,'/api/v1/homeworks/assignments/preview');
 assert.deepEqual(JSON.parse(calls[3].data),batch);
 assert.equal(calls[4].url,'/api/v1/homeworks/assignments/batch');
 assert.equal(calls[4].headers.get('If-Match'),'"'+'f'.repeat(64)+'"');
 assert.equal(calls[4].data,calls[3].data);
});
test('reviewing work sends explicit decisions and discussion messages with separate replay identities',async()=>{
 const {calls,api:{teaching}}=setup('lms',LmsApi);
 const [assignment,message,request_id]=[1,2,3].map(n=>'d9039e69-1019-48a5-b773-00000000000'+n);
 const proof='a'.repeat(64);
 const decision={request_id,decision:'reviewed',feedback:'Well done',score:4.5};
 assert.throws(()=>teaching.decide(assignment,proof,{...decision,score:-1}),RangeError);
 assert.throws(()=>teaching.decide(assignment,proof,{request_id,decision:'incomplete',feedback:' '}),TypeError);
 assert.throws(()=>teaching.postMessage(assignment,{id:message,file:new Blob(['ok']),filename:'a/b'}),RangeError);
 await teaching.reviews({lane:'returned',mode:'own',overdue:true,page:2,answer:'private'});
 await teaching.review(assignment);
 await teaching.decide(assignment,proof,{...decision,unexpected:true});
 await teaching.thread(assignment,message);
 await teaching.postMessage(assignment,{id:message,revision:proof,body:' Good ',file:new Blob(['ok']),filename:'notes.txt'});
 await teaching.markRead(assignment,message);
 await teaching.file(assignment,message);
 assert.equal(calls[0].params.lane,'returned');
 assert.ok(!('answer' in calls[0].params));
 assert.equal(calls[1].url,'/api/v1/homeworks/reviews/'+assignment);
 assert.equal(calls[2].method,'patch');
 assert.equal(calls[2].headers.get('If-Match'),'"'+proof+'"');
 assert.deepEqual(JSON.parse(calls[2].data),decision);
 assert.equal(calls[3].params.before,message);
 assert.equal(calls[4].headers.get('If-Match'),'\"'+proof+'\"');
 assert.equal(calls[4].data.get('id'),message);
 assert.equal(calls[4].data.get('body'),'Good');
 assert.equal(calls[4].data.get('file').name,'notes.txt');
 assert.deepEqual(JSON.parse(calls[5].data),{message_id:message});
 assert.equal(calls[6].responseType,'blob');
});

test('booking review separates labels, chart, private search, alternative seats and receipts',async()=>{
 const {calls,api:{bookingDesk:desk}}=setup('reservation',ReservationApi);
 const from="2031-02-01T10:00:00Z",before="2031-02-08T10:00:00Z",user_id="77777777-7777-4777-8777-777777777777", request_id="77777777-7777-4777-8777-777777777778",tag="a".repeat(64),slot_revision="b".repeat(64);
 const search={basis:"start",status:"confirmed",from,before,page:3,size:4,user_id};
 const slots={service_id:6,provider_id:4,from,before};
 await desk.list(search);
 await desk.search(search);
 await desk.statistics([from,before],{basis:"created",user_id});
 await desk.catalog({kind:"service",search:"shift"});
 await desk.slots({...slots,user_id});
 await desk.alternatives(7,slots);
 await desk.detail(7);
 await desk.create(slot_revision,{request_id,user_id,time_slot_id:5,notes:"hold"});
 await desk.move(7,tag,{request_id,time_slot_id:5,slot_revision});
 await desk.revise(7,tag,{request_id,notes:""});
 await desk.cancel(7,tag,{request_id});
 assert.equal(calls[0].params.user_id,undefined);
 assert.equal(calls[0].params.status,"confirmed");
 assert.deepEqual(JSON.parse(calls[1].data),search);
 assert.equal(calls[2].params.edges,from+","+before);
 for(const call of calls)assert.ok(!JSON.stringify([call.url,call.params]).includes(user_id));
 assert.deepEqual(calls.map(c=>c.method+" "+c.url.split("/booking-desk")[1]),["get ","post /search","get /statistics","get /catalog","get /slots","get /7/alternatives","get /7","post ","post /7/move","patch /7","post /7/cancel"]);
 assert.equal(calls[7].headers.get("If-Match"),'"'+slot_revision+'"');
 for(const call of calls.slice(8))assert.equal(call.headers.get("If-Match"),'"'+tag+'"');
 assert.equal(JSON.parse(calls[8].data).slot_revision,slot_revision);
 assert.throws(()=>desk.search({...search,summary:true}));
 assert.throws(()=>desk.revise(7,tag,{request_id}));
 assert.throws(()=>desk.statistics([before,from]));
 assert.throws(()=>desk.detail(-1));
 assert.throws(()=>desk.cancel(7,"*",{request_id}));
 assert.equal(calls.length,11);
});
test('provider planning keeps schedule, capacity preview and reviewed generation distinct',async()=>{
 const {calls,api:{bookingDesk:desk}}=setup('reservation',ReservationApi);
 const request_id="77777777-7777-4777-8777-777777777778",tag="a".repeat(64),changed="b".repeat(64);
 const link={request_id,service_id:6,name:"Initial call"};
 const range={request_id,service_id:6,from_date:"2032-02-29",to_date:"2032-03-07"};
 await desk.planning(4);
 await desk.hours(4,tag,{request_id,schedules:[]});
 await desk.link(4,tag,link);
 await desk.unlink(4,tag,link);
 await desk.preview(4,range);
 await desk.generate(4,changed,range);
 assert.deepEqual(calls.map(c=>c.method+" "+c.url.split("/booking-desk/planning/4")[1]),["get ","put ","post /link","post /unlink","post /preview","post /generate"]);
 for(const call of calls.slice(1,4))assert.equal(call.headers.get("If-Match"),'"'+tag+'"');
 assert.equal(calls[4].headers.get("If-Match"),undefined);
 assert.equal(calls[5].headers.get("If-Match"),'"'+changed+'"');
 assert.deepEqual(JSON.parse(calls[4].data),range);
 assert.deepEqual(JSON.parse(calls[5].data),range);
 assert.throws(()=>desk.preview(4,{...range,to_date:"2033-02-29"}));
 assert.throws(()=>desk.generate(4,"*",{...range}));
});

test('booking directory separates service and provider revisions and limits toggle payloads',async()=>{
 const {calls,api:{bookingDesk:desk}}=setup('reservation',ReservationApi);
 const request_id="77777777-7777-4777-8777-777777777778",tag="a".repeat(64);
 const input={request_id,record:{name:"Office visit",duration_minutes:90,buffer_minutes:5,image_url:null,description:null,is_active:false}};
 await desk.directory("services",{search:"Visit",active:false,user_id:"private"});
 await desk.entry("providers",4);
 await desk.add("services",input);
 await desk.replace("services",7,tag,input);
 await desk.toggle("providers",4,tag,{request_id,is_active:false,bio:"hidden"});
 await desk.remove("services",7,tag,{request_id});
 assert.equal(calls[0].params.active,false);
 assert.equal(calls[0].params.user_id,undefined);
 assert.deepEqual(calls.map(c=>c.method+" "+c.url.split("/booking-desk/directory/")[1]),["get services","get providers/4","post services","put services/7","patch providers/4","post services/7/remove"]);
 assert.deepEqual(JSON.parse(calls[3].data),input);
 assert.deepEqual(JSON.parse(calls[4].data),{is_active:false,request_id});
 for(const call of calls.slice(3))assert.equal(call.headers.get("If-Match"),'"'+tag+'"');
 assert.throws(()=>desk.add("providers",input));
 assert.throws(()=>desk.remove("../other",7,tag,{request_id}));
 assert.throws(()=>desk.toggle("services",7,tag,{request_id,is_active:"false"}));
});

test("studio library stays private and reuses an existing media handle with a reviewed revision",async()=>{
 const {calls,api}=setup("chat",ChatApi);
 const id="00000000-0000-4000-8000-000000000033";
 const tag="99999999-0000-4000-8000-000000000022";
 const library=api.studio.library;
 const fields={title:"Sunday class",favorite:true,archived:false};
 const edges=["2026-03-01T00:00:00Z","2026-04-01T00:00:00Z"];
 await library.search({q:"class",kind:"audio"});
 await library.remember("audio",id);
 await library.entry("audio",id);
 await library.revise("audio",id,tag,{...fields,prompt:"not allowed"});
 await library.statistics(edges);
 assert.equal(calls[0].url,"/api/v1/studio/library/search");
 assert.equal(calls[0].params,undefined);
 assert.equal(JSON.parse(calls[0].data).q,"class");
 assert.deepEqual(calls.map(c=>c.method),["post","post","get","patch","get"]);
 assert.equal(calls[3].headers["If-Match"],'"'+tag+'"');
 assert.deepEqual(JSON.parse(calls[3].data),fields);
 assert.equal(calls[4].params.edges,edges.join(","));
 assert.throws(()=>library.revise("image",id,"*",fields));
 assert.throws(()=>library.entry("other",id));
 assert.throws(()=>library.remember("video",".."));
 assert.equal(calls.length,5);
});

test("history cursors never load revision bodies or include a private search string",async()=>{
    const {api,calls}=setup("modules",ModulesApi);
    await api.editorialHistory("a/b",{before:17,limit:10,search:"sensitive"});
    assert.equal(calls.length,1);
    assert.ok(calls[0].url.endsWith("/content/a%2Fb/history"));
    assert.deepEqual(calls[0].params,{before:17,limit:10});
    await api.contentRevision("a/b",7);
    assert.ok(calls[1].url.endsWith("/content/a%2Fb/revisions/7"));
    for(const invalid of [-1,0,1.9,Number.NaN,2147483648]) {
        assert.throws(()=>api.contentRevision("x",invalid),RangeError);
        assert.throws(()=>api.editorialHistory("x",{before:invalid}),RangeError);
    }
    assert.throws(()=>api.editorialHistory("x",{limit:51}),RangeError);
    assert.equal(calls.length,2);
});

test("product catalog uses distinct selection and detail revisions, only approved keys and explicit clears",async()=>{
 const {calls,api}=setup("modules",ModulesApi);
 const catalog=api.catalog,revision="a".repeat(64),id="a/b";
 const controller=new AbortController();
 await catalog.storefront({country:"ir",city:"Qom"});
 await catalog.list({active:false,page:3,threshold:0});
 await catalog.review({search:"Blue",issue:"low",threshold:7,sort:"stock"});
 await catalog.status({request_id:"batch",active:false,items:[{id,revision,cost:"70"}]});
 await catalog.updateProduct(id,revision,{country_ids:null,image_url:null},{signal:controller.signal});
 await catalog.updateVariant(id,revision,{price:"10000000000.125"});
 await catalog.removeVariant(id,revision);
 await catalog.removeProduct(id,revision);
 assert.throws(()=>catalog.updateVariant(id,"*",{}),RangeError);
 assert.throws(()=>catalog.status({request_id:"x",active:false,items:[{id,revision},{id,revision}]}),RangeError);
 assert.deepEqual(calls.map(c=>c.method),["get","get","get","patch","patch","patch","delete","delete"]);
 assert.equal(calls[0].params.city,"Qom");
 assert.match(calls[1].url,/manage\/catalog$/);
 assert.equal(calls[1].params.active,false);
 assert.equal(calls[1].params.threshold,undefined);
 assert.match(calls[2].url,/catalog\/review$/);
 assert.equal(calls[2].params.threshold,7);
 assert.match(calls[3].url,/catalog\/status$/);
 assert.deepEqual(JSON.parse(calls[3].data).items,[{id,revision}]);
 assert.equal(calls[4].signal,controller.signal);
 assert.deepEqual(JSON.parse(calls[4].data),{country_ids:null,image_url:null});
 assert.equal(JSON.parse(calls[5].data).price,"10000000000.125");
 for(const call of calls.slice(4)){
   assert.equal(call.headers.get("If-Match"),'"'+revision+'"');
   assert.match(call.url,/\/a%2Fb$/);
 }
});

test("catalog retries use the original create key and scope",async()=>{
 const {calls,api}=setup("modules",ModulesApi);
 const catalog=api.catalog;
 await catalog.createProduct("draft-product",{name:"Fresh",status:0});
 await catalog.createVariant("a/b","draft-option",{name:"Fresh L",price:"25400.05",sku:{size:"L"}});
 await catalog.review({ids:["a","b"],include_users:true});
 assert.throws(()=>catalog.createProduct("bad\nheader",{name:"A"}),RangeError);
 assert.equal(calls.length,3);
 assert.equal(calls[0].headers.get("Idempotency-Key"),"draft-product");
 assert.equal(calls[1].headers.get("Idempotency-Key"),"draft-option");
 assert.match(calls[1].url,/products\/a%2Fb\/variants$/);
 assert.equal(calls[2].params.ids,"a,b");
 assert.equal(calls[2].params.include_users,undefined);
});

test("page blocks use conditional placement writes and separate reusable text from saved versions",async()=>{
 const {calls,api}=setup("modules",ModulesApi);
 const {blocks}=api,target={host:"post",target_id:"a/b",id:"entry"},revision="a".repeat(64),stamp={revision,request_id:"1d8dd190-5c66-4a75-a539-fb10eb47c346"};
 const content={kind:"description",position:2,content:"Example",user_id:"do-not-forward"};
 await blocks.list(target,{page:2,size:8});
 await blocks.get(target);
 await blocks.library({search:"Example"});
 await blocks.source("text");
 await blocks.history(target,33);
 await blocks.version(target,29);
 await blocks.create(target,stamp,content);
 await blocks.link(target,stamp,{...content,content_id:"text",source_revision:revision});
 await blocks.update(target,stamp,content);
 await blocks.makeIndependent(target,stamp,content);
 await blocks.move(target,stamp,1);
 await blocks.detach(target,stamp);
 assert.deepEqual(calls.map(c=>c.method),["get","get","get","get","get","get","post","post","put","put","patch","delete"]);
 assert.ok(calls[0].url.endsWith("/manage/blocks/post/a%2Fb"));
 assert.equal(calls[4].params.before,33);
 assert.ok(calls[5].url.endsWith("/entry/history/29"));
 assert.ok(calls[9].url.endsWith("/entry/copy"));
 assert.ok(calls[11].url.endsWith("/post/a%2Fb/entry"));
 assert.equal(JSON.parse(calls[6].data).user_id,undefined);
 assert.equal(JSON.parse(calls[7].data).content,undefined);
 for(const call of calls.slice(6)){
   assert.equal(call.headers.get("If-Match"),'"'+revision+'"');
   assert.equal(call.headers.get("Idempotency-Key"),stamp.request_id);
 }
 assert.throws(()=>blocks.detach(target,{...stamp,revision:"*"}),TypeError);
 assert.throws(()=>blocks.version(target,-1),RangeError);
});

test("a library synchronization uses a fresh impact review and a distinct action",async()=>{
 const {calls,api:{blocks}}=setup("modules",ModulesApi);
 const stamp={review:"a".repeat(64),request_id:"1d8dd190-5c66-4a75-a539-fb10eb47c346"};
 await blocks.impact("a/b",{page:2,size:8});
 await blocks.destinations("a/b","product",{search:"Blue"});
 await blocks.sourceHistory("a/b",10);
 await blocks.sourceVersion("a/b",5);
 await blocks.createSource(stamp.request_id,"Draft");
 await blocks.reviseSource("a/b",stamp,"Unplaced");
 await blocks.syncSource("a/b",stamp,{content:"Shared",placements:2,extra:true});
 await blocks.removeSource("a/b",stamp);
 assert.deepEqual(calls.map(c=>c.method),["get","get","get","get","post","patch","put","delete"]);
 assert.ok(calls[0].url.endsWith("/library/a%2Fb/review"));
 assert.equal(calls[0].params.page,2);
 assert.ok(calls[1].url.endsWith("/pages/product"));
 assert.equal(calls[2].params.before,10);
 assert.ok(calls[3].url.endsWith("/history/5"));
 assert.equal(calls[4].headers.get("Idempotency-Key"),stamp.request_id);
 assert.equal(calls[4].headers.get("If-Match"),undefined);
 assert.ok(calls[6].url.endsWith("/a%2Fb/sync"));
 assert.deepEqual(JSON.parse(calls[6].data),{content:"Shared",placements:2});
 for(const c of calls.slice(5)){
  assert.equal(c.headers.get("If-Match"),'"'+stamp.review+'"');
  assert.equal(c.headers.get("Idempotency-Key"),stamp.request_id);
 }
 assert.throws(()=>blocks.syncSource("text",stamp,{placements:0,content:"Draft"}),RangeError);
 assert.throws(()=>blocks.reviseSource("text",{...stamp,review:"*"},"Draft"),TypeError);
 assert.throws(()=>blocks.impact(".."),TypeError);
});

test('task board uses private search, distinct aggregate scope and versioned removal',async()=>{
 const {calls,api}=setup('task',TaskApi);
 const edges=['2026-03-20T20:30:00Z','2026-03-21T20:30:00Z'];
 const input={q:'Private subject',focus:'late',board:true,project_id:'x'};
 await api.board.search(input);
 await api.board.statistics('y/x',edges,true);
 await api.board.comments('u/1','prev');
 await api.board.activity('u/1',50);
 await api.board.remove('u/1',8,{headers:{'If-Match':'2'}});
 assert.deepEqual(calls.map(c=>[c.method,c.url.replace(/^.*api\/v1/, '')]),[
   ['post','/work-board/search'],['get','/work-board/y%2Fx/statistics'],
   ['get','/work-items/u%2F1/comments/page'],['get','/work-items/u%2F1/activity'],['delete','/work-items/u%2F1'],
 ]);
 assert.deepEqual(JSON.parse(calls[0].data),input);
 assert.deepEqual(calls[1].params,{edges:edges.join(','),mine:true});
 assert.deepEqual(calls[2].params,{before:'prev'});
 assert.deepEqual(calls[3].params,{offset:50});
 assert.equal(calls[4].headers.get('If-Match'),'8');
});

test('task membership binds a specific grant lifetime and version',async()=>{
 const {calls,api}=setup('task',TaskApi);
 const id='00000000-0000-4000-8000-000000000033';
 const actor='00000000-0000-4000-8000-000000000044';
 const grant={user_id:actor,profile_key:"contributor"};
 await api.board.createProject({name:"Launch",key:"LP",mode:"general"},id);
 await api.board.accessOptions('team/project');
 await api.board.assignMember(id,"new",grant);
 await api.board.assignMember(id,id+":2",grant);
 await api.board.removeMember(id,actor,id+":3");
 assert.equal(calls[0].headers.get('Idempotency-Key'),id);
 assert.match(calls[1].url,/team%2Fproject[/]access-options$/);
 assert.equal(calls[2].headers.get('If-Match'),'"new"');
 assert.equal(calls[3].headers.get('If-Match'),'"'+id+':2"');
 assert.deepEqual(JSON.parse(calls[3].data),grant);
 assert.equal(calls[4].headers.get('If-Match'),'"'+id+':3"');
 assert.throws(()=>api.board.removeMember(id,actor,"new"));
 assert.throws(()=>api.board.assignMember(id,"*",grant));
 assert.equal(calls.length,5);
});

test("knowledge activity normalizes calendar offsets and rejects malformed cohorts before dispatch", async () => {
 const {calls,api}=setup("knowledge",KnowledgeApi);
 const from="2026-03-08T00:00:00-05:00";
 const to="2026-03-09T00:00:00-04:00";
 for(const bad of [[],[from],[to,from],[to,to],[from,"2026-03-09"],[from,"2026-04-31T12:00:00Z"],[new Date(NaN),to],[null,to],[from,"2030-01-01T00:00:00Z"],Array(102).fill(from)])assert.throws(()=>api.activity(bad));
 assert.equal(calls.length,0);
 const signal=new AbortController().signal;
 await api.activity([from,new Date(to)],{signal});
 assert.equal(calls.length,1);
 assert.equal(calls[0].method,"get");
 assert.match(calls[0].url,/statistics\/activity$/);
 assert.equal(calls[0].params.edges,"2026-03-08T05:00:00.000Z,2026-03-09T04:00:00.000Z");
 assert.equal(calls[0].signal,signal);
});

test("social reporting uses the scoped activity route and explicit calendar boundaries", async () => {
  const {calls, api} = setup("social", SocialApi);
  const edges = ["2026-03-08T00:00:00-05:00","2026-03-09T00:00:00-04:00"];
  const signal = new AbortController().signal;
  assert.throws(() => api.activity([...edges].reverse()), RangeError);
  await api.activity(edges, {signal});
  assert.equal(calls.length, 1);
  assert.equal(calls[0].method, "get");
  assert.ok(calls[0].url.endsWith("/api/v1/admin/social/statistics/activity"));
  assert.deepEqual(calls[0].params, {edges:"2026-03-08T05:00:00.000Z,2026-03-09T04:00:00.000Z"});
  assert.equal(calls[0].signal, signal);
});

test("community review separates lanes and keeps the original revision on retries", async () => {
  const {calls, api:{reviews}}=setup("social", SocialApi);
  const id="00000000-0000-4000-8000-000000000001";
  const request_id="00000000-0000-4000-8000-000000000002";
  const post={kind:"post",id,revision:"c".repeat(64)};
  const input={request_id,action:"hide",reason:"Contains private information"};
  assert.throws(()=>reviews.search("../",{q:"test"}),RangeError);
  assert.throws(()=>reviews.search("reports",{kind:"comment"}),RangeError);
  assert.throws(()=>reviews.media("reports",id,request_id),RangeError);
  assert.throws(()=>reviews.detail("pending","post","../"),RangeError);
  assert.throws(()=>reviews.decide(post,{...input,reason:" "}),RangeError);
  assert.throws(()=>reviews.decide(post,{request_id,action:"dismiss"}),RangeError);
  assert.throws(()=>reviews.decide({...post,revision:"*"},input),RangeError);
  await reviews.search("pending",{q:"private",page_size:10});
  await reviews.detail("pending","post",id);
  await reviews.media("pending",id,request_id);
  await reviews.decide(post,input);
  await reviews.decide(post,input);
  assert.equal(calls.length,5);
  assert.ok(calls[0].url.endsWith("/review/pending/search"));
  assert.deepEqual(JSON.parse(calls[0].data),{q:"private",page_size:10});
  assert.ok(calls[1].url.endsWith("/review/pending/post/"+id));
  assert.equal(calls[2].responseType,"arraybuffer");
  assert.ok(calls[2].url.endsWith("/review/pending/post/"+id+"/media/"+request_id));
  for (const call of calls.slice(3)) {
    assert.ok(call.url.endsWith("/review/decisions/post/"+id));
    assert.deepEqual(JSON.parse(call.data),input);
    assert.equal(call.headers.get("If-Match"),'"'+post.revision+'"');
  }
});

test("flow reporting uses the scoped activity route and explicit calendar boundaries", async () => {
  const {calls, api} = setup("flow", FlowApi);
  const edges = ["2026-03-08T00:00:00-05:00","2026-03-09T00:00:00-04:00"];
  const signal = new AbortController().signal;
  assert.throws(() => api.activity([...edges].reverse()), RangeError);
  await api.activity(edges, {signal});
  assert.equal(calls.length, 1);
  assert.equal(calls[0].method, "get");
  assert.ok(calls[0].url.endsWith("/api/v1/statistics/activity"));
  assert.deepEqual(calls[0].params, {edges:"2026-03-08T05:00:00.000Z,2026-03-09T04:00:00.000Z"});
  assert.equal(calls[0].signal, signal);
});

test("automation edits and activation require a reviewed revision and separate receipt keys",async()=>{
 const {calls,api:{automations:a}}=setup("flow",FlowApi);
 const id="00000000-0000-4000-8000-000000000001";
 const request_id="00000000-0000-4000-8000-000000000002";
 const row={id,revision:"2-1234567890123456"};
 const plan={when:"success",trigger_key:"endpoint.modules.POST.confirm",push_template_id:4};
 const value={name:"Confirmation",request_id,plan};
 assert.throws(()=>a.create({...value,plan:{...plan,club_action:"reward",when:"failure"}}),RangeError);
 assert.throws(()=>a.history({limit:101}),RangeError);
 assert.throws(()=>a.history({from:"2026-03-01T10:00:00Z",until:"2026-02-01T10:00:00Z"}),RangeError);
 assert.throws(()=>a.detail("../"),RangeError);
 assert.throws(()=>a.edit({...row,revision:"*"},value),RangeError);
 assert.throws(()=>a.remove(row,"missing"),RangeError);
 await a.search({q:"workshop",enabled:false});
 await a.detail(id);
 await a.history({flow_id:id,limit:10});
 await a.run(id);
 await a.catalog();
 await a.create(value);
 await a.edit(row,{...value,request_id:id});
 await a.setEnabled(row,true,request_id);
 await a.remove(row,id);
 assert.equal(calls.length,9);
 assert.deepEqual(calls.map(c=>c.method),["post","get","get","get","get","post","put","patch","delete"]);
 assert.deepEqual(calls.map(c=>c.url.split("/api/v1/operations/").at(-1)),["flows/search","flows/"+id,"runs","runs/"+id,"catalog","flows","flows/"+id,"flows/"+id+"/status","flows/"+id]);
 assert.deepEqual(calls[2].params,{flow_id:id,limit:10});
 assert.deepEqual(JSON.parse(calls[5].data),value);
 for (const call of calls.slice(6)) assert.equal(call.headers.get("If-Match"),'"'+row.revision+'"');
 assert.deepEqual(JSON.parse(calls[7].data),{enabled:true,request_id});
 assert.deepEqual(JSON.parse(calls[8].data),{request_id:id});
});

test("version reporting uses the scoped activity route and explicit calendar boundaries", async () => {
  const {calls, api} = setup("version", VersionApi);
  const edges = ["2026-03-08T00:00:00-05:00","2026-03-09T00:00:00-04:00"];
  const signal = new AbortController().signal;
  assert.throws(() => api.activity([...edges].reverse()), RangeError);
  await api.activity(edges, {signal});
  assert.equal(calls.length, 1);
  assert.equal(calls[0].method, "get");
  assert.ok(calls[0].url.endsWith("/api/v1/statistics/activity"));
  assert.deepEqual(calls[0].params, {edges:"2026-03-08T05:00:00.000Z,2026-03-09T04:00:00.000Z"});
  assert.equal(calls[0].signal, signal);
});

test("release catalog operators use record UUIDs and reviewed requests independently of the publisher",async()=>{
 const {calls,api:{catalog:c}}=setup("version",VersionApi);
 const id="d32c69ad-65c7-49fd-bf87-c049b25e9842",request_id="bcc6ec17-9b26-48ae-b2d9-0716a76733f4";
 const row={id,revision:"6".repeat(64)};
 const filter={page:1,page_size:10,q:"New app"};
 assert.throws(()=>c.releases({...filter,service_id:"old-slug"}),RangeError);
 assert.throws(()=>c.services({...filter,page_size:101}),RangeError);
 assert.throws(()=>c.setNotes({...row,revision:""},{request_id,description:null,change_log:"New"}),RangeError);
 assert.throws(()=>c.setNotes(row,{request_id,description:null}),RangeError);
 await c.services(filter);
 await c.releases({...filter,service_id:id,channel:"release"});
 await c.service(id);
 await c.release(id);
 await c.setTitle(row,{request_id,title:"My app"});
 await c.setNotes(row,{request_id,description:null,change_log:"New",token:"omit"});
 await c.setServiceActive(row,{request_id,active:false});
 await c.setReleaseActive(row,{request_id,active:true});
 assert.deepEqual(calls.map(r=>r.method),["post","post","get","get","put","put","patch","patch"]);
 assert.deepEqual(calls.map(r=>r.url.split("/api/v1/management/").at(-1)),[
 "services/search","releases/search","services/"+id,"releases/"+id,"services/"+id,"releases/"+id,"services/"+id+"/status","releases/"+id+"/status"
 ]);
 assert.ok(calls.slice(4).every(r=>r.headers["If-Match"]==='"'+row.revision+'"'));
 assert.deepEqual(JSON.parse(calls[5].data),{request_id,description:null,change_log:"New"});
});

test("drm reporting uses the scoped activity route and explicit calendar boundaries", async () => {
  const {calls, api} = setup("drm", DrmApi);
  const edges = ["2026-03-08T00:00:00-05:00","2026-03-09T00:00:00-04:00"];
  const signal = new AbortController().signal;
  assert.throws(() => api.activity([...edges].reverse()), RangeError);
  await api.activity(edges, {signal});
  assert.equal(calls.length, 1);
  assert.equal(calls[0].method, "get");
  assert.ok(calls[0].url.endsWith("/api/v1/statistics/activity"));
  assert.deepEqual(calls[0].params, {edges:"2026-03-08T05:00:00.000Z,2026-03-09T04:00:00.000Z"});
  assert.equal(calls[0].signal, signal);
});

test("report snapshots carry exact boundaries, selected currency and idempotency without invoking a paid job",async()=>{
 const {calls,api}=setup("crm",CrmApi);
 const period={currency:"IRR",period_start:"2026-03-20T20:30:00Z",period_end:"2026-04-20T20:30:00Z"};
 await api.getOverview(period);
 await api.refreshReports(period,{headers:{"Idempotency-Key":"sample-run"}});
 await api.getReportCatalog();
 await api.listReportRuns({cursor:"from",limit:20,status:"ready",private_note:"never"});
 await api.getReportRun("saved/1");
 assert.throws(()=>api.listReportRuns({limit:0}),RangeError);
 assert.deepEqual(calls.map(c=>[c.method,c.url]),[
  ["get","/api/v1/reports/overview"],["post","/api/v1/reports/refresh"],
  ["get","/api/v1/reports/catalog"],["get","/api/v1/reports/runs"],["get","/api/v1/reports/saved%2F1"]
 ]);
 assert.deepEqual(calls[0].params,period);assert.deepEqual(calls[1].params,period);
 assert.equal(calls[1].headers.get("Idempotency-Key"),"sample-run");
 assert.deepEqual(calls[3].params,{cursor:"from",limit:20,status:"ready"});
});

test("blog revisions require explicit routes and a reviewed version, and never leak a draft into the index",async()=>{
 const {calls,api}=setup("modules",ModulesApi)
 const id="a/b",tag='"7"',signal=new AbortController().signal
 assert.throws(()=>api.blogIndex({page_size:200}), RangeError)
 await api.blogIndex({mine:true,collection:"blog",include_documents:true,body:"not a filter"},{signal})
 await api.managedBlogPost(id,{signal})
 await api.setBlogVisibility(id,tag,false,{signal})
 await api.removeBlogPost(id,tag,{signal})
 await api.startBlogDraft(id,tag,{slug:"entry",locale:"fa",status:"published"},{signal})
 await api.publishBlogDocument(id,tag,{signal})
 await api.detachBlogDocument(id,tag,{signal})
 assert.deepEqual(calls.map(c=>[c.method,c.url.replace("/api/v1/manage/","")]),[
   ["get","blog-index"],["get","blog-posts/a%2Fb"],["patch","blog-posts/a%2Fb/visibility"],
   ["delete","blog-posts/a%2Fb"],["post","blog-posts/a%2Fb/draft"],
   ["post","content/a%2Fb/publish-blog"],["post","content/a%2Fb/detach-blog"]
 ])
 assert.equal(calls[0].params.body,undefined)
 assert.equal(calls[0].params.include_documents,true)
 assert.deepEqual(JSON.parse(calls[2].data),{active:false})
 assert.deepEqual(JSON.parse(calls[4].data),{slug:"entry",locale:"fa"})
 assert.ok(calls.every(c=>c.signal===signal))
 assert.ok(calls.slice(2).every(c=>c.headers.get("If-Match")===tag))
})

test("learning participation keeps the scope, period, pagination and selected parent together", async () => {
    const {calls, api} = setup("lms", LmsApi);
    const edges = ["2026-03-20T20:30:00Z", "2026-03-21T20:30:00Z"];
    const filter = { mode:"own", by:"student", within:"classroom", within_id:"a40abe40-ebba-4cfd-a37f-84de7384198c", attention:"absent", order:"attendance", page:2, size:15 };
    assert.throws(() => api.participation([...edges].reverse(),filter), RangeError);
    assert.throws(() => api.participation(edges,{ ...filter, order:"unmarked" }), RangeError);
    assert.throws(() => api.participation(edges,{ ...filter, within_id:undefined }), RangeError);
    await api.participation(edges,{...filter, extra:"private"});
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "/api/v1/reports/participation");
    assert.deepEqual(JSON.parse(JSON.stringify(calls[0].params)),{...filter, edges:edges.join(",")});
    await api.report("courses",{status:"active"});
    await api.report("consultants",{from:"2026-03-21"});
    assert.equal(calls[1].url,"/api/v1/reports/courses");
    assert.equal(calls[2].url,"/api/v1/reports/consultants");
});

test('the homework library keeps prompts out of query strings and binds every revision to the intended action', async()=>{
 const {calls,api:{homeworkLibrary:library,teaching}}=setup('lms',LmsApi);
 const set='00000000-0000-4000-8000-000000000022',key='00000000-0000-4000-8000-000000000011',rev='d'.repeat(64);
 const input={set_id:set,name:'Sums',question_text:' 1+1 ',answer:'2',kind:'todo',is_final:false,status:'active',question_type:'answer',points:2,sort_order:0};
 assert.throws(()=>library.list('sets',{set_id:set}),TypeError);
 assert.throws(()=>library.list('exercises',{size:101}),RangeError);
 assert.throws(()=>library.create('exercises',{...input,question_text:' '}),TypeError);
 assert.throws(()=>library.update('exercises',key,rev,{...input,points:-2}),RangeError);
 assert.throws(()=>library.copy(key,'*',input),TypeError);
 assert.throws(()=>library.remove('exercises','../bad',rev),TypeError);
 assert.throws(()=>library.setStatus('sets',set,rev,'unknown'),TypeError);
 assert.throws(()=>teaching.classrooms({exercise_id:'../'}),TypeError);
 assert.equal(calls.length,0);
 await library.list('exercises',{set_id:set,status:'ready',answer:'secret',size:10});
 await library.detail('exercises',key);
 await library.create('sets',{name:'Set',points:0,status:'active',sort_order:1,answer:'private'},set);
 await library.update('exercises',key,rev,{...input,media:['bad'],copy_id:set});
 await library.copy(key,rev,input,key);
 await library.setStatus('sets',set,rev,'inactive');
 await library.remove('exercises',key,rev);
 await teaching.classrooms({exercise_id:key,search:'Math'});
 assert.equal(calls[0].url,'/api/v1/homeworks/library');
 assert.equal(calls[0].params.set_id,set);
 assert.ok(!('answer' in calls[0].params));
 assert.equal(calls[1].url,'/api/v1/homeworks/library/exercises/'+key);
 assert.ok(!('answer' in JSON.parse(calls[2].data)));
 assert.deepEqual(JSON.parse(calls[3].data),{...input,question_text:'1+1'});
 assert.equal(JSON.parse(calls[4].data).copy_id,key);
 assert.equal(calls[2].headers.get('Idempotency-Key'),set);
 assert.equal(calls[4].headers.get('Idempotency-Key'),key);
 assert.throws(()=>library.copy(key,rev,input,'unsafe'),TypeError);
 assert.deepEqual(JSON.parse(calls[5].data),{status:'inactive'});
 assert.equal(calls[6].method,'delete');
 for(const call of calls.slice(3,7)) assert.equal(call.headers.get('If-Match'),'"'+rev+'"');
 assert.equal(calls[7].params.exercise_id,key);
});

test('availability reviews unused seats separately from customer claims',async()=>{
 const {calls,api:{bookingDesk:desk}}=setup('reservation',ReservationApi);
 const edges=Array.from({length:8},(_,i)=>new Date(Date.UTC(2040,5,1+i)).toISOString());
 const tag="c".repeat(64);
 const input={edges,provider_id:2,service_id:9,day:0,size:8,page:3,user_id:"private"};
 await desk.availability(input);
 await desk.opening(4);
 await desk.moveOpening(4,tag,edges[3],{headers:{"If-Match":"wrong"}});
 await desk.withdrawOpening(4,tag);
 assert.equal(calls[0].url,"/api/v1/booking-desk/availability");
 assert.deepEqual(calls[0].params,{edges:edges.join(","),provider_id:2,service_id:9,day:0,size:8,page:3});
 for(const c of calls.slice(1))assert.equal(c.url,calls[0].url+"/4");
 assert.equal(calls[2].method,"patch");
 assert.deepEqual(JSON.parse(calls[2].data),{starts_at:edges[3]});
 assert.equal(calls[3].method,"delete");
 for(const c of calls.slice(2))assert.equal(c.headers["If-Match"],'"'+tag+'"');
 for(const bad of [{edges:edges.slice(1)},{edges:edges.slice().reverse()},{page:0},{day:7},{size:101},{provider_id:-1}])
   assert.throws(()=>desk.availability({...input,...bad}));
 assert.throws(()=>desk.moveOpening(4,tag,"2040-09-10"));
 assert.throws(()=>desk.withdrawOpening(4,"*"));
 assert.equal(calls.length,4);
});

test("CRM stage design separates typed controls from actions and binds the reviewed order",async()=>{
 const {calls,api:{design}}=setup("crm",CrmApi);
 const tag="c".repeat(64),id="31415926-1234-4000-8000-012345678901",stage="31415926-1234-4000-8000-012345678902";
 const row={name:"Contact",sla_minutes:45,stage_type:"open",is_active:true,probability:0.3};
 const config={name:"Retail",hint:null,is_active:true,daily_quota:3};
 await design.list();
 await design.read(id);
 await design.create({...config,entity_type:"lead",stages:[{...row,actions:[{}]}]},"create");
 await design.revise(id,tag,{...config,actions:[{}]},"edit");
 await design.add(id,tag,row,"new-stage");
 await design.edit(id,stage,tag,row,"edit-stage");
 await design.order(id,tag,[stage],"order");
 await design.remove(id,stage,tag,"remove");
 await design.archive(id,tag,"archive");
 assert.equal(calls[0].url,"/api/v1/pipelines/design");
 assert.deepEqual(JSON.parse(calls[2].data).stages,[row]);
 assert.deepEqual(JSON.parse(calls[3].data),config);
 assert.deepEqual(JSON.parse(calls[6].data),{stages:[stage]});
 assert.equal(calls[5].url,"/api/v1/pipelines/"+id+"/stages/"+stage);
 assert.equal(calls[7].method,"delete");
 for(const c of calls.slice(3)){
   assert.equal(c.headers["If-Match"],'"'+tag+'"');
   assert.ok(c.headers["Idempotency-Key"]);
 }
 assert.throws(()=>design.remove(id,stage,"*","key"));
 assert.throws(()=>design.read("../test"));
 assert.throws(()=>design.order(id,tag,[stage,stage],"key"));
 assert.throws(()=>design.add(id,tag,{...row,probability:2},"key"));
 assert.throws(()=>design.create({...config,entity_type:"lead",stages:[]},"key"));
 assert.equal(calls.length,9);
});

test("activity journal scopes search, private details and calendar counts independently", async()=>{
 const {calls,api:{journal}}=setup("crm",CrmApi);
 const id="31415926-1234-4000-8000-012345678901",edges=["2030-01-01T00:00:00Z","2030-01-02T00:00:00Z"];
 await journal.list({limit:5,filters:{direction:"inbound",link:"lead"}});
 await journal.search({cursor:id,filters:{query:"  follow up  ",mine:true,from:edges[0],before:edges[1],kind:"call"}});
 await journal.read(id);
 await journal.statistics({edges,filters:{link:"deal"}});
 for(const [i,path] of ["index","search",id,"statistics"].entries())assert.equal(calls[i].url,"/api/v1/activities/"+path);
 assert.equal(JSON.parse(calls[1].data).filters.query,"follow up");
 assert.equal(calls[2].method,"get");
 assert.deepEqual(JSON.parse(calls[3].data),{edges,filters:{link:"deal"}});
 assert.throws(()=>journal.list({filters:{query:"anything"}}));
 assert.throws(()=>journal.search({limit:0}));
 assert.throws(()=>journal.search({filters:{record_id:id}}));
 assert.throws(()=>journal.search({filters:{kind:"bad"}}));
 assert.throws(()=>journal.read("../../"));
 assert.throws(()=>journal.statistics({edges:[...edges].reverse()}));
 assert.throws(()=>journal.statistics({edges,filters:{from:edges[0]}}));
 assert.equal(calls.length,4);
});

test("acquisition preserves exact campaign spend, attribution and typed lead filters",async()=>{
 const {calls,api}=setup("crm",CrmApi);
 const {acquisition}=api,id="d552cfeb-f67b-4786-b866-a26b5472a290",tag="3".repeat(64);
 const edges=["2025-01-01T00:00:00Z","2025-02-01T00:00:00Z","2025-03-01T00:00:00Z"];
 const draft={kind:"campaign",name:"Open day",slug:"openday",source_id:id,starts_at:null,ends_at:null,currency:"IRR",budget:"999999999999999999.55",actual_cost:null,status:"draft"};
 await acquisition.catalogue();
 await acquisition.statistics(edges,{source_id:id});
 await acquisition.create({...draft,extra:1},"new-campaign");
 await acquisition.revise(id,tag,{kind:"source",name:"Editor",channel:"Web",slug:"editor",is_active:false},"pause");
 await acquisition.assign(id,{version:1,source_id:null,campaign_id:id,clear:false},"link");
 await api.listLeads({source_id:id,campaign_id:id});
 assert.equal(calls[0].url,"/api/v1/acquisition");
 assert.deepEqual(calls[1].params,{source_id:id,edges:edges.join(",")});
 assert.deepEqual(JSON.parse(calls[2].data),draft);
 assert.equal(calls[3].headers["If-Match"],'"'+tag+'"');
 assert.equal(calls[4].url,"/api/v1/leads/"+id+"/attribution");
 assert.equal(calls[4].headers["Idempotency-Key"],"link");
 assert.deepEqual(calls[5].params,{source_id:id,campaign_id:id});
 for(const budget of [-1,1,"1e7","24.055","-1","1234567890123456789"])assert.throws(()=>acquisition.create({...draft,budget},"new"));
 assert.throws(()=>acquisition.statistics(edges.slice(1)));
 assert.throws(()=>acquisition.statistics(edges,{source_id:""}));
 assert.throws(()=>acquisition.create({...draft,starts_at:edges[2],ends_at:edges[1]},"key"));
 assert.throws(()=>acquisition.revise(id,"*",draft,"update"));
 assert.throws(()=>acquisition.assign(id,{version:1,clear:false,source_id:null,campaign_id:null},"link"));
 assert.equal(calls.length,6);
});

test("the CRM monitor separates metadata, settings, statistics and changes",async()=>{
 const {calls,api:{monitor}}=setup("crm",CrmApi);
 const id="d552cfeb-f67b-4786-b866-a26b5472a290",revision="a".repeat(64),edges=["2025-01-01T00:00:00Z","2025-02-01T00:00:00Z","2025-03-01T00:00:00Z"];
 const prefs={name:"Studio",locale:"fa-IR",timezone:"Asia/Tehran",currency:"IRR",ai_mode:"approval_required",agentic_enabled:false,version:4};
 await monitor.settings();
 await monitor.save({...prefs,settings:{secret:true}},"prefs");
 await monitor.list({kind:"jobs",outcome:"waiting"});
 await monitor.records({kind:"deliveries",subscription_id:id,from:edges[0],before:edges[1]});
 await monitor.detail("jobs",id);
 await monitor.statistics({kind:"deliveries",subscription_id:id,edges});
 await monitor.subscriptions();
 await monitor.setActive(id,{revision,is_active:true,endpoint_url:"ignored"},"switch");
 await monitor.cancel(id,revision,"cancel");
 assert.equal(calls[0].url,"/api/v1/workspace/settings");
 assert.deepEqual(JSON.parse(calls[1].data),prefs);
 assert.equal(calls[2].url,"/api/v1/automation/monitor/list");
 assert.deepEqual(calls[2].params,{kind:"jobs",outcome:"waiting"});
 assert.equal(calls[3].params.subscription_id,id);
 assert.equal(calls[4].url,"/api/v1/automation/monitor/records/"+id);
 assert.equal(calls[5].params.edges,edges.join(","));
 assert.deepEqual(JSON.parse(calls[7].data),{revision,is_active:true});
 assert.equal(calls[8].url,"/api/v1/automation/monitor/jobs/"+id+"/cancel");
 assert.equal(calls[8].headers["Idempotency-Key"],"cancel");
 assert.throws(()=>monitor.save({...prefs,ai_mode:"auto"},"k"));
 assert.throws(()=>monitor.setActive(id,{is_active:false,revision:"bad"},"k"));
 assert.throws(()=>monitor.cancel("../",revision,"k"));
 assert.throws(()=>monitor.statistics({kind:"jobs",subscription_id:id,edges}));
 assert.throws(()=>monitor.records({kind:"deliveries",outcome:"cancelled"}));
 assert.throws(()=>monitor.list({kind:"deliveries",subscription_id:id}));
 assert.throws(()=>monitor.list({kind:"jobs",from:edges[1]}));
 assert.equal(calls.length,9);
});

test('room attendance is aggregate-only, bounded and never broadens a missing room ID',async()=>{
 const {calls,api}=setup('session',SessionApi);
 const edges=['2026-03-19T13:30:00+03:30','2026-03-19T14:30:00+03:30','2026-03-19T15:30:00+03:30'];
 const id='40000000-0000-4000-8000-000000000001';
 const signal=new AbortController().signal;
 for(const invalid of [[],edges.slice(1),[...edges,edges[2]],[edges[0],edges[1],edges[0]],['bad',...edges.slice(1)]])assert.throws(()=>api.control.activity({edges:invalid}),RangeError);
 for(const wrong of ['','../','00000000-0000-0000-0000-000000000000',undefined])assert.throws(()=>api.control.roomActivity(wrong,{edges}),RangeError);
 await api.control.activity({edges},{signal});
 await api.control.roomActivity(id,{edges});
 assert.deepEqual(calls.map(c=>c.method),['get','get']);
 assert.equal(calls[0].signal,signal);
 assert.equal(calls[0].url,'/api/v1/rooms/analytics/activity');
 assert.equal(calls[1].url,'/api/v1/rooms/'+id+'/analytics/activity');
 assert.deepEqual(calls[1].params,{edges:edges.join(',')});
});

test("media organization keeps file links, request identity and reviewed revisions intact",async()=>{
 const {calls,api}=setup("drm",DrmApi);
 const key="30d94286-e4d4-45aa-ba99-e0814da6c315", revision="a".repeat(64);
 const headers=organizationHeaders(key,revision);
 assert.throws(()=>organizationHeaders(key,"*"),TypeError);
 assert.throws(()=>organizationHeaders("",revision),TypeError);
 assert.throws(()=>api.media({folder_id:key,unfiled:true}),TypeError);
 assert.throws(()=>api.media({tag_id:key,untagged:true}),TypeError);
 await api.organization();
 await api.media({tag_id:key,unfiled:true,search:"100% Clip"});
 await api.createFolder({name:"Design",parent_id:null},{headers:organizationHeaders(key)});
 await api.updateTag("module/part",{name:"Slides"},{headers});
 await api.updateMedia(key,{folder_id:null,tag_ids:[key]},{headers});
 await api.deleteFolder(key,{headers});
 assert.equal(calls[0].url,"/api/v1/media/organization");
 assert.equal(calls[1].params.unfiled,true);
 assert.equal(calls[2].headers.get("If-Match"),undefined);
 assert.equal(calls[3].url,"/api/v1/tags/module%2Fpart");
 assert.equal(calls[3].method,"patch");
 assert.deepEqual(JSON.parse(calls[4].data),{folder_id:null,tag_ids:[key]});
 for(const c of calls.slice(2))assert.equal(c.headers.get("Idempotency-Key"),key);
 for(const c of calls.slice(3))assert.equal(c.headers.get("If-Match"),'"'+revision+'"');
});

test("bank statement keeps account references and queries out of list-only requests and URLs",async()=>{
 const {api,calls}=setup("asset",AssetApi);
 const id="c080edde-c90e-47ea-be05-4d93139da081";
 const filters={q:"9007199254740993.02",kind:"Deposit",from:"2026-03-20T20:30:00Z",before:"2026-03-22T00:00:00+03:30",posted:true};
 await api.statement.list(filters);
 await api.statement.search({...filters,profile_id:id});
 await api.statement.show(id);
 assert.deepEqual(calls.map(c=>[c.method,c.url.split("/bank-transactions/")[1]]),[["post","list"],["post","search"],["get",id]]);
 assert.deepEqual(JSON.parse(calls[0].data),filters);
 assert.deepEqual(JSON.parse(calls[1].data),{...filters,profile_id:id});
 assert.throws(()=>api.statement.show("../list"),RangeError);
 for(const bad of [{from:filters.from},{before:filters.before},{before:filters.from,from:filters.before},{q:"%"},{kind:"All"},{page:-1},{size:101},{posted:1},{profile_id:id},{bank_id:id}]){
   assert.throws(()=>api.statement.list(bad),RangeError);
 }
 assert.throws(()=>api.statement.search({profile_id:" "}),RangeError);
 assert.equal(calls.length,3);
});
