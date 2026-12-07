'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Asmaul Husna",
  category: "Islamic",
  path: "/api/islamic/asmaul-husna-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "99 Nama-Nama Agung Allah SWT lengkap dengan teks Arab, Latin, dan Terjemahan",
  parameters: [{"name":"index","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/islamic/asmaul-husna", 'GET', values, cdn);
  }
};
