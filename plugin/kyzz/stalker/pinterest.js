'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Pinterest Stalker V2",
  category: "Stalker",
  path: "/api/stalker/pinterest-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil Pinterest berdasarkan username",
  parameters: [{"name":"username","required":true,"example":"yuliii___"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/pinterest", 'GET', values, cdn);
  }
};
