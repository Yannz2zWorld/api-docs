'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Happymod Search",
  category: "Search",
  path: "/api/search/happymod-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari aplikasi dan game MOD gratis dari HappyMod lengkap dengan versi dan link download.",
  parameters: [{"name":"q","required":true,"example":"roblox","description":"Kata kunci pencarian aplikasi/game MOD di HappyMod"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/happymod", 'GET', values, cdn);
  }
};
