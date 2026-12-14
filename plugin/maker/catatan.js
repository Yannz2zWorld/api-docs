'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Catatan",
  category: "Maker",
  path: "/api/maker/catatan",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Catatan.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/catatan", 'GET', values, cdn);
  }
};
