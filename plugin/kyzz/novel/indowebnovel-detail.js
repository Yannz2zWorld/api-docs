'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Indowebnovel Detail",
  category: "Novel",
  path: "/api/novel/indowebnovel/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil sinopsis, status, info genre, dan seluruh daftar chapter novel di Indowebnovel",
  parameters: [{"name":"slug","required":true,"example":"shadow-slave"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/indowebnovel/detail", 'GET', values, cdn);
  }
};
