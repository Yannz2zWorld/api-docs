'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "TikTok Search V2",
  category: "Search",
  path: "/api/search/tiktok-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari video TikTok berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"Supra mk4"},{"name":"q","required":false},{"name":"count","required":false},{"name":"region","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/tiktok", 'GET', values, cdn);
  }
};
