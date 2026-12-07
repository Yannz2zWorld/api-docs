'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NontonDrama Stream",
  category: "Streaming",
  path: "/api/streaming/nontondrama/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan link streaming, iframe embed player, server mirror, dan opsi download untuk serial atau film NontonDrama",
  parameters: [{"name":"slug","required":true,"example":"karl-2025"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/nontondrama/stream", 'GET', values, cdn);
  }
};
