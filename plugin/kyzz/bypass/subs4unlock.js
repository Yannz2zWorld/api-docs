'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Subs4unlock Bypass",
  category: "Bypass",
  path: "/api/bypass/subs4unlock",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Bypass link kunci media/sosmed Subs4unlock.id dan langsung dapatkan destination link tujuan akhir",
  parameters: [{"name":"url","required":true,"example":"https://subs4unlock.id/iyWKoP"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/bypass/subs4unlock", 'GET', values, cdn);
  }
};
