'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Minecraft Player Stalker",
  category: "Stalker",
  path: "/api/stalker/minecraft",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil pemain Minecraft (UUID, avatar 2D, render 3D badan & kepala, skin texture, cape, riwayat nama)",
  parameters: [{"name":"username","required":true,"example":"Notch"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/minecraft", 'GET', values, cdn);
  }
};
