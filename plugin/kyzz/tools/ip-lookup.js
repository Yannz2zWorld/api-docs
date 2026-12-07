'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "IP Lookup",
  category: "Tools",
  path: "/api/tools/ip-lookup",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cek info detail sebuah IP address (lokasi, ISP, dll)",
  parameters: [{"name":"ip","required":true,"example":"1.1.1.1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/ip-lookup", 'GET', values, cdn);
  }
};
