'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Llama 3 AI",
  category: "Ai",
  path: "/api/ai/llama",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan model Meta Llama 3.3 70B Instruct",
  parameters: [{"name":"prompt","required":true,"example":"Jelaskan teori gravitasi secara ringkas"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/llama", 'GET', values, cdn);
  }
};
