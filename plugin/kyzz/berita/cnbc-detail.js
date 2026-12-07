'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CNBC Indonesia Detail",
  category: "Berita",
  path: "/api/news/cnbc/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil teks isi artikel lengkap dari tautan berita CNBC Indonesia",
  parameters: [{"name":"url","required":true,"example":"https://www.cnbcindonesia.com/news/20261031171854-4-781161/xi-jinping-bersih-bersih-internal-partai-33-pejabat-dipecat"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/cnbc/detail", 'GET', values, cdn);
  }
};
