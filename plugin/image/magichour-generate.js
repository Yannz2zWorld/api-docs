'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Magic Hour AI Image Generator",
  category: "Image",
  path: "/api/image/magichour/generate",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate high-quality AI images from text prompt with customisable styles, aspect ratio, models (default, flux-schnell, flux-2-klein), and resolutions.",
  parameters: [
    {name: "prompt",required: true,description: "Text prompt for image generation"},
    {name: "aspect_ratio",required: false,example: "16:9",description: "Image aspect ratio (default: 16:9)"},
    {name: "tool",required: false,example: "ai-photo-generator",description: "Visual art style"},
    {name: "model",required: false,example: "default",description: "AI model used (default: default)"},
    {name: "resolution",required: false,example: "auto",description: "Image resolution (default: auto)"},
    {name: "image_count",required: false,example: "1",description: "Number of images to generate (default: 1)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/magichour/generate', 'GET', values, cdn);
  }
};
