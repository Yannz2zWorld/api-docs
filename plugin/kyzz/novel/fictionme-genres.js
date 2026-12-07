'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FictionMe Genres",
  category: "Novel",
  path: "/api/novel/fictionme/genres",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan seluruh daftar genre yang tersedia di FictionMe",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/fictionme/genres", 'GET', values, cdn);
  }
};
