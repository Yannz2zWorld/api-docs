'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HOK Camp Roster",
  category: "Games",
  path: "/api/game/hok/roster",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar roster pemain Honor of Kings Camp",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/hok/roster", 'GET', values, cdn);
  }
};
