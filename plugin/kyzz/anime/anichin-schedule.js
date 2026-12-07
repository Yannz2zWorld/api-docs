'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Anichin Schedule V2",
  category: "Anime",
  path: "/api/anime/anichin/schedule-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Jadwal rilis episode donghua dari Anichin. Kosongkan day untuk ambil jadwal seluruh minggu (dikelompokkan per hari), atau isi day untuk ambil satu hari saja",
  parameters: [{"name":"day","required":false,"example":"wednesday","description":"pilihan: sunday, monday, tuesday, wednesday, thursday, friday, saturday"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/anichin/schedule", 'GET', values, cdn);
  }
};
