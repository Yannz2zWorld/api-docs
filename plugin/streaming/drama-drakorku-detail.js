'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DrakorKu Detail & Episodes",
  category: "Streaming",
  path: "/api/streaming/drama/drakorku/detail",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get full metadata and episode catalog for a specific Korean drama series or video.",
  parameters: [
    {name: "id",required: true,description: "Video ID or Series category ID"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/drakorku/detail', 'GET', values, cdn);
  }
};
