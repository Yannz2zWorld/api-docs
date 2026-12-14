'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DeepFakeMaker Watermark Remover",
  category: "Image",
  path: "/api/image/deepfakemaker",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Remove watermarks, logos, text, stamps, or subtitles from images using DeepFakeMaker FLUX Dev inpainting AI.",
  parameters: [
    {name: "image",required: true,description: "link file (gambar / audio)"},
    {name: "extra",required: false,description: "Type of element to remove: 'watermark' (default), 'text', 'logo', 'stamp', 'subtitle', 'all'"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/deepfakemaker', 'POST', values, cdn, ['image']);
  }
};
