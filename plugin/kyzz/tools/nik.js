'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Cek NIK",
  category: "Tools",
  path: "/api/tools/nik",
  method: 'GET',
  premium: true,
  source: 'kyzz',
  description: "Cek data wilayah dari Nomor Induk Kependudukan (NIK) KTP",
  parameters: [{"name":"nik","required":true,"example":"3175012345670001"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/nik", 'GET', values, cdn);
  }
};
