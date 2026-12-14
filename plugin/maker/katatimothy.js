'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Kata Timothy",
  category: "Maker",
  path: "/api/maker/katatimothy",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Kata Timothy.",
  parameters: [
    { name: "format", required: true, description: "format" },
    { name: "title", required: false, description: "title" },
    { name: "description", required: false, description: "description" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/katatimothy", 'GET', values, cdn);
  }
};
