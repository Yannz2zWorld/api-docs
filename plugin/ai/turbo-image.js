'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Turbo Image Generator",
  category: "Ai",
  path: "/api/ai/turbo-image",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Turbo Image Generator: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "raw", required: false, description: "raw" },
    { name: "prompt", required: true, description: "Prompt" },
    { name: "resolution", required: false, description: "resolution" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/turbo-image", 'GET', values, cdn);
  }
};
