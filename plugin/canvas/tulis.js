'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Canvas Tulis",
  category: "Canvas",
  path: "/api/canvas/tulis",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin gambar Canvas Tulis.",
  parameters: [
    { name: "format", required: false, description: "format" },
    { name: "json", required: false, description: "json" },
    { name: "text", required: true, description: "Teks" },
    { name: "scale", required: false, description: "Pilihan: 1, 2, 3, 4" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/canvas/tulis", 'GET', values, cdn);
  }
};
