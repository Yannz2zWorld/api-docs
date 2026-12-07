'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "SurfSense AI",
  category: "Ai",
  path: "/api/ai/surfsense",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat dengan SurfSense AI (NotebookLM Alternative dengan model GPT 5.4 Mini & GPT O4 Mini)",
  parameters: [{"name":"prompt","required":true,"example":"Jelaskan teori relativitas Einstein secara sederhana"},{"name":"model","required":false,"description":"pilihan: gpt-5.4-mini, gpt-o4-mini"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/surfsense", 'GET', values, cdn);
  }
};
