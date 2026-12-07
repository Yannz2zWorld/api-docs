'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Chat Everywhere AI",
  category: "Ai",
  path: "/api/ai/chateverywhere",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan AI dari Chat Everywhere (v2.chateverywhere.app)",
  parameters: [{"name":"prompt","required":true,"example":"Halo, siapa kamu dan apa kemampuanmu?"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/chateverywhere", 'GET', values, cdn);
  }
};
