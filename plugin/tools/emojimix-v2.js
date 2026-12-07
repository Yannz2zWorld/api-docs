'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Emoji Mix",
  category: "Tools",
  path: "/api/tools/emojimix-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Mixed emoji generator",
  parameters: [{"name":"emoji1","required":true},{"name":"emoji2","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/emojimix", 'GET', values, cdn);
  }
};
