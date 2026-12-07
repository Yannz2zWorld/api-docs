'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Github",
  category: "Stalker",
  path: "/api/stalker/github-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Stalk profil GitHub",
  parameters: [{"name":"username","required":true,"example":"siputzx","description":"Username GitHub yang ingin di-stalk"}],
  async run({ values, cdn }) {
    return proxyDinonic("/stalker/github", 'GET', values, cdn);
  }
};
