'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Domain Security Audit",
  category: "Tools",
  path: "/api/tools/domain-security",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Evaluasi keamanan domain (DNS Security, Exposed Artifacts, Domain Trust)",
  parameters: [{"name":"domain","required":true,"example":"google.com"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/domain-security", 'GET', values, cdn);
  }
};
