'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Hash Generator",
  category: "Tools",
  path: "/api/tools/hash",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat hash dari teks menggunakan algoritma hashing standar (MD5, SHA1, SHA256, SHA512)",
  parameters: [{"name":"text","required":true,"example":"halo dunia"},{"name":"algorithm","required":false,"example":"sha256","description":"pilihan: sha256, md5, sha1, sha224, sha384, sha512, all"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/tools/hash", 'GET', values, cdn);
  }
};
