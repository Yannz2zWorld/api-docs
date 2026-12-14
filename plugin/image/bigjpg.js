'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "BigJPG AI Image Upscaler",
  category: "Image",
  path: "/api/image/bigjpg",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Upscale and denoise anime or photo images up to 4x using BigJPG AI.",
  parameters: [
    {name: "image",required: true,description: "link file (gambar / audio)"},
    {name: "x2",required: false,description: "Scale factor (default: 2)"},
    {name: "style",required: false,description: "Image style: 'photo' (regular photo) or 'art' (anime/vector/2D art)"},
    {name: "noise",required: false,description: "Noise reduction level: 'none', 'low', 'medium', 'high' (default), 'highest'"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/bigjpg', 'POST', values, cdn, ['image']);
  }
};
