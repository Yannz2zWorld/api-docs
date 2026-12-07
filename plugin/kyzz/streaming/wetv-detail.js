'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WeTV Detail",
  category: "Streaming",
  path: "/api/streaming/wetv/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan informasi lengkap judul drama/film WeTV beserta seluruh daftar episode dan cuplikan trailer",
  parameters: [{"name":"cid","required":true,"example":"tn57v4wrc6xihiz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/wetv/detail", 'GET', values, cdn);
  }
};
