'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Cuaca",
  category: "Information",
  path: "/api/information/cuaca-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "API cuaca berdasarkan nama kota menggunakan Open-Meteo. Mengembalikan suhu, angin, kode cuaca, dan lokasi.",
  parameters: [{"name":"kota","required":true,"description":"Nama kota yang ingin dicek cuacanya (contoh: Jakarta, Surabaya, Bandung)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/search/cuaca", 'GET', values, cdn);
  }
};
