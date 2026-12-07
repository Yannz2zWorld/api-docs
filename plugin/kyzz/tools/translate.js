'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Translate Teks V2",
  category: "Tools",
  path: "/api/tools/translate-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Penerjemah teks menggunakan Google Translate API",
  parameters: [{"name":"text","required":true,"example":"Hello world"},{"name":"source","required":false,"example":"auto"},{"name":"target","required":false,"example":"id"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/translate", 'GET', values, cdn);
  }
};
