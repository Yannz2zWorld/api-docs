'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Bratvid",
  category: "Maker",
  path: "/api/maker/bratvid-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Brat animated video generator",
  parameters: [{"name":"text","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/bratvid", 'GET', values, cdn);
  }
};
