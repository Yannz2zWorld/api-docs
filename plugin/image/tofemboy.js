'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "To Femboy",
  category: "Image",
  path: "/api/image/tofemboy",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Transform photos into feminine maid femboys whilst preserving facial identity.",
  parameters: [
    {name: "image",required: false,description: "link file (gambar / audio)"},
    {name: "prompt",required: false,description: "prompt"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/tofemboy', 'POST', values, cdn, ['image']);
  }
};
