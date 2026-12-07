'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Maxnovel Detail",
  category: "Novel",
  path: "/api/novel/maxnovel/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail buku novel, sinopsis, dan daftar bab di MaxNovel",
  parameters: [{"name":"id","required":true,"example":"67e37016b13d802f41eede62"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/maxnovel/detail", 'GET', values, cdn);
  }
};
