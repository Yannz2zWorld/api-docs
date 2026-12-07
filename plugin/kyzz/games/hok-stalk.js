'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HOK Stalk Player",
  category: "Games",
  path: "/api/game/hok/stalk",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari dan stalk profil pemain Honor of Kings Global",
  parameters: [{"name":"name","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/hok/stalk", 'GET', values, cdn);
  }
};
