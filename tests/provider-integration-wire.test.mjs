import assert from 'node:assert/strict';
import test from 'node:test';
import { FaiberSDK, MemoryTokenProvider } from '../packages/sdk/dist/index.js';

test('provider integration helpers preserve service paths, auth, query and cancellation', async () => {
  const calls = [];
  const sdk = new FaiberSDK({
    domains: { payment: 'https://payment.invalid', modules: 'https://modules.invalid', messenger: 'https://messenger.invalid' },
    authMode: 'bearer',
    tokenProvider: new MemoryTokenProvider({ accessToken: 'operator-fixture' }),
    axios: {
      adapter: async config => {
        calls.push(config);
        return { config, status: 200, statusText: 'OK', headers: { 'x-request-id': 'fixture' }, data: {} };
      },
    },
  });
  const signal = new AbortController().signal;
  const query = { service_name: 'shop', callback_origin: 'https://shop.invalid' };
  const discovery = await sdk.payment.checkoutGateways(query, { signal });
  await sdk.payment.transactions.inquire('txn', { signal });
  await sdk.modules.emallsCatalogPreview({ page: 2 }, { signal });
  await sdk.messenger.smsDelivery(23, 7, { signal });
  assert.deepEqual(calls.map(call => call.url), [
    '/api/v1/payment/gateways',
    '/api/v1/transactions/txn/inquiry',
    '/api/v1/catalog/emalls/preview',
    '/api/v1/notifications/23/sms-deliveries/7',
  ]);
  assert.deepEqual(calls[0].params, query);
  assert.deepEqual(calls[2].params, { page: 2 });
  assert.equal(discovery.headers['x-request-id'], 'fixture');
  for (const call of calls) {
    assert.equal(call.method, 'get');
    assert.equal(call.headers.get('authorization'), 'Bearer operator-fixture');
    assert.equal(call.signal, signal);
  }
});
