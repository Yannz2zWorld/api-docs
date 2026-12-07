'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili user",
  category: "Streaming",
  path: "/api/streaming/bilibili/user",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Profil user/creator Bilibili berdasarkan mid",
  parameters: [{"name":"mid","required":true,"example":"123456"},{"name":"locale","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/user", 'GET', values, cdn);
  }
};
