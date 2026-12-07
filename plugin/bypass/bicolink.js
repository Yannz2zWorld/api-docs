'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bicolink",
  category: "Bypass",
  path: '/api/bypass/bicolink',
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass link Bicolink",
  parameters: [{"name":"url","required":true}],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/bicolink', 'GET', values, cdn);
  }
};
