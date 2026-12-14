'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Poster Music",
  category: "Canvas",
  path: "/api/canvas/postermusic-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin gambar Poster Music.",
  parameters: [
    { name: "json", required: true, description: "json" },
    { name: "songs", required: false, description: "songs" },
    { name: "cutout", required: false, description: "Pilihan: 1, 0" },
    { name: "image", required: false, description: "Link gambar" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/canvas/postermusic", 'GET', values, cdn);
  }
};
