'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "To Chibi",
  category: "Image",
  path: "/api/image/tochibi",
  method: 'POST',
  premium: false,
  source: 'theresav',
  description: "Transform photos into Chibi illustrations with themed backgrounds.",
  parameters: [
    {name: "image",required: false,description: "image"},
    {name: "prompt",required: false,description: "prompt"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/image/tochibi', 'POST', values, cdn);
  }
};
