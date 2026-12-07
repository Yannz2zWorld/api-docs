'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Kisah Nabi",
  category: "Islamic",
  path: "/api/islamic/kisah-nabi",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Kisah para Nabi dan Rasul lengkap dengan nama, tahun lahir, tempat, dan usia",
  parameters: [{"name":"nama","required":true,"example":"adam"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/islamic/kisah-nabi", 'GET', values, cdn);
  }
};
