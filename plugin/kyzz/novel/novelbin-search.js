'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NovelBin Search",
  category: "Novel",
  path: "/api/novel/novelbin/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mencari novel di NovelBin berdasarkan kata kunci (query)",
  parameters: [{"name":"query","required":true,"example":"shadow"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/novelbin/search", 'GET', values, cdn);
  }
};
