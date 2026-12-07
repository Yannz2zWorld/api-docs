'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Aniwaves Servers",
  category: "Anime",
  path: "/api/anime/aniwaves/servers",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar server streaming untuk episode tertentu",
  parameters: [{"name":"id","required":true,"example":"76396"},{"name":"eps","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/aniwaves/servers", 'GET', values, cdn);
  }
};
