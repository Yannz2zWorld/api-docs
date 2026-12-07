'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Otakudesu Schedule",
  category: "Anime",
  path: "/api/anime/otakudesu/schedule",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan jadwal rilis tayang anime harian di Otakudesu",
  parameters: [{"name":"day","required":false,"example":"Senin","description":"pilihan: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu, Random"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/otakudesu/schedule", 'GET', values, cdn);
  }
};
