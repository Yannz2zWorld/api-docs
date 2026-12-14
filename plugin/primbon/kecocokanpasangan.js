'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kecocokan Pasangan",
  category: "Primbon",
  path: "/api/primbon/kecocokanpasangan",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Kecocokan Pasangan.",
  parameters: [
    { name: "cowo", required: true, description: "cowo" },
    { name: "cewe", required: true, description: "cewe" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/kecocokanpasangan", 'GET', values, cdn);
  }
};
