'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Brat Video Generator V2",
  category: "Maker",
  path: "/api/maker/bratvideo-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Brat Video Generator V2.",
  parameters: [
    { name: "text", required: true, description: "Teks" },
    { name: "theme", required: false, example: "black", description: "Pilihan: white, black, green" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/bratvideov2", 'GET', values, cdn);
  }
};
