'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "GitHub Stalker V2",
  category: "Stalker",
  path: "/api/stalker/github-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil profil user GitHub langsung dari GitHub REST API resmi",
  parameters: [{"name":"username","required":true,"example":"torvalds"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/github", 'GET', values, cdn);
  }
};
