'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Waifu",
  category: "Image",
  path: "/api/image/waifu-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Random waifu beautiful",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/random/waifu", 'GET', values, cdn);
  }
};
