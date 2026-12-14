'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Image to Prompt",
  category: "Ai",
  path: "/api/ai/imgtoprompt",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Image to Prompt: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "language", required: false, description: "language" },
    { name: "imageUrl", required: true, example: "https://httpbin.org/image/jpeg", description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/imgtoprompt", 'GET', values, cdn);
  }
};
