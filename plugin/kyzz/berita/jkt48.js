'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "JKT48 News & Live Updates",
  category: "Berita",
  path: "/api/news/jkt48",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Informasi terbaru JKT48: berita resmi, jadwal teater, dan live streaming (Showroom & IDN Live)",
  parameters: [{"name":"type","required":false,"example":"all","description":"pilihan: all, live, news, theater"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/jkt48", 'GET', values, cdn);
  }
};
