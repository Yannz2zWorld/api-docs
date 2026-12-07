'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Ouo.io Bypass",
  category: "Bypass",
  path: "/api/bypass/ouo",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Bypass link pendek ouo.io & ouo.press untuk mendapatkan URL tujuan asli",
  parameters: [{"name":"url","required":true,"example":"https://ouo.io/xxxxxx"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/bypass/ouo", 'GET', values, cdn);
  }
};
