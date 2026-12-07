'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Subdomain Finder",
  category: "Tools",
  path: "/api/tools/subdomains",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari daftar subdomain dari domain via DNS & Certificate Transparency",
  parameters: [{"name":"domain","required":true,"example":"apiz2z.web.id"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/subdomains", 'GET', values, cdn);
  }
};
