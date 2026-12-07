'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "YouTube Search",
  category: "Search",
  path: "/api/search/yts",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari video YouTube berdasarkan keyword, return detail lengkap tiap video",
  parameters: [{"name":"q","required":true,"example":"alan walker faded"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/yts", 'GET', values, cdn);
  }
};
