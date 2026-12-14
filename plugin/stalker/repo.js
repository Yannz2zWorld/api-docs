'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Repo",
  category: "Stalker",
  path: "/api/stalker/repo",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Repo dari username/ID.",
  parameters: [
    { name: "repo", required: true, description: "repo" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/repo", 'GET', values, cdn);
  }
};
