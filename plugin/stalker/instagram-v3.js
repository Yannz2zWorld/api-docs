'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Instagram Stalker",
  category: "Stalker",
  path: "/api/stalker/instagram-v3",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cek profil Instagram Stalker dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "cristiano", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/stalk/instagram", 'GET', values, cdn);
  }
};
