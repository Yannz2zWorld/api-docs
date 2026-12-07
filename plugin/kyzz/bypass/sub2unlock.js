'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sub2unlock Bypass V2",
  category: "Bypass",
  path: "/api/bypass/sub2unlock-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Bypass link kunci media/sosmed Sub2unlock (sub2unlock.net/sub2unlock.com) dan langsung dapatkan destination link tujuan akhir",
  parameters: [{"name":"url","required":true,"example":"https://link2unlock.com/ce07c"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/bypass/sub2unlock", 'GET', values, cdn);
  }
};
