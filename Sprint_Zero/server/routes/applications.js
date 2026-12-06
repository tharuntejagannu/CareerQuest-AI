// /api/applications — list, read one, create, change stage.
// Every query is filtered by the user id from the verified token, and runs
// with the user's own token so row-level security also applies.
const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { userClient } = require('../lib/supabase');

const router = express.Router();
router.use(requireAuth);

const STAGES = ['wishlist', 'applied', 'screening', 'interview', 'offer', 'rejected'];
// Columns returned to the client. user_id is deliberately left out.
const COLUMNS = 'id, company, role, job_link, stage, created_at, updated_at';
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const notFound = (res) =>
  res.status(404).json({ error: 'not_found', message: 'Application not found.' });
const serverError = (res, err) => {
  console.error(err);
  return res.status(500).json({ error: 'server_error', message: 'Something went wrong.' });
};

// GET /api/applications — newest first
router.get('/', async (req, res) => {
  try {
    const { data, error } = await userClient(req.token)
      .from('applications')
      .select(COLUMNS)
      .eq('user_id', req.userId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json({ applications: data || [] });
  } catch (err) {
    serverError(res, err);
  }
});

// GET /api/applications/:id
router.get('/:id', async (req, res) => {
  if (!UUID_RE.test(req.params.id)) return notFound(res);
  try {
    const { data, error } = await userClient(req.token)
      .from('applications')
      .select(COLUMNS)
      .eq('id', req.params.id)
      .eq('user_id', req.userId)
      .maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.json({ application: data });
  } catch (err) {
    serverError(res, err);
  }
});

// POST /api/applications — always lands in 'applied'
router.post('/', async (req, res) => {
  const body = req.body || {};
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const role = typeof body.role === 'string' ? body.role.trim() : '';
  let jobLink = typeof body.job_link === 'string' ? body.job_link : null;
  if (jobLink === '') jobLink = null;

  const valid =
    company.length >= 1 && company.length <= 200 &&
    role.length >= 1 && role.length <= 200 &&
    (jobLink === null || jobLink.length <= 500);
  if (!valid) {
    return res
      .status(400)
      .json({ error: 'validation_error', message: 'Company and role are required.' });
  }

  try {
    const { data, error } = await userClient(req.token)
      .from('applications')
      .insert({ user_id: req.userId, company, role, job_link: jobLink, stage: 'applied' })
      .select(COLUMNS)
      .single();
    if (error) throw error;
    res.status(201).json({ application: data });
  } catch (err) {
    serverError(res, err);
  }
});

// PATCH /api/applications/:id — stage is the only editable field
router.patch('/:id', async (req, res) => {
  const stage = (req.body || {}).stage;
  if (!STAGES.includes(stage)) {
    return res.status(400).json({
      error: 'validation_error',
      message: `Stage must be one of: ${STAGES.join(', ')}.`,
    });
  }
  if (!UUID_RE.test(req.params.id)) return notFound(res);

  try {
    const { data, error } = await userClient(req.token)
      .from('applications')
      .update({ stage, updated_at: new Date().toISOString() })
      .eq('id', req.params.id)
      .eq('user_id', req.userId)
      .select(COLUMNS)
      .maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.json({ application: data });
  } catch (err) {
    serverError(res, err);
  }
});

module.exports = router;
