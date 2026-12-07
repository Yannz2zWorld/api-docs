'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Twitch Streamer Stalker",
  category: "Stalker",
  path: "/api/stalker/twitch",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil streamer Twitch (status live, judul stream, viewers, nama game, followers, avatar HD, banner)",
  parameters: [{"name":"username","required":true,"example":"shroud"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/twitch", 'GET', values, cdn);
  }
};
