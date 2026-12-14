'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bypass SFL.gl",
  category: "Bypass",
  path: "/api/bypass/sfl-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass SFL.gl URL shortener links automatically",
  parameters: [
    {name: "url",required: true,description: "SFL.gl shortener URL to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/sfl', 'GET', values, cdn);
  }
};
