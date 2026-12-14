'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Optical Character Recognition (OCR)",
  category: "Tools",
  path: "/api/tools/ocr",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Extract text and numbers from uploaded images using a Deep-Learning OCR Engine (POST multipart/form-data).",
  parameters: [
    {name: "image",required: false,description: "image"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/ocr', 'POST', values, cdn);
  }
};
