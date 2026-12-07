'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Loklok Stream",
  category: "Streaming",
  path: "/api/streaming/loklok/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan link streaming, status playback, subtitle, dan kualitas video Loklok",
  parameters: [{"name":"content_id","required":false,"example":"46162"},{"name":"vid","required":true,"example":"304899"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/loklok/stream", 'GET', values, cdn);
  }
};
