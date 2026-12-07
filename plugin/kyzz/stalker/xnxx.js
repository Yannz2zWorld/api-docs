'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "XNXX Stalker",
  category: "Stalker",
  path: "/api/stalker/xnxx",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil informasi akun/channel/model XNXX beserta daftar videonya",
  parameters: [{"name":"username","required":true,"example":"sweetie_fox_official"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/xnxx", 'GET', values, cdn);
  }
};
