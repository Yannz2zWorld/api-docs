'use strict';
const { proxyNexray } = require('../../lib/nexrayProxy');

module.exports = {
  name: 'Ocr-Image',
  category: 'Tools',
  path: '/api/tools/ocr',
  method: 'GET',
  premium: false,
  source: 'nexray',
  description: 'Mengambil teks dari gambar menggunakan ocr',
  parameters: [{"name": "url", "required": true}],
  async run({ values, cdn }) {
    return proxyNexray('/tools/ocr', 'GET', values, cdn);
  }
};
