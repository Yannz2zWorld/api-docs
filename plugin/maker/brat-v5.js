'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Brat Image Generator",
  category: "Maker",
  path: "/api/maker/brat-v5",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Brat Image Generator.",
  parameters: [
    { name: "raw", required: false, description: "raw" },
    { name: "text", required: true, description: "Teks" },
    { name: "emoji", required: false, description: "Pilihan: apple, google, twitter" },
    { name: "lower", required: false, description: "Pilihan: 1, 0" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/brat", 'GET', values, cdn);
  }
};
