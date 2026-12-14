'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Arti Mimpi",
  category: "Primbon",
  path: "/api/primbon/artimimpi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Arti Mimpi.",
  parameters: [
    { name: "mimpi", required: true, description: "mimpi" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/artimimpi", 'GET', values, cdn);
  }
};
