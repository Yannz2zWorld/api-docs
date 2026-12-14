'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bypass Move2Link",
  category: "Bypass",
  path: "/api/bypass/move2link",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass Move2Link (move2link.co / move2link.com) shortener links automatically.",
  parameters: [
    {name: "url",required: true,description: "Move2Link shortener URL or slug to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/move2link', 'GET', values, cdn);
  }
};
