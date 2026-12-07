'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Mobile Legends Stalker",
  category: "Stalker",
  path: "/api/stalker/ml",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk detail akun Mobile Legends (Username, Region, Bindings Moonton/Google/FB/VK, Diamond, WDP, Rank, Avatar) berdasarkan User ID & Zone ID",
  parameters: [{"name":"id","required":true,"example":"1264042367"},{"name":"zone_id","required":true,"example":"15139"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/ml", 'GET', values, cdn);
  }
};
