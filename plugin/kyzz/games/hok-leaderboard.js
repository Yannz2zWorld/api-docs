'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HOK Camp Leaderboard",
  category: "Games",
  path: "/api/game/hok/leaderboard",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Leaderboard publik pemain Honor of Kings",
  parameters: [{"name":"pages","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/hok/leaderboard", 'GET', values, cdn);
  }
};
