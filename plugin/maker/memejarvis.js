'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Meme Jarvis",
  category: "Maker",
  path: "/api/maker/memejarvis",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Meme Jarvis.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/memejarvis", 'GET', values, cdn);
  }
};
