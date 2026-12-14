'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Phototune AI Watermark Remover",
  category: "Image",
  path: "/api/image/phototune",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Erase watermarks, stamps, and unwanted objects from images seamlessly with Phototune AI.",
  parameters: [
    {name: "image",required: true,description: "link file (gambar / audio)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/phototune', 'POST', values, cdn, ['image']);
  }
};
