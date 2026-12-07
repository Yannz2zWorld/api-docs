'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "OCR",
  category: "Tools",
  path: "/api/tools/ocr-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Optical Character Recognition (Extract text from image)",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/ocr", 'GET', values, cdn);
  }
};
