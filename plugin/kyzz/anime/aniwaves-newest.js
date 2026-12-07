'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Newest",
  category: "Anime",
  path: "/api/anime/aniwaves/newest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime terbaru yang baru ditambahkan",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/newest", 'GET', values, cdn);
  }
};
