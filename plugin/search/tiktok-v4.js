'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "TikTok Search",
  category: "Search",
  path: "/api/search/tiktok-v4",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari video TikTok langsung dari web sTikTok asli (scrape endpoint search TikTok).",
  parameters: [{"name":"q","required":true,"example":"preset alight motion","description":"Keyword pencarian"},{"name":"count","required":false,"example":"10","description":"Jumlah hasil (default 10, maks 30)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/v2/tiktok", 'GET', values, cdn);
  }
};
