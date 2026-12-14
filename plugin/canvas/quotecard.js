'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Quoted Card IG Viral",
  category: "Canvas",
  path: "/api/canvas/quotecard",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin gambar Quoted Card IG Viral.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "text", required: true, description: "Teks" },
    { name: "bold", required: false, description: "Pilihan: 1, 0" },
    { name: "template", required: false, description: "Pilihan: 1, 2, 3, 4, 5" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/canvas/quotecard", 'GET', values, cdn);
  }
};
