'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "OCR Text Extractor V2",
  category: "Tools",
  path: "/api/tools/ocr-v2",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ekstrak teks dari gambar menggunakan OnlineOCR.net (Optical Character Recognition)",
  parameters: [{"name":"image","required":false,"description":"link file (gambar / video / audio)"},{"name":"lang","required":false,"example":"ENGLISH"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/ocr", 'POST', values, cdn, ["image"]);
  }
};
