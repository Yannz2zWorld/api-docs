'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Instagram Stalk",
  category: "Stalker",
  path: "/api/stalker/instagram",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Inspect Instagram user profiles with direct media download links (.mp4 video & .jpg photos) for posts and reels.",
  parameters: [
    {name: "username",required: true,description: "username"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/stalk/instagram', 'GET', values, cdn);
  }
};
