'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Meme Ketagihan",
  category: "Maker",
  path: "/api/maker/ketagihan",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Bikin Meme Ketagihan.",
  parameters: [
    { name: "Format", required: true, description: "Format" },
    { name: "title", required: false, description: "title" },
    { name: "description", required: false, description: "description" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/maker/ketagihan", 'GET', values, cdn);
  }
};
