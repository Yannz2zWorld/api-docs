'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Biplab",
  category: "Bypass",
  path: '/api/bypass/biplab',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass link Biplab",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/biplab', 'GET', values, cdn);
  }
};
