'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "WHOIS / RDAP Lookup",
  category: "Tools",
  path: "/api/tools/whois-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Cek informasi registrar, tanggal daftar/kadaluarsa, nameserver, dan status domain atau IP.",
  parameters: [{"name":"domain","required":true,"example":"google.com","description":"Nama domain (cth: google.com) atau alamat IP"}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/whois", 'GET', values, cdn);
  }
};
