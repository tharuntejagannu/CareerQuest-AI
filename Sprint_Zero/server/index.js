// CareerQuest API — Express on port 3001.
const { requireEnv } = require('./lib/env');
requireEnv(['SUPABASE_URL', 'SUPABASE_PUBLISHABLE_KEY']);

const express = require('express');
const cors = require('cors');
const applicationsRouter = require('./routes/applications');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/applications', applicationsRouter);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'not_found', message: 'Route not found.' });
});

// Anything thrown (including malformed JSON bodies)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'validation_error', message: 'Request body must be valid JSON.' });
  }
  console.error(err);
  res.status(500).json({ error: 'server_error', message: 'Something went wrong.' });
});

app.listen(PORT, () => {
  console.log(`CareerQuest API running on http://localhost:${PORT}`);
});
