'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Type",
  category: "Anime",
  path: "/api/anime/aniwaves/type",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime berdasarkan tipe",
  parameters: [{"name":"type","required":true,"example":"tv-series","description":"pilihan: tv-series, movies, ova, ona, special, music"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/type", 'GET', values, cdn);
  }
};
