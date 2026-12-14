'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "IQC iPhone",
  category: "Maker",
  path: "/api/maker/iqc-v5",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin IQC iPhone.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "text", required: true, description: "Teks" },
    { name: "sticker", required: false, description: "Pilihan: 0, 1" },
    { name: "image", required: false, description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/iqc5", 'GET', values, cdn);
  }
};
