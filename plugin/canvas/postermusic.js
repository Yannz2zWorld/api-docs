'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Poster Music 3",
  category: "Canvas",
  path: "/api/canvas/postermusic",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin gambar Poster Music 3.",
  parameters: [
    { name: "format", required: false, description: "format" },
    { name: "url", required: true, example: "https://httpbin.org/image/jpeg", description: "Link" },
    { name: "text", required: false, description: "Teks" },
    { name: "song", required: false, description: "song" },
    { name: "type", required: false, description: "type" },
    { name: "duration", required: false, description: "duration" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/canvas/postermusic3", 'GET', values, cdn);
  }
};
