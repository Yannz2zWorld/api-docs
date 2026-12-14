'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "iLoveIMG Upscale",
  category: "Tools",
  path: "/api/tools/iloveimg",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "iLoveIMG Upscale.",
  parameters: [
    { name: "url", required: true, description: "Link" },
    { name: "scale", required: false, description: "Pilihan: 2, 4" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/iloveimg", 'GET', values, cdn);
  }
};
