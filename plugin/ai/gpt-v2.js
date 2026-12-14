'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "ChatGPT",
  category: "Ai",
  path: "/api/ai/gpt-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "ChatGPT: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/gpt", 'GET', values, cdn);
  }
};
