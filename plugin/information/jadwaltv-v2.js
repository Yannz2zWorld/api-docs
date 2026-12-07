'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Jadwal Tv",
  category: "Information",
  path: "/api/information/jadwaltv-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cek jadwal acara TV Indonesia hari ini, Tersedia 12 channel populer.",
  parameters: [{"name":"channel","required":true,"example":"trans7","description":"Pilih channel TV yang ingin dicek jadwalnya"}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/jadwal-tv", 'GET', values, cdn);
  }
};
