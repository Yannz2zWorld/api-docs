'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Magic Hour AI Image Upscaler",
  category: "Image",
  path: "/api/image/magichour/upscale",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Upscale and enhance image resolution using Magic Hour AI Image Upscaler by uploading an image file (multipart/form-data).",
  parameters: [
    {name: "image",required: true,description: "Image file (multipart/form-data) to upscale"},
    {name: "scale_factor",required: false,example: "2",description: "Scale factor (default: 2)"},
    {name: "enhancement",required: false,example: "Balanced",description: "AI enhancement mode (default: Balanced)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/magichour/upscale', 'POST', values, cdn);
  }
};
