'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "MangaTown Latest Releases",
  category: "Manga",
  path: "/api/manga/mangatown/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar rilis manga terbaru dalam bahasa Inggris dari MangaTown",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/mangatown/latest", 'GET', values, cdn);
  }
};
