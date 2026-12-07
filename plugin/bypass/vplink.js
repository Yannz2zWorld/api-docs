'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Vplink",
  category: "Bypass",
  path: '/api/bypass/vplink',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass link Vplink",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/vplink', 'GET', values, cdn);
  }
};
