'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Free Fire V2 Create Account",
  category: "Games",
  path: "/api/game/freefire/create-account",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftarkan guest Free Fire menjadi akun game OB55",
  parameters: [{"name":"nickname","required":false,"example":"KyzzPlayer"},{"name":"region","required":false,"example":"IND"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/freefire/create-account", 'GET', values, cdn);
  }
};
