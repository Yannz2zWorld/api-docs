'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Nulis Surat",
  category: "Maker",
  path: "/api/maker/nulissurat",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Nulis Surat.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "color", required: false, example: "hitam", description: "color" },
    { name: "page", required: false, description: "page" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/nulissurat", 'GET', values, cdn);
  }
};
