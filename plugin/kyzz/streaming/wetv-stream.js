'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WeTV Stream",
  category: "Streaming",
  path: "/api/streaming/wetv/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan link streaming video HLS m3u8 WeTV resmi beserta seluruh daftar subtitle subtitle (vtt/srt)",
  parameters: [{"name":"vid","required":true,"example":"a4102l4iqeh"},{"name":"cid","required":false,"example":"94jt6sxiwsjw5n6"},{"name":"quality","required":false,"example":"720p"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/wetv/stream", 'GET', values, cdn);
  }
};
