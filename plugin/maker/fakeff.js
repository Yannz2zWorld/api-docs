'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "FakeFF",
  category: "Maker",
  path: "/api/maker/fakeff",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin FakeFF.",
  parameters: [
    { name: "name", required: true, description: "Nama" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/fakeff", 'GET', values, cdn);
  }
};
