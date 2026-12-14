'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Remini Video HD (Upload)",
  category: "Tools",
  path: "/api/tools/video/remini",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Upload a video file to upscale and enhance resolution by 2x.",
  parameters: [
    {name: "file",required: false,description: "Video file (multipart/form-data, max 50MB)"},
    {name: "download",required: false,example: "true",description: "Stream video file directly if set to true"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/video/remini', 'POST', values, cdn);
  }
};
