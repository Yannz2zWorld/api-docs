'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "NASA Name Generator",
  category: "Maker",
  path: "/api/maker/nasaname",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin NASA Name Generator.",
  parameters: [
    { name: "mode", required: true, description: "mode" },
    { name: "name", required: false, description: "Nama" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/nasaname", 'GET', values, cdn);
  }
};
