'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Compress Image",
  category: "Tools",
  path: "/api/tools/compress-image",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Kompres ukuran file gambar (PNG / JPEG / WebP) langsung dari upload file",
  parameters: [{"name":"file","required":false,"description":"link file (gambar / video / audio)"},{"name":"image","required":false,"description":"link file (gambar / video / audio)"},{"name":"type","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/compress-image", 'POST', values, cdn, ["file","image"]);
  }
};
