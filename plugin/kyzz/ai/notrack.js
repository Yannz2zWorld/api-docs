'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "NoTrack AI",
  category: "Ai",
  path: "/api/ai/notrack",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan NoTrack AI (Privacy-focused AI Assistant dengan dukungan Session)",
  parameters: [{"name":"prompt","required":true,"example":"Halo, siapa kamu dan apa kelebihanmu?"},{"name":"session","required":false,"example":"c09e8320-a0fa-4248-86d6-a72ad4ec32e2"},{"name":"persona","required":false,"description":"pilihan: normal, concise, detailed, creative"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/notrack", 'GET', values, cdn);
  }
};
