'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kliknovel Detail",
  category: "Novel",
  path: "/api/novel/kliknovel/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail novel, sinopsis, dan daftar bab di Kliknovel",
  parameters: [{"name":"slug","required":true,"example":"dracula"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/kliknovel/detail", 'GET', values, cdn);
  }
};
