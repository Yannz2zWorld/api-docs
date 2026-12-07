'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Linkvertise",
  category: "Bypass",
  path: '/api/bypass/linkvertise',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass link Linkvertise",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/linkvertise', 'GET', values, cdn);
  }
};
