'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Deep Nudes",
  category: "Nsfw",
  path: "/api/nsfw/deepnudes",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Generate deep-nudes image from uploaded photo (Premium Plan Only)",
  parameters: [
    {name: "image",required: false,description: "Image file (jpg/png/webp) to be processed"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/nsfw/deepnudes', 'POST', values, cdn);
  }
};
