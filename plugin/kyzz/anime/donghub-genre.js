'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Donghub Genre",
  category: "Anime",
  path: "/api/anime/donghub/genre",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar donghua berdasarkan slug genre",
  parameters: [{"name":"slug","required":true,"example":"action"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/donghub/genre", 'GET', values, cdn);
  }
};
