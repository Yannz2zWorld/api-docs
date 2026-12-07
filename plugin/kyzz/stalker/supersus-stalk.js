'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Super Sus STALK",
  category: "Stalker",
  path: "/api/stalker/supersus/stalk",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalking data publik pemain Super Sus via Space ID",
  parameters: [{"name":"id","required":true,"example":"12345678"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/supersus/stalk", 'GET', values, cdn);
  }
};
