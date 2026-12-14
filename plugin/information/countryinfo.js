'use strict';
const { proxySiputzx } = require('../../lib/siputzxProxy');

module.exports = {
  name: "Info Negara",
  category: "Information",
  path: "/api/information/countryinfo",
  method: 'GET',
  premium: false,
  source: 'siputzx',
  description: "Info lengkap satu negara: ibu kota, bendera, kode telepon, benua, mata uang, dll.",
  parameters: [
    {name: "name", required: true, example: "Indonesia", description: "Nama negara"}
  ],
  async run({ values, cdn }) {
    return proxySiputzx('/api/tools/countryInfo', 'GET', values, cdn);
  }
};
