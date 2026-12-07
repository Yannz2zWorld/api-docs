'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Info Negara",
  category: "Tools",
  path: "/api/tools/info-negara",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari informasi detail tentang negara (ibu kota, bendera, koordinat, tetangga, dll)",
  parameters: [{"name":"country","required":true,"example":"Indonesia"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/info-negara", 'GET', values, cdn);
  }
};
