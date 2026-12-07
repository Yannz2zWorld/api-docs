'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "BMKG Gempa Terkini",
  category: "Information",
  path: "/api/information/gempa-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Data gempa bumi terbaru dan terkini di wilayah Indonesia langsung dari BMKG resmi",
  parameters: [],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/gempa-bmkg", 'GET', values, cdn);
  }
};
