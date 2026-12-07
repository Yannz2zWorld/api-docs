'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Pak Jokowi AI",
  category: "Ai",
  path: "/api/ai/jokowi",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ngobrol sama Pak Jokowi, gaya bicara khas merakyat penuh filosofi Jawa. Session persistent otomatis",
  parameters: [{"name":"message","required":true,"example":"Pak, gimana kabar Solo?"},{"name":"session","required":false,"example":"my-session-1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/jokowi", 'GET', values, cdn);
  }
};
