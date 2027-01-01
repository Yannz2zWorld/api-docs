'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Claude Haiku",
  category: "Ai",
  path: "/api/ai/claude-haiku",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Claude Haiku: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "prompt", required: true, description: "Prompt" }
  ],
  async run({ values, cdn }) {
    // sumbernya minta nama message, bukan prompt
    return proxyApicloud("/ai/claude-haiku", 'GET', { message: values.prompt }, cdn);
  }
};
