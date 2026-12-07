'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dracinema Stream",
  category: "Streaming",
  path: "/api/streaming/dracinema/stream",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil sumber video streaming dan episode navigator Dracinema",
  parameters: [{"name":"url","required":true,"example":"play/mahkota-cahaya-untuk-istri-apollo-ns-2064962492755087362/1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/dracinema/stream", 'GET', values, cdn);
  }
};
