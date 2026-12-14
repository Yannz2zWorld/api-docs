'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Fake Global ML",
  category: "Maker",
  path: "/api/maker/globalml",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Fake Global ML.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "name", required: true, description: "Nama" },
    { name: "rank", required: false, example: "1", description: "rank" },
    { name: "points", required: false, description: "points" },
    { name: "matches", required: false, description: "matches" },
    { name: "points2", required: false, description: "points2" },
    { name: "matches2", required: false, description: "matches2" },
    { name: "imageUrl", required: false, example: "https://httpbin.org/image/jpeg", description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/globalml", 'GET', values, cdn);
  }
};
