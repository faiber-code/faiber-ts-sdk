import '../packages/erp/wire.test.mjs';
import '../packages/accounting/wire.test.mjs';
import '../packages/camera/wire.test.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { FaiberSDK, MemoryTokenProvider, transferErpInvoice } from '../packages/sdk/dist/index.js';
import { randomUUID } from 'node:crypto';

test('ERP posts only to the selected ledger and acknowledges after an import receipt', async () => {
  const calls = [];
  const book = randomUUID(), id = randomUUID(), receipt = randomUUID();
  const entry = {id,receipt:null,invoice:{source:'erp',direction:'purchase',currency:'IRR',external_id:id}};
  const target = {book,direction:'purchase',currency:'IRR',control_account:'AP',offset_account:'EXP',tax_account:'VAT'};
  const sdk = new FaiberSDK({domains:{erp:'https://erp.example',accounting:'https://books.example'},
    tokenProvider:new MemoryTokenProvider({accessToken:'test'}),
    axios:{adapter: async config=>{
      assert.equal(config.headers.get('Authorization'),'Bearer test');
      calls.push(config);
      if(calls.length===1)throw Error('offline');
      return {data:{status:'success',data:{id:receipt}},status:200,headers:{},config,statusText:'OK'};
    }}});
  await assert.rejects(transferErpInvoice(sdk,entry,{...target,direction:'sale'}),TypeError);
  await assert.rejects(transferErpInvoice(sdk,{...entry,id:randomUUID()},target),TypeError);
  assert.equal(calls.length,0);
  await assert.rejects(transferErpInvoice(sdk,entry,target),/offline/);
  assert.equal(calls.length,1);
  await transferErpInvoice(sdk,entry,target);
  assert.equal(calls[0].url,'/api/v1/accounting/books/'+book+'/imports/erp');
  assert.equal(calls[0].data,calls[1].data);
  assert.equal(calls[2].url,'/api/v1/erp/outbox/'+id+'/ack');
  assert.deepEqual(JSON.parse(calls[2].data),{receipt});
});

test('ERP receipt rejection under a permissive HTTP client fails the transfer', async () => {
  const id = randomUUID();
  const entry = {id,receipt:null,invoice:{source:'erp',direction:'sale',currency:'IRR',external_id:id}};
  const target = {book:randomUUID(),direction:'sale',currency:'IRR',control_account:'AR',offset_account:'SALE'};
  const sdk = new FaiberSDK({domains:{erp:'https://erp.example',accounting:'https://books.example'},
    axios:{validateStatus:()=>true,adapter:async config=>{
      const ack = config.url.endsWith('/ack');
      return {data:ack ? {status:'error'} : {status:'success',data:{id:randomUUID()}},
        status:ack ? 409 : 200,headers:{},config,statusText:ack ? 'Conflict' : 'OK'};
    }}});
  await assert.rejects(transferErpInvoice(sdk,entry,target),/ERP did not acknowledge/);
});
