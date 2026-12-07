'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake GoPay Saldo",
  category: "Canvas",
  path: "/api/canvas/fake-gopay",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat gambar saldo GoPay palsu",
  parameters: [{"name":"saldo","required":false,"example":"890000"},{"name":"koin","required":false,"example":"159"},{"name":"terpakai","required":false,"example":"50000"},{"name":"bulan","required":false,"example":"Mei"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/fake-gopay", 'GET', values, cdn);
  }
};
