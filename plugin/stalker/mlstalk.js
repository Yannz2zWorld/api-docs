'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Stalk ML",
  category: "Stalker",
  path: "/api/stalker/mlstalk",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cek profil Stalk ML dari username/ID.",
  parameters: [
    { name: "id", required: true, example: "1422073161", description: "ID" },
    { name: "server", required: false, example: "15910", description: "Server/zone" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/stalk/mlstalk", 'GET', values, cdn);
  }
};
