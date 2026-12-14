'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "DeepSeek AI",
  category: "Ai",
  path: "/api/ai/deepseek",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "DeepSeek AI: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/deepseek", 'GET', values, cdn);
  }
};
