'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Updated",
  category: "Anime",
  path: "/api/anime/aniwaves/updated",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime yang baru saja diperbarui",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/updated", 'GET', values, cdn);
  }
};
