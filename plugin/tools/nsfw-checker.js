'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "NSFW Checker",
  category: "Tools",
  path: "/api/tools/nsfw-checker",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cek tingkat NSFW sebuah gambar.",
  parameters: [{"name":"url","required":true,"example":"https://i.ibb.co.com/ZzQmb5qn/4f053443-ad1a-449e-8533-3bdc4265f997.jpg","description":"URL gambar yang ingin dicek"}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/nsfw-check", 'GET', values, cdn);
  }
};
