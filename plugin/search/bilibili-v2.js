'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Bilibili Search",
  category: "Search",
  path: "/api/search/bilibili-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari anime/video di Bstation (Bilibili TV)",
  parameters: [{"name":"q","required":true,"example":"naruto","description":"Kata kunci pencarian"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/bilibili", 'GET', values, cdn);
  }
};
