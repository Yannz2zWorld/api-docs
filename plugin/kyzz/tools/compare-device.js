'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Device Comparison",
  category: "Tools",
  path: "/api/tools/compare-device",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Bandingkan spesifikasi dua HP secara real-time dari carisinyal.com",
  parameters: [{"name":"hp1","required":true,"example":"oppo reno16 f 5g"},{"name":"hp2","required":false,"example":"oppo reno16 pro 5g"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/compare-device", 'GET', values, cdn);
  }
};
