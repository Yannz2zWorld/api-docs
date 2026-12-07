'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Wang Lin AI",
  category: "Ai",
  path: "/api/ai/wanglin",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ngobrol sama Wang Lin, kultivator legendaris dari novel Renegade Immortal (Xian Ni). Session persistent otomatis",
  parameters: [{"name":"message","required":true,"example":"Siapa dirimu sebenarnya?"},{"name":"session","required":false,"example":"my-session-1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/wanglin", 'GET', values, cdn);
  }
};
