'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Loklok Episodes",
  category: "Streaming",
  path: "/api/streaming/loklok/episodes",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar episode dan VID untuk film atau serial drama Loklok",
  parameters: [{"name":"id","required":true,"example":"46162"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/loklok/episodes", 'GET', values, cdn);
  }
};
