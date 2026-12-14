'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Duar Viral",
  category: "Maker",
  path: "/api/maker/duarviral",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Duar Viral.",
  parameters: [
    { name: "url", required: true, example: "https://httpbin.org/image/jpeg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/duarviral", 'GET', values, cdn);
  }
};
