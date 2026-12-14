'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Lumi Art",
  category: "Image",
  path: "/api/image/lumiart",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Generate triptych sky lantern festival artwork using Magic Hour AI.",
  parameters: [
    {name: "image",required: false,description: "link file (gambar / audio)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/lumiart', 'POST', values, cdn, ['image']);
  }
};
