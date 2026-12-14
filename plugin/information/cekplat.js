'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Indonesian Vehicle Plate & Samsat Lookup",
  category: "Information",
  path: "/api/information/cekplat",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Verify Indonesian vehicle registration plate codes and determine the corresponding province, regency, and Samsat office.",
  parameters: [
    {name: "plate",required: true,description: "Indonesian vehicle registration plate (e.g. B 1234 B, AB 5678 E, or DK 9999)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/info/cekplat', 'GET', values, cdn);
  }
};
