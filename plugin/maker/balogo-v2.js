'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Blue Archive Logo",
  category: "Maker",
  path: "/api/maker/balogo-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generator logo style Blue Archive dengan teks custom, efek halo anime, dan font khas game aesthetic kualitas HD.",
  parameters: [{"name":"left","required":true},{"name":"right","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/balogo", 'GET', values, cdn);
  }
};
