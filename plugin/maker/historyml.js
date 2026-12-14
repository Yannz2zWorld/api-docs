'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "History ML",
  category: "Maker",
  path: "/api/maker/historyml",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin History ML.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "stars", required: false, description: "stars" },
    { name: "kill", required: false, description: "kill" },
    { name: "death", required: false, description: "death" },
    { name: "assist", required: false, description: "assist" },
    { name: "imageUrl", required: true, description: "Link gambar" },
    { name: "Bintang", required: false, description: "Bintang" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/historyml", 'GET', values, cdn);
  }
};
