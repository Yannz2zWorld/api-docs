'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Upscale",
  category: "Tools",
  path: "/api/tools/upscale-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Upscale quality images using iLoveIMG AI",
  parameters: [{"name":"url","required":true},{"name":"scale","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/ai/upscale", 'GET', values, cdn);
  }
};
