'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Honkai: Star Rail Stalker",
  category: "Stalker",
  path: "/api/stalker/hsr",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil pemain Honkai: Star Rail (Trailblaze level, Equilibrium level, avatar, showcase karakter) via UID",
  parameters: [{"name":"uid","required":true,"example":"800333222"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/hsr", 'GET', values, cdn);
  }
};
