'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Shortlink Generator",
  category: "Tools",
  path: "/api/tools/shortlink-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Pemendek tautan URL multi-provider (TinyURL, Is.gd, V.gd, Cleanuri)",
  parameters: [{"name":"url","required":true},{"name":"provider","required":false,"example":"tinyurl"}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/shortlink", 'GET', values, cdn);
  }
};
