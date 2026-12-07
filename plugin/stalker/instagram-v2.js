'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Instagram Stalk",
  category: "Stalker",
  path: "/api/stalker/instagram-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Stalk Instagram Profile",
  parameters: [{"name":"username","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/stalk/instagram", 'GET', values, cdn);
  }
};
