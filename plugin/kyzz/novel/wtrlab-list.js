'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WTR-Lab List",
  category: "Novel",
  path: "/api/novel/wtrlab/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil daftar novel dengan sistem paginasi & sorting",
  parameters: [{"name":"page","required":false,"example":"1"},{"name":"sort","required":false,"description":"pilihan: newest, rating, view"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/wtrlab/list", 'GET', values, cdn);
  }
};
