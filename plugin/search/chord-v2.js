'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Chord Gitar & Lirik",
  category: "Search",
  path: "/api/search/chord-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cari kunci gitar dasar (chord) dan lirik lagu lengkap langsung dari database chord asli",
  parameters: [{"name":"q","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/chord", 'GET', values, cdn);
  }
};
