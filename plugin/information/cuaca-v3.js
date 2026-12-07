'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Cuaca",
  category: "Information",
  path: "/api/information/cuaca-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cek cuaca terkini suatu kota — suhu, kelembaban, kecepatan angin, kondisi langit, dan prakiraan hari ini.",
  parameters: [{"name":"city","required":true,"example":"Jakarta","description":"Nama kota yang ingin dicek cuacanya (contoh: Jakarta, Surabaya, Tokyo)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/cuaca", 'GET', values, cdn);
  }
};
