'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WPS AI Chat",
  category: "Ai",
  path: "/api/ai/wps-ai",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan WPS AI tanpa perlu sign-up, mendukung percakapan multi-turn berkelanjutan dengan parameter session",
  parameters: [{"name":"prompt","required":true,"example":"Siapa nama saya?&session=abc-123"},{"name":"session","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/wps-ai", 'GET', values, cdn);
  }
};
