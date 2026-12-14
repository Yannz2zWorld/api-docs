'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bypass Ouo (ouo.io / ouo.press)",
  category: "Bypass",
  path: "/api/bypass/ouo-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass Ouo.io & Ouo.press shortlinks with anti-ad request interception.",
  parameters: [
    {name: "url",required: true,description: "Ouo.io or Ouo.press shortener URL to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/ouo', 'GET', values, cdn);
  }
};
