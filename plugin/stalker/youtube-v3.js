'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Youtube",
  category: "Stalker",
  path: "/api/stalker/youtube-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Stalk info channel YouTube.",
  parameters: [{"name":"username","required":true,"example":"MrBeast","description":"Username atau nama channel YouTube"}],
  async run({ values, cdn }) {
    return proxyDinonic("/stalker/youtube", 'GET', values, cdn);
  }
};
