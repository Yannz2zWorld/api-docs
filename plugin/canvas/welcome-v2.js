'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "canvas-welcome",
  category: "Canvas",
  path: "/api/canvas/welcome-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Canvas Welcome Banner",
  parameters: [{"name":"avatar","required":true},{"name":"username","required":true},{"name":"groupname","required":true},{"name":"membercount","required":true},{"name":"background","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/welcome", 'GET', values, cdn);
  }
};
