'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Jadwalshalat",
  category: "Tools",
  path: "/api/tools/jadwalshalat",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Jadwalshalat.",
  parameters: [
    { name: "kota", required: true, example: "jakarta", description: "kota" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/jadwalshalat", 'GET', values, cdn);
  }
};
