'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Tafsir Mimpi V2",
  category: "Primbon",
  path: "/api/primbon/tafsirmimpi-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Tafsir makna mimpi berdasarkan kata kunci (ular, air, terbang, gigi, uang, menikah, dll)",
  parameters: [{"name":"kata","required":true,"example":"ular"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/primbon/tafsirmimpi", 'GET', values, cdn);
  }
};
