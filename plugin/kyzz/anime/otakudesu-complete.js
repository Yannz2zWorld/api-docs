'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Otakudesu Complete Anime",
  category: "Anime",
  path: "/api/anime/otakudesu/complete",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime yang sudah tamat (complete) di Otakudesu",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/otakudesu/complete", 'GET', values, cdn);
  }
};
