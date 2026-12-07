'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Novelflow Read",
  category: "Novel",
  path: "/api/novel/novelflow/read",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Baca isi teks lengkap chapter novel dari Novelflow",
  parameters: [{"name":"slug","required":true,"example":"mysterious-ceo-husband"},{"name":"chapter","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/novelflow/read", 'GET', values, cdn);
  }
};
