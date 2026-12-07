'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Twitter",
  category: "Stalker",
  path: "/api/stalker/twitter-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Stalk Profil atau Tweet Twitter",
  parameters: [{"name":"username","required":true,"example":"elonmusk","description":"Username, URL profil, atau URL tweet Twitter/X"}],
  async run({ values, cdn }) {
    return proxyDinonic("/stalker/twitter", 'GET', values, cdn);
  }
};
