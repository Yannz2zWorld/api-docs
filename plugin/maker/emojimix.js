'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Emoji Mix / Kitchen",
  category: "Maker",
  path: "/api/maker/emojimix",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Combine two emojis into a custom Google Emoji Kitchen sticker.",
  parameters: [
    {name: "emoji1",required: true,description: "emoji1"},
    {name: "emoji2",required: true,description: "emoji2"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/emojimix', 'GET', values, cdn);
  }
};
