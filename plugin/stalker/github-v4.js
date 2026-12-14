'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Github",
  category: "Stalker",
  path: "/api/stalker/github-v4",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Github dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "torvalds", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/github", 'GET', values, cdn);
  }
};
