'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Roblox Stalker V2",
  category: "Stalker",
  path: "/api/stalker/roblox-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil Roblox lengkap: basic info, status, presence, social, groups, games, avatar, achievements, catalog",
  parameters: [{"name":"username","required":true,"example":"builderman"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/roblox", 'GET', values, cdn);
  }
};
