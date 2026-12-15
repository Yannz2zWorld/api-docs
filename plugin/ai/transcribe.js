'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Transcribe",
  category: "Ai",
  path: "/api/ai/transcribe",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Transcribe: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "url", required: false, description: "Link" },
    { name: "language", required: false, description: "language" },
    { name: "action", required: false, description: "Pilihan: transcribe, get, list, summarize, translate, flashcards, quiz" },
    { name: "id", required: false, description: "ID" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/transcribe", 'GET', values, cdn);
  }
};
