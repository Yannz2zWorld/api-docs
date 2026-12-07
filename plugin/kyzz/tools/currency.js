'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kurs / Currency Converter",
  category: "Tools",
  path: "/api/tools/currency",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Konversi mata uang real-time (USD, IDR, EUR, JPY, SGD, dll.)",
  parameters: [{"name":"from","required":false,"example":"USD"},{"name":"to","required":false,"example":"IDR"},{"name":"amount","required":false,"example":"100"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/currency", 'GET', values, cdn);
  }
};
