'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "SoftKomik Latest",
  category: "Manga",
  path: "/api/manga/softkomik/latest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Komik update terbaru",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/softkomik/latest", 'GET', values, cdn);
  }
};
