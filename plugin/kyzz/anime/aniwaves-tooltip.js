'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Tooltip",
  category: "Anime",
  path: "/api/anime/aniwaves/tooltip",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan ringkasan quick-info anime untuk tooltip berdasarkan anime ID",
  parameters: [{"name":"id","required":true,"example":"76396"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/tooltip", 'GET', values, cdn);
  }
};
