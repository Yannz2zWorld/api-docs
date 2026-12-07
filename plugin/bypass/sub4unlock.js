'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Sub4unlock",
  category: "Bypass",
  path: '/api/bypass/sub4unlock',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass link Sub4unlock",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/sub4unlock', 'GET', values, cdn);
  }
};
