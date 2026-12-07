'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Genre",
  category: "Anime",
  path: "/api/anime/aniwaves/genre",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime berdasarkan genre",
  parameters: [{"name":"genre","required":true,"example":"action"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/genre", 'GET', values, cdn);
  }
};
