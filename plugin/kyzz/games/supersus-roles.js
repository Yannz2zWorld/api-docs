'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Super Sus Roles",
  category: "Games",
  path: "/api/game/supersus/roles",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar role resmi di Super Sus",
  parameters: [{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/supersus/roles", 'GET', values, cdn);
  }
};
