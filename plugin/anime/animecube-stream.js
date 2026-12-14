'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "AnimeCube — Stream",
  category: "Anime",
  path: "/api/anime/animecube/stream",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch streaming link for an episode on AnimeCube.",
  parameters: [
    {name: "url",required: true,description: "AnimeCube episode URL or donghua slug"},
    {name: "episode",required: false,description: "Episode ID or episode number (optional if included in url)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/anime/animecube/stream', 'GET', values, cdn);
  }
};
