'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "DeepAI Chat",
  category: "Ai",
  path: "/api/ai/deepai",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tanya AI ke DeepAI dengan dukungan berbagai pilihan model",
  parameters: [{"name":"prompt","required":false},{"name":"model","required":false,"example":"standard","description":"pilihan: standard, deepseek-v3.2, gemini-2.5-flash-lite, gemma-4, llama-3.3-70b-instruct, gpt-oss-120b, gpt-5-nano"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/deepai", 'GET', values, cdn);
  }
};
