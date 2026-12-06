// CareerQuest API integration tests (MVP core loop).
// Run from server/: node tests/integration.test.js
// Needs the API running on :3001 and `node seed.js` run first.
// Logs in the seeded demo users via Supabase Auth (publishable key only).
require('../lib/env');
const { publicClient } = require('../lib/supabase');

const API = 'http://localhost:3001/api';
let passed = 0;
let failed = 0;

function check(name, ok, detail = '') {
  if (ok) { passed++; console.log(`PASS  ${name}`); }
  else { failed++; console.log(`FAIL  ${name} ${detail}`); }
}

async function login(email) {
  const { data, error } = await publicClient().auth.signInWithPassword({ email, password: 'demo1234' });
  if (error) throw new Error(`login failed for ${email}: ${error.message}`);
  return data.session.access_token;
}

async function call(path, { token, method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, json };
}

const KEYS = ['company', 'created_at', 'id', 'job_link', 'role', 'stage', 'updated_at'];
const shapeOk = (a) => a && JSON.stringify(Object.keys(a).sort()) === JSON.stringify(KEYS);

(async () => {
  // Health
  let r = await call('/health');
  check('GET /health -> 200 {status:ok}', r.status === 200 && r.json.status === 'ok', JSON.stringify(r));

  // 401s
  r = await call('/applications');
  check('GET /applications without token -> 401', r.status === 401 &&
    r.json.error === 'unauthorized' && r.json.message === 'Sign in required.', JSON.stringify(r));
  r = await call('/applications', { token: 'not-a-real-token' });
  check('GET /applications with garbage token -> 401', r.status === 401 && r.json.error === 'unauthorized', JSON.stringify(r));
  r = await call('/applications', { token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ4In0.bad' });
  check('GET /applications with forged JWT -> 401', r.status === 401 && r.json.error === 'unauthorized', JSON.stringify(r));

  const kiran = await login('kiran@demo.app');
  const arjun = await login('arjun@demo.app');

  // List
  r = await call('/applications', { token: kiran });
  const list = r.json.applications || [];
  const counts = {};
  list.forEach((a) => { counts[a.stage] = (counts[a.stage] || 0) + 1; });
  check('GET /applications (kiran) -> 200, 15 apps', r.status === 200 && list.length === 15, `got ${list.length}`);
  check('kiran stage counts 2/4/3/3/1/2', counts.wishlist === 2 && counts.applied === 4 && counts.screening === 3 &&
    counts.interview === 3 && counts.offer === 1 && counts.rejected === 2, JSON.stringify(counts));
  check('list items match contract shape (no user_id)', list.every(shapeOk));
  const sorted = list.every((a, i) => i === 0 || list[i - 1].created_at >= a.created_at);
  check('list ordered by created_at desc', sorted);

  r = await call('/applications', { token: arjun });
  const arjunList = r.json.applications || [];
  const kiranCompanies = new Set(list.map((a) => a.company));
  check('GET /applications (arjun) -> 5 apps, none of kiran\'s', r.status === 200 && arjunList.length === 5 &&
    arjunList.every((a) => !kiranCompanies.has(a.company)), `got ${arjunList.length}`);

  // Create
  r = await call('/applications', { token: kiran, method: 'POST',
    body: { company: '  QA Labs  ', role: 'SDE Intern', job_link: '', stage: 'offer' } });
  const created = r.json.application;
  check('POST /applications -> 201, stage applied, trimmed, empty link -> null', r.status === 201 && shapeOk(created) &&
    created.stage === 'applied' && created.company === 'QA Labs' && created.job_link === null, JSON.stringify(r));

  r = await call('/applications', { token: kiran, method: 'POST', body: { company: '', role: 'x' } });
  check('POST missing company -> 400 validation_error', r.status === 400 && r.json.error === 'validation_error' &&
    r.json.message === 'Company and role are required.', JSON.stringify(r));

  // Get one
  r = await call(`/applications/${created.id}`, { token: kiran });
  check('GET /applications/:id -> 200', r.status === 200 && r.json.application.id === created.id, JSON.stringify(r));
  r = await call('/applications/not-a-uuid', { token: kiran });
  check('GET /applications/not-a-uuid -> 404', r.status === 404 && r.json.error === 'not_found');

  // Patch
  r = await call(`/applications/${created.id}`, { token: kiran, method: 'PATCH', body: { stage: 'interview', company: 'Hacked' } });
  check('PATCH stage -> 200, stage interview, company unchanged', r.status === 200 && r.json.application.stage === 'interview' &&
    r.json.application.company === 'QA Labs' && r.json.application.updated_at >= created.updated_at, JSON.stringify(r));
  r = await call(`/applications/${created.id}`, { token: kiran });
  check('PATCH persisted', r.json.application && r.json.application.stage === 'interview');

  r = await call(`/applications/${created.id}`, { token: kiran, method: 'PATCH', body: { stage: 'hired' } });
  check('PATCH bad stage -> 400 validation_error', r.status === 400 && r.json.error === 'validation_error' &&
    r.json.message === 'Stage must be one of: wishlist, applied, screening, interview, offer, rejected.', JSON.stringify(r));

  // Cross-user isolation
  const target = list[0];
  r = await call(`/applications/${target.id}`, { token: arjun, method: 'PATCH', body: { stage: 'rejected' } });
  check('arjun PATCH kiran app -> 404 not_found', r.status === 404 && r.json.error === 'not_found' &&
    r.json.message === 'Application not found.', JSON.stringify(r));
  r = await call(`/applications/${target.id}`, { token: arjun });
  check('arjun GET kiran app -> 404', r.status === 404 && r.json.error === 'not_found', JSON.stringify(r));
  r = await call(`/applications/${target.id}`, { token: kiran });
  check('kiran app unchanged after arjun PATCH', r.status === 200 && r.json.application.stage === target.stage &&
    r.json.application.updated_at === target.updated_at, JSON.stringify(r));

  // Unknown route
  r = await call('/nope');
  check('unknown route -> 404 Route not found', r.status === 404 && r.json.message === 'Route not found.');

  console.log(`\n${passed}/${passed + failed} passed`);
  process.exit(failed ? 1 : 0);
})().catch((err) => { console.error(err); process.exit(1); });
