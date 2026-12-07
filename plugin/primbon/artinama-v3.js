'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Primbon Arti Nama",
  category: "Primbon",
  path: "/api/primbon/artinama-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Mencari arti dan makna kepribadian nama",
  parameters: [{"name":"nama","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/primbon/artinama", 'GET', values, cdn);
  }
};
