'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sfile Downloader",
  category: "Downloader",
  path: "/api/download/sfile",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil file dari Sfile.co / Sfile.mobi dan hasilkan link download langsung",
  parameters: [{"name":"url","required":true,"example":"https://sfile.co/MvGzmxsdOnX"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/sfile", 'GET', values, cdn);
  }
};
