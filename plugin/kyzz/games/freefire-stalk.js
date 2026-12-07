'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Free Fire V2 Stalk",
  category: "Games",
  path: "/api/game/freefire/stalk",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil lengkap akun Free Fire berdasarkan UID",
  parameters: [{"name":"id","required":true,"example":"6197446967"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/freefire/stalk", 'GET', values, cdn);
  }
};
