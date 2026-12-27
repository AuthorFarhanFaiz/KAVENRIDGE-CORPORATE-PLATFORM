/// <reference types="node" />

import assert from 'node:assert/strict';
import test from 'node:test';
import {ENQUIRY_TYPES} from '../src/data/kavenridgeData';
import worker, {type Env, type KvStore, escapeHtml, handleContactSubmission} from './index';

function createMemoryKv(shouldFailPut = false): {
  kv: KvStore;
  entries: Map<string, string>;
} {
  const entries = new Map<string, string>();
  return {
    entries,
    kv: {
      async get(key: string) {
        return entries.get(key) ?? null;
      },
      async put(key: string, value: string) {
        if (shouldFailPut) {
          throw new Error('Simulated KV outage');
        }
        entries.set(key, value);
      },
    },
  };
}

function makeContactRequest(payload: Record<string, unknown>): Request {
  return new Request('https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    },
    body: JSON.stringify(payload),
  });
}

function createBaseEnv(kv?: KvStore): Env {
  return {
    ASSETS: {
      fetch: async () => new Response('OK', {status: 200}),
    },
    KAVENRIDGE_STORE: kv,
    RESEND_API_KEY: 're_test_mock_key_value',
    CONTACT_FROM_EMAIL: 'contact@kavenridge.site',
    CONTACT_NO_REPLY_EMAIL: 'no-reply@kavenridge.site',
    CONTACT_TO_EMAIL: 'kavenridge.group@gmail.com',
  };
}

test('Android app payload succeeds with mandatory KV write and Resend email delivery', async () => {
  const {kv, entries} = createMemoryKv();
  const capturedCalls: Array<{url: string; headers: Record<string, string>; body: Record<string, unknown>}> = [];

  const mockFetch: typeof fetch = async (input, init) => {
    const body = JSON.parse(String(init?.body || '{}')) as Record<string, unknown>;
    capturedCalls.push({
      url: String(input),
      headers: (init?.headers || {}) as Record<string, string>,
      body,
    });
    return new Response(JSON.stringify({id: 'email_resend_001'}), {
      status: 200,
      headers: {'Content-Type': 'application/json'},
    });
  };

  const req = makeContactRequest({
    fullName: 'Marcus Chen',
    company: 'GridWorks Engineering',
    email: 'mchen@gridworks.example.com',
    country: 'Singapore',
    enquiryType: 'Supplier / OEM Enquiry',
    category: 'Supplier / OEM Collaboration',
    subject: 'Switchgear OEM Evaluation <script>alert(1)</script>',
    message: 'Interested in discussing switchgear OEM technical collaboration for industrial power projects.',
    formStartedAt: Date.now() - 5000,
  });

  const res = await handleContactSubmission(req, createBaseEnv(kv), mockFetch);
  assert.equal(res.status, 201);

  const json = (await res.json()) as {
    referenceId: string;
    submittedAt: string;
    stored: boolean;
    emailDelivered: boolean;
  };
  assert.match(json.referenceId, /^KR-[A-F0-9]{8}$/);
  assert.equal(json.stored, true);
  assert.equal(json.emailDelivered, true);

  assert.equal(capturedCalls.length, 2);
  assert.equal(capturedCalls[0].url, 'https://api.resend.com/emails');
  assert.equal(capturedCalls[0].headers.Authorization, 'Bearer re_test_mock_key_value');
  assert.deepEqual(capturedCalls[0].body.to, ['kavenridge.group@gmail.com']);
  assert.equal(capturedCalls[0].body.from, 'KAVENRIDGE GROUP OF INDUSTRIES <contact@kavenridge.site>');
  assert.equal(capturedCalls[0].body.reply_to, 'mchen@gridworks.example.com');
  assert.deepEqual(capturedCalls[1].body.to, ['mchen@gridworks.example.com']);
  assert.equal(capturedCalls[1].body.from, 'KAVENRIDGE GROUP OF INDUSTRIES <no-reply@kavenridge.site>');
  assert.equal(capturedCalls[1].body.reply_to, 'contact@kavenridge.site');
  assert.ok(String(capturedCalls[0].body.html).includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(!String(capturedCalls[0].body.html).includes('<script>alert(1)</script>'));

  const storedRaw = entries.get(`enquiry:${json.referenceId}`);
  assert.ok(storedRaw);
  const stored = JSON.parse(storedRaw) as Record<string, unknown>;
  assert.equal(stored.emailDeliveryStatus, 'sent');
  assert.equal(stored.internalResendEmailId, 'email_resend_001');
  assert.equal(stored.confirmationResendEmailId, 'email_resend_001');
  assert.equal(stored.confirmationEmailDeliveryStatus, 'sent');
  assert.equal(stored.enquiryType, 'Supplier / OEM Enquiry');
});

test('Customer acknowledgement failure does not misreport a delivered internal enquiry', async () => {
  const {kv, entries} = createMemoryKv();
  let callCount = 0;
  const mockFetch: typeof fetch = async () => {
    callCount += 1;
    return callCount === 1
      ? new Response(JSON.stringify({id: 'internal_notice_001'}), {status: 200})
      : new Response(JSON.stringify({message: 'Recipient temporarily unavailable'}), {status: 503});
  };

  const req = makeContactRequest({
    fullName: 'Grace Chen',
    company: 'Grid Systems Ltd',
    email: 'grace@gridsystems.example',
    country: 'Singapore',
    enquiryType: 'General Business Enquiry',
    subject: 'Corporate information request',
    message: 'Please share more information about your corporate engineering capabilities.',
    formStartedAt: Date.now() - 5000,
  });

  const res = await handleContactSubmission(req, createBaseEnv(kv), mockFetch);
  assert.equal(res.status, 201);
  const data = (await res.json()) as {
    referenceId: string;
    emailDelivered: boolean;
    confirmationEmailDelivered: boolean;
  };
  assert.equal(data.emailDelivered, true);
  assert.equal(data.confirmationEmailDelivered, false);
  const saved = JSON.parse(entries.get(`enquiry:${data.referenceId}`) || '{}') as {
    emailDeliveryStatus: string;
    confirmationEmailDeliveryStatus: string;
    internalResendEmailId: string;
  };
  assert.equal(saved.emailDeliveryStatus, 'sent');
  assert.equal(saved.confirmationEmailDeliveryStatus, 'failed');
  assert.equal(saved.internalResendEmailId, 'internal_notice_001');
});

test('Website payload with empty honeypot preserves all 7 enquiry types', async () => {
  const {kv} = createMemoryKv();
  let lastEnquiryType = '';

  const mockFetch: typeof fetch = async () =>
    new Response(JSON.stringify({id: 'email_resend_002'}), {status: 200});

  for (const typeItem of ENQUIRY_TYPES) {
    const req = makeContactRequest({
      fullName: 'Elena Vance',
      email: 'elena@gridtech.example.com',
      company: 'GridTech Partners',
      country: 'Germany',
      category: typeItem,
      enquiryType: typeItem,
      subject: `Testing ${typeItem}`,
      message: 'Evaluating long-term industrial electrical and solar collaboration scope.',
      website_url: '',
      formStartedAt: Date.now() - 4000,
    });
    const res = await handleContactSubmission(req, createBaseEnv(kv), mockFetch);
    assert.equal(res.status, 201);
    const body = (await res.json()) as {referenceId: string};
    const stored = JSON.parse((await kv.get(`enquiry:${body.referenceId}`)) || '{}') as {
      enquiryType: string;
    };
    lastEnquiryType = stored.enquiryType;
    assert.equal(lastEnquiryType, typeItem);
  }
});

test('Returns HTTP 503 and never false 201 when KV or Resend credentials are missing', async () => {
  let fetchCalled = false;
  const mockFetch: typeof fetch = async () => {
    fetchCalled = true;
    return new Response('{}', {status: 200});
  };

  const validBody = {
    fullName: 'Test User',
    company: 'Test Corp',
    email: 'test@example.com',
    country: 'India',
    enquiryType: 'General Business Enquiry',
    subject: 'Missing Config Check',
    message: 'Checking that missing server credentials do not return false success.',
    formStartedAt: Date.now() - 4000,
  };

  const missingKvRes = await handleContactSubmission(
    makeContactRequest(validBody),
    createBaseEnv(undefined),
    mockFetch
  );
  assert.equal(missingKvRes.status, 503);
  assert.equal(fetchCalled, false);

  const {kv} = createMemoryKv();
  const missingKeyEnv = {...createBaseEnv(kv), RESEND_API_KEY: ''};
  const missingKeyRes = await handleContactSubmission(
    makeContactRequest(validBody),
    missingKeyEnv,
    mockFetch
  );
  assert.equal(missingKeyRes.status, 503);
  assert.equal(fetchCalled, false);
});

test('Returns HTTP 503 when KV write fails and never sends email', async () => {
  const {kv} = createMemoryKv(true);
  let fetchCalled = false;
  const mockFetch: typeof fetch = async () => {
    fetchCalled = true;
    return new Response('{}', {status: 200});
  };

  const req = makeContactRequest({
    fullName: 'Test User',
    company: 'Test Corp',
    email: 'test@example.com',
    country: 'UAE',
    enquiryType: 'Project Discussion',
    subject: 'KV Failure Test',
    message: 'Ensuring KV persistence failure blocks HTTP 201 and reports error honestly.',
    formStartedAt: Date.now() - 5000,
  });

  const res = await handleContactSubmission(req, createBaseEnv(kv), mockFetch);
  assert.equal(res.status, 503);
  assert.equal(fetchCalled, false);
});

test('Returns HTTP 502 and marks KV record failed when Resend rejects delivery', async () => {
  const {kv, entries} = createMemoryKv(false);
  const mockFetch: typeof fetch = async () =>
    new Response(JSON.stringify({message: 'Domain not verified'}), {status: 403});

  const req = makeContactRequest({
    fullName: 'Test User',
    company: 'Test Corp',
    email: 'test@example.com',
    country: 'UK',
    enquiryType: 'Strategic Partnership',
    subject: 'Resend Failure Test',
    message: 'Verifying failed Resend responses record failure in KV and return HTTP 502.',
    formStartedAt: Date.now() - 5000,
  });

  const res = await handleContactSubmission(req, createBaseEnv(kv), mockFetch);
  assert.equal(res.status, 502);
  const data = (await res.json()) as {
    referenceId: string;
    stored: boolean;
    emailDelivered: boolean;
  };
  assert.equal(data.stored, true);
  assert.equal(data.emailDelivered, false);

  const saved = JSON.parse(entries.get(`enquiry:${data.referenceId}`) || '{}') as {
    emailDeliveryStatus: string;
    emailErrorStatus: number;
  };
  assert.equal(saved.emailDeliveryStatus, 'failed');
  assert.equal(saved.emailErrorStatus, 403);
});

test('Rejects honeypot, bot timing, and invalid fields with HTTP 400', async () => {
  const {kv} = createMemoryKv(false);

  const honeypotRes = await handleContactSubmission(
    makeContactRequest({
      fullName: 'Bot',
      company: 'Spam Ltd',
      email: 'bot@example.com',
      country: 'US',
      subject: 'Spam test',
      message: 'This should fail because honeypot field is filled in.',
      website_url: 'https://spam.example.com',
      formStartedAt: Date.now() - 5000,
    }),
    createBaseEnv(kv)
  );
  assert.equal(honeypotRes.status, 400);

  const fastBotRes = await handleContactSubmission(
    makeContactRequest({
      fullName: 'Fast Bot',
      company: 'Bot Corp',
      email: 'fast@example.com',
      country: 'US',
      subject: 'Fast test',
      message: 'Submitted too quickly so timing guard should reject it.',
      formStartedAt: Date.now() - 200,
    }),
    createBaseEnv(kv)
  );
  assert.equal(fastBotRes.status, 400);

  const workerFetch = worker.fetch;
  assert.equal(typeof workerFetch, 'function');
  assert.equal(escapeHtml(`"a"&'b'`), '&quot;a&quot;&amp;&#39;b&#39;');
});

test('Worker /api/contact handles OPTIONS preflight, CORS headers, and 405 cleanly', async () => {
  const {kv} = createMemoryKv(false);
  const env = createBaseEnv(kv);

  const optionsReq = new Request(
    'https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev/api/contact',
    {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://kavenridge.site',
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'Content-Type, X-Requested-With',
      },
    }
  );
  const optionsRes = await worker.fetch(optionsReq, env);
  assert.equal(optionsRes.status, 204);
  assert.equal(optionsRes.headers.get('Access-Control-Allow-Origin'), '*');
  assert.equal(optionsRes.headers.get('Access-Control-Allow-Methods'), 'POST, OPTIONS');
  assert.ok(optionsRes.headers.get('Access-Control-Allow-Headers')?.includes('X-Requested-With'));

  const getReq = new Request(
    'https://kavenridge-corporate-platform.farhanfaiz-author.workers.dev/api/contact',
    {method: 'GET'}
  );
  const getRes = await worker.fetch(getReq, env);
  assert.equal(getRes.status, 405);
  assert.equal(getRes.headers.get('Access-Control-Allow-Origin'), '*');
  assert.equal(getRes.headers.get('Allow'), 'POST, OPTIONS');
  const getJson = (await getRes.json()) as {error: string};
  assert.equal(getJson.error, 'Method not allowed.');

  const invalidPostRes = await worker.fetch(makeContactRequest({}), env);
  assert.equal(invalidPostRes.status, 400);
  assert.equal(invalidPostRes.headers.get('Access-Control-Allow-Origin'), '*');
});
