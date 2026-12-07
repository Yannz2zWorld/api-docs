'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "SoftKomik Type",
  category: "Manga",
  path: "/api/manga/softkomik/type",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Filter komik berdasarkan tipe",
  parameters: [{"name":"type","required":true,"example":"manhwa","description":"pilihan: manga, manhwa, manhua"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/manga/softkomik/type", 'GET', values, cdn);
  }
};
