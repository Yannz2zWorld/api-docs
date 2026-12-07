'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Emojimix",
  category: "Tools",
  path: "/api/tools/emojimix-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Generate sticker emoji mix menggunakan Google Emoji Kitchen resmi.",
  parameters: [{"name":"emoji1","required":true,"example":"😭","description":"Emoji pertama"},{"name":"emoji2","required":true,"example":"😂","description":"Emoji kedua"}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/v2/emojimix", 'GET', values, cdn);
  }
};
