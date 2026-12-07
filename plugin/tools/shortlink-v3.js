'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Shortlink URL",
  category: "Tools",
  path: "/api/tools/shortlink-v3",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Perpendek URL panjang secara instan (TinyURL / is.gd / v.gd).",
  parameters: [{"name":"url","required":true,"example":"https://api.dinonic.web.id/playground","description":"URL yang akan diperpendek"},{"name":"provider","required":false,"example":"tinyurl","description":"Provider shortlink (default: tinyurl)"}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/shortlink", 'GET', values, cdn);
  }
};
