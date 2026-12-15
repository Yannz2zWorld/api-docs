'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "MusicSeed",
  category: "Ai",
  path: "/api/ai/musicseed",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "MusicSeed: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "prompt", required: false, description: "Prompt" },
    { name: "vocal", required: false, example: "random", description: "vocal" },
    { name: "instrumental", required: false, description: "instrumental" },
    { name: "action", required: false, description: "Jenis aksi" },
    { name: "id", required: false, description: "ID" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/musicseed", 'GET', values, cdn);
  }
};
