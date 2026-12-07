'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Random Kisah Rumah Misteri",
  category: "Random",
  path: "/api/random/rumahmisteri",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan artikel / kisah misteri dan horor acak",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/random/rumahmisteri", 'GET', values, cdn);
  }
};
