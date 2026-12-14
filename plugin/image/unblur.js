'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Unblur Image AI",
  category: "Image",
  path: "/api/image/unblur",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Clarify, unblur, and sharpen blurry photos seamlessly with AI.",
  parameters: [
    {name: "image",required: true,description: "link file (gambar / audio)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/unblur', 'POST', values, cdn, ['image']);
  }
};
