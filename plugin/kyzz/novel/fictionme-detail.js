'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FictionMe Detail",
  category: "Novel",
  path: "/api/novel/fictionme/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail lengkap novel FictionMe beserta daftar chapter",
  parameters: [{"name":"slug","required":true,"example":"the-vikings-mate-hunt"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/fictionme/detail", 'GET', values, cdn);
  }
};
