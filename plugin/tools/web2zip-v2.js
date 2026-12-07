'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Web to zip",
  category: "Tools",
  path: "/api/tools/web2zip-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Clone website menjadi file ZIP.",
  parameters: [{"name":"url","required":true,"example":"https://google.com","description":"URL website yang ingin dicopy"}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/web2zip", 'GET', values, cdn);
  }
};
