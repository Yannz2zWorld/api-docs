'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Samehadaku Schedule V2",
  category: "Anime",
  path: "/api/anime/samehadaku/schedule-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Get weekly anime release schedule categorized by days from Samehadaku",
  parameters: [{"name":"day","required":false,"description":"pilihan: senin, selasa, rabu, kamis, jumat, sabtu, minggu"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/samehadaku/schedule", 'GET', values, cdn);
  }
};
