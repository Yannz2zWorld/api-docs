'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "MyIMG AI Image",
  category: "Ai",
  path: "/api/ai/myimg",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "MyIMG AI Image: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "prompt", required: false, description: "Prompt" },
    { name: "url", required: false, example: "https://httpbin.org/image/jpeg", description: "Link" },
    { name: "style", required: false, description: "style" },
    { name: "action", required: true, description: "Jenis aksi" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/myimg", 'GET', values, cdn);
  }
};
