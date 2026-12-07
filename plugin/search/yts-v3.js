'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "YouTube Search",
  category: "Search",
  path: "/api/search/yts-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari video YouTube",
  parameters: [{"name":"query","required":true,"example":"Dj Like Boom Pa","description":"Kata kunci pencarian video"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/v2/youtube", 'GET', values, cdn);
  }
};
