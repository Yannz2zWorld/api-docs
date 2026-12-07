'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Detik News Detail",
  category: "Berita",
  path: "/api/news/detik/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil teks isi artikel lengkap dari tautan berita Detik.com",
  parameters: [{"name":"url","required":true,"example":"https://news.detik.com/berita/d-8732864/menkop-ajak-icmi-wujudkan-koperasi-kemandirian-umat-ekonomi-kerakyatan"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/detik/detail", 'GET', values, cdn);
  }
};
