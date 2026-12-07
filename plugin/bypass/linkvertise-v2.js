'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Linkvertise Bypasser",
  category: "Bypass",
  path: "/api/bypass/linkvertise-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Bypass shortlink Linkvertise otomatis via GraphQL completion tasks",
  parameters: [{"name":"url","required":true,"example":"https://linkvertise.com/123456/sample-link","description":"URL Linkvertise target yang ingin di-bypass"}],
  async run({ values, cdn }) {
    return proxyDinonic("/bypass/linkvertise", 'GET', values, cdn);
  }
};
