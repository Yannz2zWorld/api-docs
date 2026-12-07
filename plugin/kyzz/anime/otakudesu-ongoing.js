'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Otakudesu Ongoing Anime",
  category: "Anime",
  path: "/api/anime/otakudesu/ongoing",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar anime yang sedang tayang (ongoing) di Otakudesu",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/otakudesu/ongoing", 'GET', values, cdn);
  }
};
