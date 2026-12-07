'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Otakudesu Batch Download",
  category: "Anime",
  path: "/api/anime/otakudesu/batch",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan kumpulan link download batch untuk seluruh episode anime di Otakudesu",
  parameters: [{"name":"slug","required":true,"example":"naruto-shippuden-batch-sub-indo"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/otakudesu/batch", 'GET', values, cdn);
  }
};
