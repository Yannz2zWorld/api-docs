'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Universal Bypass",
  category: "Bypass",
  path: "/api/bypass/universal",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypasses various link shorteners and executors (sfl.gl, sub2unlock, subs4unlock, linkvertise, etc.).",
  parameters: [
    {name: "url",required: true,description: "Target URL to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/universal', 'GET', values, cdn);
  }
};
