'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Otakudesu Anime List A-Z",
  category: "Anime",
  path: "/api/anime/otakudesu/list",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Complete A–Z anime directory from Otakudesu with optional alphabetical filter",
  parameters: [
    {name: "letter",required: false,example: "#",description: "Starting letter to filter anime titles"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/otakudesu/list', 'GET', values, cdn);
  }
};
