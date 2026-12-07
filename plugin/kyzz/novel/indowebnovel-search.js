'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Indowebnovel Search",
  category: "Novel",
  path: "/api/novel/indowebnovel/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari novel terjemahan bahasa Indonesia di Indowebnovel",
  parameters: [{"name":"query","required":true,"example":"slave"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/indowebnovel/search", 'GET', values, cdn);
  }
};
