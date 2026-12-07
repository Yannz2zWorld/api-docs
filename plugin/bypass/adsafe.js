'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Adsafe",
  category: "Bypass",
  path: '/api/bypass/adsafe',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass link Adsafe",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/adsafe', 'GET', values, cdn);
  }
};
