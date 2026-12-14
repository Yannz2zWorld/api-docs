'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Text2Img",
  category: "Ai",
  path: "/api/ai/text2img",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Text2Img: kirim teks/prompt, dapat jawaban AI.",
  parameters: [
    { name: "prompt", required: true, description: "Prompt" },
    { name: "shape", required: false, description: "Pilihan: square, portrait, landscape, hd, wide" },
    { name: "seed", required: false, description: "seed" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/ai/text2img", 'GET', values, cdn);
  }
};
