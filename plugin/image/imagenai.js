'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "ImagenAI 23 Style",
  category: "Image",
  path: "/api/image/imagenai",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "High quality text-to-image generator powered by VidFlow ImagenAI with 23 artistic styles.",
  parameters: [
    {name: "prompt",required: true,example: "cyberpunk sports car in tokyo rain",description: "Text prompt describing the desired image"},
    {name: "style",required: false,example: "NO_STYLE",description: "Artistic style to apply (default: NO_STYLE)"},
    {name: "width",required: false,description: "Image width in pixels (default: 512)"},
    {name: "height",required: false,description: "Image height in pixels (default: 512)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/imagenai', 'GET', values, cdn);
  }
};
