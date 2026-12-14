'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Arti Nama",
  category: "Primbon",
  path: "/api/primbon/artinama-v4",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Primbon Arti Nama.",
  parameters: [
    { name: "nama", required: true, example: "budi", description: "Nama" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/primbon/artinama", 'GET', values, cdn);
  }
};
