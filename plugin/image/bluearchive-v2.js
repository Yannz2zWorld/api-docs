'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Bluearchive",
  category: "Image",
  path: "/api/image/bluearchive-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Random gambar karakter Blue Archive anime, diambil dari repositori gambar secara acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/random/bluearchive", 'GET', values, cdn);
  }
};
