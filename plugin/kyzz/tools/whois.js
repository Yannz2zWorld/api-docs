'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Domain Lookup",
  category: "Tools",
  path: "/api/tools/whois",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cek info registrasi domain (RDAP): registrar, nameserver, tanggal expired, dll",
  parameters: [{"name":"domain","required":true,"example":"google.com"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/whois", 'GET', values, cdn);
  }
};
