'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cek Harga Kripto Real-time",
  category: "Tools",
  path: "/api/tools/crypto",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Pantau harga koin kripto terkini (Bitcoin, Ethereum, Solana, USDT, dll.) dalam USD & IDR",
  parameters: [{"name":"coin","required":false,"example":"all"},{"name":"q","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/crypto", 'GET', values, cdn);
  }
};
