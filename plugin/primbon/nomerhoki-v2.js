'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Nomerhoki",
  category: "Primbon",
  path: "/api/primbon/nomerhoki-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Nomerhoki.",
  parameters: [
    { name: "nomer", required: true, description: "nomer" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/nomerhoki", 'GET', values, cdn);
  }
};
