'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Currency Converter",
  category: "Tools",
  path: "/api/tools/currency-v2",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Convert currency with real-time exchange rates (IDR, EUR, USD, GBP, and 160+ currencies)",
  parameters: [
    {name: "amount",required: true,description: "amount"},
    {name: "from",required: false,description: "from"},
    {name: "to",required: false,description: "to"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/tools/currency', 'GET', values, cdn);
  }
};
