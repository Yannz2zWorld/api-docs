'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cari Chord & Kunci Gitar",
  category: "Search",
  path: "/api/search/chord",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari chord, kunci gitar, dan lirik lagu Indonesia & mancanegara",
  parameters: [{"name":"query","required":true,"example":"komang"},{"name":"category","required":false,"example":"chord","description":"pilihan: chord, lirik, all"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/chord", 'GET', values, cdn);
  }
};
