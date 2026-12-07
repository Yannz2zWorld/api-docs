'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Pixiv Search",
  category: "Search",
  path: "/api/search/pixiv",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari artwork & anime art dari Pixiv",
  parameters: [{"name":"query","required":true,"example":"genshin"},{"name":"page","required":false,"example":"1"},{"name":"limit","required":false,"example":"10"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/pixiv", 'GET', values, cdn);
  }
};
