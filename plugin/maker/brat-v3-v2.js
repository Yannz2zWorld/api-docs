'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Brat",
  category: "Maker",
  path: "/api/maker/brat-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Brat text sticker and image generator",
  parameters: [{"name":"text","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/brat", 'GET', values, cdn);
  }
};
