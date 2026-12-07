'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Pinterest Downloader v2",
  category: "Downloader",
  path: "/api/download/pinterest-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Download gambar dari url hasil /api/search/pinterest-v2 (khusus host i.pinimg.com, bukan url pin.it/pinterest.com)",
  parameters: [{"name":"url","required":true,"example":"https://i.pinimg.com/originals/48/fe/75/48fe755aa57956af421a3901489d6e9f.jpg"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/download/pinterest-v2", 'GET', values, cdn);
  }
};
