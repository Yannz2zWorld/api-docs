'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "MyInstants Search",
  category: "Search",
  path: "/api/search/myinstants-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari sound effect dari MyInstants",
  parameters: [{"name":"q","required":true,"example":"vine boom","description":"Keyword sound effect"},{"name":"limit","required":false,"example":"10","description":"Jumlah hasil (max 50)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/myinstants", 'GET', values, cdn);
  }
};
