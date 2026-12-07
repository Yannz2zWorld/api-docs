'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Novelflow Detail",
  category: "Novel",
  path: "/api/novel/novelflow/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil informasi detail novel dan daftar chapter di Novelflow",
  parameters: [{"name":"slug","required":true,"example":"mysterious-ceo-husband"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/novelflow/detail", 'GET', values, cdn);
  }
};
