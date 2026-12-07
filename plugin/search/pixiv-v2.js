'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Pixiv",
  category: "Search",
  path: "/api/search/pixiv-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari ilustrasi dan manga di Pixiv berdasarkan kata kunci.",
  parameters: [{"name":"q","required":true,"example":"cat","description":"Kata kunci pencarian karya seni di Pixiv"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/pixiv", 'GET', values, cdn);
  }
};
