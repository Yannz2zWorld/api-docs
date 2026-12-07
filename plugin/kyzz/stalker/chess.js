'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Chess.com Player Stalker",
  category: "Stalker",
  path: "/api/stalker/chess",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil pemain catur Chess.com (rating Blitz, Rapid, Bullet, FIDE, win/loss stats, gelar master/GM, avatar)",
  parameters: [{"name":"username","required":true,"example":"hikaru"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/chess", 'GET', values, cdn);
  }
};
