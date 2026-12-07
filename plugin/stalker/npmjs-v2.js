'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Npm",
  category: "Stalker",
  path: "/api/stalker/npmjs-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Stalk info package NPM, hanya ambil 5 versi terbaru",
  parameters: [{"name":"package","required":true,"example":"sauruslord-baileys","description":"Nama package NPM yang ingin dicek"}],
  async run({ values, cdn }) {
    return proxyDinonic("/stalker/npm", 'GET', values, cdn);
  }
};
