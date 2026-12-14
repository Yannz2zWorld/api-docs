'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Fakeff Duo",
  category: "Maker",
  path: "/api/maker/fakeffduo",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Fakeff Duo.",
  parameters: [
    { name: "name1", required: true, description: "name1" },
    { name: "name2", required: false, description: "name2" },
    { name: "template", required: false, description: "template" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/fakeffduo", 'GET', values, cdn);
  }
};
