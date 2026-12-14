'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Chat ML",
  category: "Maker",
  path: "/api/maker/chatml",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Chat ML.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "name", required: true, description: "Nama" },
    { name: "text", required: false, description: "Teks" },
    { name: "tag", required: false, description: "tag" },
    { name: "rank", required: false, description: "Pilihan: imo, glory" },
    { name: "imageUrl", required: false, description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/chatml", 'GET', values, cdn);
  }
};
