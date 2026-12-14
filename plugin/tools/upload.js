'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Upload — Cloud Storage",
  category: "Tools",
  path: "/api/tools/upload",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Upload files or media up to 50MB and receive a short direct permanent URL (e.g. api.theresav.eu/xxxx.mp4).",
  parameters: [
    {name: "file",required: false,description: "File to upload (multipart/form-data, max 50MB)"},
    {name: "url",required: false,description: "Direct URL of a file to download and upload (max 50MB)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/upload', 'POST', values, cdn);
  }
};
