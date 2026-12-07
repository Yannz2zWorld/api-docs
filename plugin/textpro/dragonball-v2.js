'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Dragonball",
  category: "Textpro",
  path: "/api/textpro/dragonball-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate teks bergaya Dragon Ball dengan background Shenron.",
  parameters: [{"name":"text","required":true,"example":"DRAGONBALL","description":"Teks yang akan dirender gaya Dragon Ball"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/dragonball", 'GET', values, cdn);
  }
};
