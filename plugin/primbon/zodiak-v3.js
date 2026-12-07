'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Primbon Zodiak",
  category: "Primbon",
  path: "/api/primbon/zodiak-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Ramalan zodiak astrologi bulanan",
  parameters: [{"name":"zodiak","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/primbon/zodiak", 'GET', values, cdn);
  }
};
