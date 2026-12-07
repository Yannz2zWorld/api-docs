'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sub2unlock",
  category: "Bypass",
  path: '/api/bypass/sub2unlock',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass link Sub2unlock",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/sub2unlock', 'GET', values, cdn);
  }
};
