'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Shizuku AI",
  category: "Ai",
  path: "/api/ai/shizuku",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Shizuku yang Tsundere yandere 17 tahun yang super ganas, lewd, dan posesif. Siap nemenin kamu dengan cara yang liar.",
  parameters: [{"name":"message","required":true,"example":"Hai Shizuku, kangen gak sama aku?"},{"name":"session","required":false,"example":"my-session-1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/ai/shizuku", 'GET', values, cdn);
  }
};
