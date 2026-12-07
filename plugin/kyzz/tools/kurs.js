'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cek Kurs Mata Uang Real-time",
  category: "Tools",
  path: "/api/tools/kurs",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Konversi dan cek kurs mata uang asing ke Rupiah / antar mata uang",
  parameters: [{"name":"from","required":false,"example":"USD"},{"name":"to","required":false,"example":"IDR"},{"name":"amount","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/kurs", 'GET', values, cdn);
  }
};
