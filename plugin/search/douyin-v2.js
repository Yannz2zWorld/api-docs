'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Douyin",
  category: "Search",
  path: "/api/search/douyin-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari video di Douyin",
  parameters: [{"name":"keyword","required":true,"example":"song","description":"Kata kunci pencarian video"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/douyin", 'GET', values, cdn);
  }
};
