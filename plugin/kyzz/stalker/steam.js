'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Steam User Stalker",
  category: "Stalker",
  path: "/api/stalker/steam",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil pemain Steam (SteamID64, nama, avatar, status online, VAC ban, level/permainan)",
  parameters: [{"name":"username","required":true,"example":"gaben"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/steam", 'GET', values, cdn);
  }
};
