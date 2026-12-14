'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker Fake Free Fire Lobby",
  category: "Maker",
  path: "/api/maker/fake/ff",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate fake Free Fire lobby screenshot with custom username and lobby background.",
  parameters: [
    {name: "username",required: false,description: "Free Fire account name (default: Player)"},
    {name: "lobby",required: false,example: "1",description: "Lobby number selection from 1 to 30 (default: random)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/fake/ff', 'GET', values, cdn);
  }
};
