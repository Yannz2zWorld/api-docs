'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Jadwal Sholat",
  category: "Islamic",
  path: "/api/islamic/jadwal-sholat",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Jadwal waktu shalat hari ini untuk seluruh kota/wilayah di Indonesia",
  parameters: [{"name":"wilayah","required":true,"example":"Jakarta Pusat"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/islamic/jadwal-sholat", 'GET', values, cdn);
  }
};
