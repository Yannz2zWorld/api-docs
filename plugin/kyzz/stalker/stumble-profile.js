'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Stumble Guys Profile",
  category: "Stalker",
  path: "/api/stalker/stumble/profile",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil Stumble Guys berdasarkan userId numerik",
  parameters: [{"name":"id","required":true,"example":"945989868"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/stumble/profile", 'GET', values, cdn);
  }
};
