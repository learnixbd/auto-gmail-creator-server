const express = require('express');
const cors = require('cors');
const path = require('path');
const config = require('./config');
const { startJob, getJob } = require('./jobs');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

function checkAuth(req, res, next) {
  if (!config.apiSecret) return next();
  const token = req.headers['x-api-secret'] || req.body?.apiSecret;
  if (token !== config.apiSecret) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return next();
}

app.get('/health', (_req, res) => {
  res.json({ ok: true, headless: config.headless });
});

app.post('/api/create', checkAuth, (req, res) => {
  const { username, password, firstName, lastName, proxyUrl } = req.body || {};
  if (!username || !password || password.length < 8) {
    return res.status(400).json({ error: 'Valid username and password (min 8 chars) required' });
  }
  const job = startJob({ username, password, firstName, lastName, proxyUrl });
  return res.status(202).json({ jobId: job.id, status: job.status });
});

app.get('/api/status/:jobId', (req, res) => {
  const job = getJob(req.params.jobId);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  return res.json(job);
});

if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
  });
}

module.exports = { app };
