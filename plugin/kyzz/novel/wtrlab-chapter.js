'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WTR-Lab Chapter",
  category: "Novel",
  path: "/api/novel/wtrlab/chapter",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Mengambil & mendekripsi isi paragraf chapter novel (AES-GCM Decrypt)",
  parameters: [{"name":"raw_id","required":false,"example":"94920"},{"name":"chapter_no","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/novel/wtrlab/chapter", 'GET', values, cdn);
  }
};
