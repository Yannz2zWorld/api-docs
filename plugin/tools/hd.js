'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Image Upscaler",
  category: "Tools",
  path: "/api/tools/hd",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Upscale images 2x or 4x with file upload using iLoveIMG AI.",
  parameters: [
    {name: "image",required: false,description: "image"},
    {name: "scale",required: false,example: "2",description: "scale"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/hd', 'POST', values, cdn);
  }
};
