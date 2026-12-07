'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Twitter Stalker V2",
  category: "Stalker",
  path: "/api/stalker/twitter-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil & tweets Twitter/X berdasarkan username",
  parameters: [{"name":"username","required":true,"example":"elonmusk"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/twitter", 'GET', values, cdn);
  }
};
