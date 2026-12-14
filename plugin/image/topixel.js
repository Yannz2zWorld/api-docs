'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "To Pixel Art",
  category: "Image",
  path: "/api/image/topixel",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Convert photos into retro 16-bit pixel art.",
  parameters: [
    {name: "image",required: false,description: "image"},
    {name: "prompt",required: false,description: "prompt"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/topixel', 'POST', values, cdn);
  }
};
