'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Copilot Chat V2",
  category: "Ai",
  path: "/api/ai/copilot-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Kirim pertanyaan ke Copilot Microsoft dan dapatkan jawaban beserta citations",
  parameters: [{"name":"message","required":true,"example":"Jelaskan apa itu black hole"},{"name":"prompt","required":false},{"name":"model","required":false,"example":"default","description":"pilihan: default, think-deeper, gpt-5"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/copilot", 'GET', values, cdn);
  }
};
