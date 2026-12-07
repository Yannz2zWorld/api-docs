'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "FeelBetter AI",
  category: "Ai",
  path: "/api/ai/feelbetter",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Chat AI custom prompt dengan session persistent, prompt default kawaii kalau gak diisi",
  parameters: [{"name":"message","required":true,"example":"Halo kak, lagi sedih nih"},{"name":"session","required":false,"example":"my-session-1"},{"name":"prompt","required":false,"example":"Kamu adalah asisten profesional yang tegas dan to the point"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/feelbetter", 'GET', values, cdn);
  }
};
