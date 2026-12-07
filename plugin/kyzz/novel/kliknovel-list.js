'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kliknovel List",
  category: "Novel",
  path: "/api/novel/kliknovel/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar katalog novel terjemahan di Kliknovel dengan halaman (pagination)",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/kliknovel/list", 'GET', values, cdn);
  }
};
