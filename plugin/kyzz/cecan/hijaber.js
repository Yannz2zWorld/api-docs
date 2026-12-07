'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cecan Hijaber",
  category: "Cecan",
  path: "/api/cecan/Hijaber",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Random cecan Hijaber image",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/cecan/Hijaber", 'GET', values, cdn);
  }
};
