'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Genshin Impact Stalker",
  category: "Stalker",
  path: "/api/stalker/gensin",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil pemain Genshin Impact berdasarkan UID menggunakan Enka Network",
  parameters: [{"name":"uid","required":true,"example":"800000000"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/gensin", 'GET', values, cdn);
  }
};
