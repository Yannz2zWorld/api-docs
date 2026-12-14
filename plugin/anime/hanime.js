'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Hanime Detail",
  category: "Anime",
  path: "/api/anime/hanime",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Hanime Detail (anime).",
  parameters: [
    { name: "type", required: true, example: "home", description: "type" },
    { name: "url", required: false, example: "https://httpbin.org/image/jpeg", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/anime/hanime", 'GET', values, cdn);
  }
};
