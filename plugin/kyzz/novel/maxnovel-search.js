'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Maxnovel Search",
  category: "Novel",
  path: "/api/novel/maxnovel/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari buku novel di MaxNovel berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"miliarder"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/maxnovel/search", 'GET', values, cdn);
  }
};
