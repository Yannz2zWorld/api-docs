'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WTR-Lab Home",
  category: "Novel",
  path: "/api/novel/wtrlab/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil novel trending, harian, baru diupdate, & random dari beranda WTR-Lab",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/wtrlab/home", 'GET', values, cdn);
  }
};
