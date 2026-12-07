'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CNN Indonesia Detail",
  category: "Berita",
  path: "/api/news/cnn/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil teks isi artikel lengkap dari tautan berita CNN Indonesia",
  parameters: [{"name":"url","required":true,"example":"https://www.cnnindonesia.com/nasional/20261031194912-20-1421843/gunung-anak-krakatau-erupsi-malam-ini-masyarakat-diimbau-tenang"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/cnn/detail", 'GET', values, cdn);
  }
};
