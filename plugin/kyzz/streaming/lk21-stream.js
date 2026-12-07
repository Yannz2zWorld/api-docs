'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "LK21 Stream Play",
  category: "Streaming",
  path: "/api/streaming/lk21/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan detail server/player streaming film atau episode series berdasarkan URL LK21",
  parameters: [{"name":"url","required":true,"example":"https://tv10.lk21official.cc/agent-shaan-elite-pursuit-2026"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/lk21/stream", 'GET', values, cdn);
  }
};
