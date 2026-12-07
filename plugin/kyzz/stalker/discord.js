'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Discord Stalker",
  category: "Stalker",
  path: "/api/stalker/discord",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil Discord berdasarkan User ID: username, avatar, tanggal bergabung, dan badges",
  parameters: [{"name":"id","required":true,"example":"1234567890123456789"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/discord", 'GET', values, cdn);
  }
};
