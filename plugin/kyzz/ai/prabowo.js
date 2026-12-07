'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Pak Prabowo AI",
  category: "Ai",
  path: "/api/ai/prabowo",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ngobrol sama Pak Prabowo, gaya bicara tegas dan penuh semangat nasionalis. Session persistent otomatis",
  parameters: [{"name":"message","required":true,"example":"Pak, gimana soal ketahanan pangan?"},{"name":"session","required":false,"example":"my-session-1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/prabowo", 'GET', values, cdn);
  }
};
