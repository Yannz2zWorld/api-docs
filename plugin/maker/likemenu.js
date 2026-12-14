'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Like Menu",
  category: "Maker",
  path: "/api/maker/likemenu",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Like Menu.",
  parameters: [
    { name: "json", required: false, description: "json" },
    { name: "username", required: true, description: "Username" },
    { name: "color", required: false, description: "color" },
    { name: "ratio", required: false, description: "Pilihan: portrait, 1:1" },
    { name: "mediaUrl", required: false, description: "mediaUrl" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/likemenu", 'GET', values, cdn);
  }
};
