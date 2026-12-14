'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Auvalys Poster",
  category: "Maker",
  path: "/api/maker/auvalys-poster",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Auvalys Poster.",
  parameters: [
    { name: "songs", required: false, description: "songs" },
    { name: "imageUrl", required: true, example: "https://httpbin.org/image/jpeg", description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/auvalys-poster", 'GET', values, cdn);
  }
};
