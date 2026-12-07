'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Melolo Drama Stream",
  category: "Streaming",
  path: "/api/streaming/melolo/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan link streaming video drama Melolo dalam berbagai kualitas resolusi (240p, 360p, 720p, 1080p)",
  parameters: [{"name":"video_id","required":false,"example":"7627845394348641333"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/melolo/stream", 'GET', values, cdn);
  }
};
