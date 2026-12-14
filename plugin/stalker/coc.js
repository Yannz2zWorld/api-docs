'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "COC Stalk",
  category: "Stalker",
  path: "/api/stalker/coc",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve Clash of Clans player information and statistics.",
  parameters: [
    {name: "id",required: true,description: "id"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/stalk/coc', 'GET', values, cdn);
  }
};
