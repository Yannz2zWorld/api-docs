'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Pinterest Sticker Pack",
  category: "Maker",
  path: "/api/maker/pinterest-sticker",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Pinterest Sticker Pack.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" },
    { name: "count", required: false, description: "count" },
    { name: "format", required: false, example: "json", description: "Pilihan: json, zip" },
    { name: "fit", required: false, description: "Pilihan: contain, cover" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/pinterest-sticker", 'GET', values, cdn);
  }
};
