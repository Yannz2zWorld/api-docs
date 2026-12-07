'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WTR-Lab Detail",
  category: "Novel",
  path: "/api/novel/wtrlab/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil informasi detail novel (sampul, deskripsi, genre, tag, rating, dll)",
  parameters: [{"name":"raw_id","required":false,"example":"94920/wizard-ravens-perch-in-dreams"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/wtrlab/detail", 'GET', values, cdn);
  }
};
