'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Sfile Search",
  category: "Search",
  path: "/api/search/sfile-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Pencarian file, APK, mod, dan dokumen di Sfile.co",
  parameters: [{"name":"q","required":true},{"name":"page","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/sfile", 'GET', values, cdn);
  }
};
