'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Stumble Guys News",
  category: "Games",
  path: "/api/game/stumble/news",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Berita resmi dalam game Stumble Guys",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/stumble/news", 'GET', values, cdn);
  }
};
