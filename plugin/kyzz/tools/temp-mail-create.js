'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Create Temp Mail",
  category: "Tools",
  path: "/api/tools/temp-mail/create",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat alamat email sementara baru",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/temp-mail/create", 'GET', values, cdn);
  }
};
