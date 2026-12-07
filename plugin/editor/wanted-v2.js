'use strict';
const { proxyDinonic } = require('../../lib/dinonicProxy');

module.exports = {
  name: "Wanted Poster",
  category: "Editor",
  path: "/api/editor/wanted-v2",
  method: 'GET',
  premium: false,
  source: 'dinonic',
  description: "Buat poster One Piece Wanted custom dengan foto kamu",
  parameters: [{"name":"image","required":true,"example":"https://k.top4top.io/p_3816oexr91.jpg","description":"URL foto"}],
  async run({ values, cdn }) {
    return proxyDinonic("/canvas/wanted", 'GET', values, cdn);
  }
};
