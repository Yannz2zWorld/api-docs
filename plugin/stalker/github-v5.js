'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Github Stalker",
  category: "Stalker",
  path: "/api/stalker/github-v5",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cek profil Github Stalker dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "cristiano", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/stalk/github", 'GET', values, cdn);
  }
};
