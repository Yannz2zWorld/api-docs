'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "ChatGPT AI V2",
  category: "Ai",
  path: "/api/ai/chatgpt-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan OpenAI ChatGPT",
  parameters: [{"name":"prompt","required":true,"example":"Halo, siapa kamu dan apa saja yang bisa kamu bantu?"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/chatgpt", 'GET', values, cdn);
  }
};
