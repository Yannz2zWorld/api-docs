'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "canvas-levelup",
  category: "Canvas",
  path: "/api/canvas/levelup-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Canvas Level Up Banner",
  parameters: [{"name":"avatar","required":true},{"name":"username","required":true},{"name":"level","required":true},{"name":"background","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/levelup", 'GET', values, cdn);
  }
};
