'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Instagram Story Reply",
  category: "Maker",
  path: "/api/maker/igreply",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Instagram Story Reply.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "text", required: true, description: "Teks" },
    { name: "react", required: false, description: "react" },
    { name: "time", required: false, description: "time" },
    { name: "label", required: false, description: "label" },
    { name: "imageUrl", required: false, example: "https://httpbin.org/image/jpeg", description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/igreply", 'GET', values, cdn);
  }
};
