'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Poster Music Video",
  category: "Canvas",
  path: "/api/canvas/postermusicvid",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin gambar Poster Music Video.",
  parameters: [
    { name: "songs", required: false, description: "songs" },
    { name: "duration", required: false, example: "10", description: "duration" },
    { name: "image", required: false, example: "https://httpbin.org/image/jpeg", description: "Link gambar" },
    { name: "taskId", required: false, description: "taskId" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/canvas/postermusicvid", 'GET', values, cdn);
  }
};
