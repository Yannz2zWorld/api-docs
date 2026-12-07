'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Asmaul Husna",
  category: "Islamic",
  path: "/api/islamic/asmaul-husna",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "99 Nama Allah (Asmaul Husna) lengkap arab, latin, dan arti ID/EN. Kosongkan nomor untuk ambil semua data",
  parameters: [{"name":"nomor","required":false,"example":"12"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/islamic/asmaul-husna", 'GET', values, cdn);
  }
};
