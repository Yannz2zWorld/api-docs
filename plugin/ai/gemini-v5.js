'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Gemini AI Chat",
  category: "Ai",
  path: "/api/ai/gemini-v5",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Gemini AI Chat: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "message", required: true, description: "message" },
    { name: "instruction", required: false, description: "instruction" },
    { name: "model", required: false, description: "Pilihan: auto, pro, thinking" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/gemini", 'GET', values, cdn);
  }
};
