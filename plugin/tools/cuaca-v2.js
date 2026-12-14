'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "cuaca",
  category: "Tools",
  path: "/api/tools/cuaca-v2",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "cuaca.",
  parameters: [
    { name: "kota", required: true, description: "kota" },
    { name: "hari", required: false, description: "Pilihan: 1, 2, 3, 5, 7" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/tools/cuaca", 'GET', values, cdn);
  }
};
