'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Super Sus PROFILE",
  category: "Stalker",
  path: "/api/stalker/supersus/profile",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Profil lengkap pemain Super Sus via Space ID",
  parameters: [{"name":"id","required":true,"example":"12345678"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/supersus/profile", 'GET', values, cdn);
  }
};
