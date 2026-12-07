'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Adlinksumo",
  category: "Bypass",
  path: '/api/bypass/adlinksumo',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass link Adlinksumo",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/adlinksumo', 'GET', values, cdn);
  }
};
