'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Ongoing",
  category: "Anime",
  path: "/api/anime/aniwaves/ongoing",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime yang statusnya masih ongoing",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/ongoing", 'GET', values, cdn);
  }
};
