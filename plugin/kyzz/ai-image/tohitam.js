'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "To Hitam",
  category: "Ai Image",
  path: "/api/ai-image/tohitam",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Ubah warna kulit pada gambar menjadi gelap / tan eksotis",
  parameters: [{"name":"media","required":true,"description":"link file (gambar / video / audio)"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/tohitam", 'POST', values, cdn, ["media"]);
  }
};
