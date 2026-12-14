'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bypass MoneyBlink",
  category: "Bypass",
  path: "/api/bypass/moneyblink",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass MoneyBlink / Bahasteknologi shortener links with multi-step token & CSRF verification.",
  parameters: [
    {name: "url",required: true,description: "MoneyBlink / Bahasteknologi shortener URL to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/moneyblink', 'GET', values, cdn);
  }
};
