'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Niat Sholat",
  category: "Islamic",
  path: "/api/islamic/niat-sholat",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Niat shalat fardhu 5 waktu (Subuh, Dzuhur, Ashar, Maghrib, Isha) beserta arab, latin, dan terjemahan",
  parameters: [{"name":"waktu","required":true,"example":"subuh","description":"pilihan: subuh, dzuhur, ashar, maghrib, isha"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/islamic/niat-sholat", 'GET', values, cdn);
  }
};
