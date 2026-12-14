'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Iqc Dark",
  category: "Maker",
  path: "/api/maker/iqcdark",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Iqc Dark.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "time", required: false, description: "time" },
    { name: "image", required: false, example: "https://httpbin.org/image/jpeg", description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/iqcdark", 'GET', values, cdn);
  }
};
