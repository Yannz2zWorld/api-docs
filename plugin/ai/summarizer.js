'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Summarizer",
  category: "Ai",
  path: "/api/ai/summarizer",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Summarizer: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "Mode", required: false, description: "Pilihan: ai, advanced, bullets, best-line" },
    { name: "lang", required: false, description: "lang" },
    { name: "length", required: false, description: "length" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/summarizer", 'GET', values, cdn);
  }
};
