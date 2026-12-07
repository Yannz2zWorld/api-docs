'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Waguri AI",
  category: "Ai",
  path: "/api/ai/waguri",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ngobrol sama Kaoruko Waguri dari manga Kaoru Hana wa Rin to Saku. Session persistent otomatis",
  parameters: [{"name":"message","required":true,"example":"Lagi bikin kue apa hari ini?"},{"name":"session","required":false,"example":"my-session-1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/waguri", 'GET', values, cdn);
  }
};
