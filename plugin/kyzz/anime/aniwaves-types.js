'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Types List",
  category: "Anime",
  path: "/api/anime/aniwaves/types",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan seluruh daftar tipe anime yang tersedia di Aniwaves",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/types", 'GET', values, cdn);
  }
};
