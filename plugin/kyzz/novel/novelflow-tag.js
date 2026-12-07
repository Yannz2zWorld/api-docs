'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Novelflow Tag",
  category: "Novel",
  path: "/api/novel/novelflow/tag",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar novel di Novelflow berdasarkan tag pilihan",
  parameters: [{"name":"tag","required":false,"example":"contract-marriage","description":"pilihan: contract-marriage, alpha, betrayal, billionaire, revenge, ceo, drama, contemporary, abused, other"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/novelflow/tag", 'GET', values, cdn);
  }
};
