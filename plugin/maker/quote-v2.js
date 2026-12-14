'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Quote Highlight",
  category: "Maker",
  path: "/api/maker/quote-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Quote Highlight.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "text", required: true, description: "Teks" },
    { name: "align", required: false, description: "Pilihan: justify, kiri" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/quote", 'GET', values, cdn);
  }
};
