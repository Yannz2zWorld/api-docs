'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "PDF to Image",
  category: "Tools",
  path: "/api/tools/pdf2img",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Konversi file PDF yang diupload menjadi file Gambar (PNG/JPEG) atau arsip ZIP",
  parameters: [{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"pdf","required":false,"description":"link file (gambar / video / audio)"},{"name":"document","required":false,"description":"link file (gambar / video / audio)"},{"name":"page","required":false},{"name":"format","required":false,"description":"pilihan: png, jpeg"},{"name":"scale","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/pdf2img", 'POST', values, cdn, ["file","pdf","document"]);
  }
};
