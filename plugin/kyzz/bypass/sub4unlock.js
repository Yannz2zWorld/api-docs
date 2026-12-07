'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Sub4unlock Bypass V2",
  category: "Bypass",
  path: "/api/bypass/sub4unlock-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Bypass link kunci media/sosmed Sub4unlock (sub4unlock.io/sub4unlock.com/subs4unlock.net) dan langsung dapatkan destination link tujuan akhir",
  parameters: [{"name":"url","required":true,"example":"https://sub4unlock.com/S/y6i40"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/bypass/sub4unlock", 'GET', values, cdn);
  }
};
