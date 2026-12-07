'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "CapCut Template Search",
  category: "Search",
  path: "/api/search/capcut-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari template CapCut berdasarkan keyword.",
  parameters: [{"name":"q","required":true,"example":"aesthetic","description":"Keyword pencarian template"},{"name":"size","required":false,"example":"10","description":"Jumlah hasil (default 10, maks 50)"},{"name":"lang","required":false,"example":"en","description":"Kode bahasa (default en)"},{"name":"region","required":false,"example":"US","description":"Kode region (default US)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/capcut", 'GET', values, cdn);
  }
};
