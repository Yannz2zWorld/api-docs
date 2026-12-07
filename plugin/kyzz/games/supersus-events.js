'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Super Sus Events",
  category: "Games",
  path: "/api/game/supersus/events",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar event resmi Super Sus",
  parameters: [{"name":"lang","required":false},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/supersus/events", 'GET', values, cdn);
  }
};
