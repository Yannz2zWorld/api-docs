'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Jadwal Sholat",
  category: "Information",
  path: "/api/information/jadwalsholat-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Jadwal waktu sholat harian 5 waktu lengkap berdasarkan nama kota di Indonesia",
  parameters: [{"name":"kota","required":false,"example":"jakarta"}],
  async run({ values, cdn }) {
    return proxyDinonic("/islamic/jadwal-sholat", 'GET', values, cdn);
  }
};
