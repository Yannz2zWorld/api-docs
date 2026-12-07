'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Ssweb",
  category: "Tools",
  path: "/api/tools/ssweb-v4",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Screenshot website",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/ssweb", 'GET', values, cdn);
  }
};
