'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Fake Ngl",
  category: "Canvas",
  path: "/api/canvas/fake-ngl-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Fake NGL Generator",
  parameters: [{"name":"text","required":true,"example":"Gw tuh sebenarnya ultramen","description":"Pesan ngl yang mau dibuat"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/fake-ngl", 'GET', values, cdn);
  }
};
