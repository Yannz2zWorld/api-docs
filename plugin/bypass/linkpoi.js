'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Bypass LinkPoi",
  category: "Bypass",
  path: "/api/bypass/linkpoi",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Bypass LinkPoi URL shortener links automatically",
  parameters: [
    {name: "url",required: true,description: "LinkPoi short URL to bypass"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/bypass/linkpoi', 'GET', values, cdn);
  }
};
