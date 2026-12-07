'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Image to PDF",
  category: "Tools",
  path: "/api/tools/img2pdf",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Konversi file gambar yang diupload langsung menjadi dokumen PDF",
  parameters: [{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"image","required":false,"description":"link file (gambar / video / audio)"},{"name":"images","required":false,"description":"link file (gambar / video / audio)"},{"name":"filename","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/img2pdf", 'POST', values, cdn, ["file","image","images"]);
  }
};
