'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Emoji Gif",
  category: "Tools",
  path: "/api/tools/emojigif-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Convert emoji to animated sticker gif",
  parameters: [{"name":"emoji","required":true}],
  async run({ values, cdn }) {
    return proxyDinonic("/tools/emojigif", 'GET', values, cdn);
  }
};
