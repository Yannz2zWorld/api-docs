'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Auralys V3",
  category: "Maker",
  path: "/api/maker/auralys",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Auralys V3.",
  parameters: [
    { name: "format", required: false, description: "format" },
    { name: "songs", required: false, description: "songs" },
    { name: "cut", required: false, description: "Pilihan: 1, 0" },
    { name: "imageUrl", required: true, example: "https://httpbin.org/image/jpeg", description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/auralys-v3", 'GET', values, cdn);
  }
};
