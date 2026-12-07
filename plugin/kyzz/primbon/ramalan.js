'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ramalan Harian",
  category: "Primbon",
  path: "/api/primbon/ramalan",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ramalan harian lengkap: cinta, rezeki, karir, kesehatan, angka & warna beruntung berdasarkan tanggal + zodiak opsional",
  parameters: [{"name":"tanggal","required":false,"example":"2025-07-17"},{"name":"zodiak","required":false,"example":"Scorpio","description":"pilihan: Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/primbon/ramalan", 'GET', values, cdn);
  }
};
