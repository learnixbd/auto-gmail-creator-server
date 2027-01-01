const crypto = require('crypto');
const { createGmailAccount } = require('./signup');

const jobs = new Map();

function startJob(payload) {
  const id = crypto.randomUUID();
  const job = {
    id,
    status: 'running',
    logs: ['Job queued'],
    result: null,
    createdAt: new Date().toISOString()
  };
  jobs.set(id, job);

  createGmailAccount(payload, (msg) => {
    job.logs.push(msg);
  })
    .then((res) => {
      job.status = res.success ? 'completed' : 'failed';
      job.result = res;
    })
    .catch((err) => {
      job.status = 'failed';
      job.result = { success: false, error: err.message };
    });

  return job;
}

function getJob(id) {
  return jobs.get(id) || null;
}

module.exports = { startJob, getJob };
