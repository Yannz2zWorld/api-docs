'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "GPT Image",
  category: "Ai Image",
  path: "/api/ai-image/gpt-image",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Generate gambar AI menggunakan PicAI (GPT Image) dengan bypass limit",
  parameters: [{"name":"prompt","required":true,"example":"a cute cyberpunk cat with glowing neon eyes, futuristic city"},{"name":"ratio","required":false,"example":"1:1","description":"pilihan: 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3"},{"name":"style","required":false,"example":"cinematic","description":"pilihan: none, photo, cinematic, anime, oil, watercolor, render3d, isometric, minimal, comic, pixel, neon, vintage"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai-image/gpt-image", 'GET', values, cdn);
  }
};
