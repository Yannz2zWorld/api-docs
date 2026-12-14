'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Mobile Legends Stalk",
  category: "Stalker",
  path: "/api/stalker/mlbb",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Stalk MLBB profile, career stats, hero stats, match history, skin collection, and generated canvas poster.",
  parameters: [
    {name: "userId",required: true,description: "userId"},
    {name: "serverId",required: true,description: "serverId"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/stalk/mlbb', 'GET', values, cdn);
  }
};
