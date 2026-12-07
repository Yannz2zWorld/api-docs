'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "IQC Hitam",
  category: "Canvas",
  path: "/api/canvas/iqc-hitam",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar chat bubble iPhone tema hitam, bisa teks aja atau teks + gambar",
  parameters: [{"name":"image","required":false,"description":"link file (gambar / video / audio)"},{"name":"text","required":true,"example":"Earth without art is just \"eh\""},{"name":"time","required":false,"example":"16.34"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/iqc-hitam", 'POST', values, cdn, ["image"]);
  }
};
