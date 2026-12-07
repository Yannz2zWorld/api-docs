'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Otakudesu Anime Detail",
  category: "Anime",
  path: "/api/anime/otakudesu/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan informasi lengkap anime beserta daftar episode dan link batch di Otakudesu",
  parameters: [{"name":"slug","required":true,"example":"sayonara-lara-sub-indo"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/otakudesu/detail", 'GET', values, cdn);
  }
};
