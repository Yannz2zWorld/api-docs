'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Episodes",
  category: "Anime",
  path: "/api/anime/aniwaves/episodes",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar episode lengkap anime berdasarkan anime ID",
  parameters: [{"name":"id","required":true,"example":"76396"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/episodes", 'GET', values, cdn);
  }
};
