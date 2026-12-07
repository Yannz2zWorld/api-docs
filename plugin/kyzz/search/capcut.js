'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CapCut Template Search V2",
  category: "Search",
  path: "/api/search/capcut-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari template video CapCut berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"jedag jedug"},{"name":"size","required":false,"example":"10"},{"name":"language","required":false},{"name":"region","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/capcut", 'GET', values, cdn);
  }
};
