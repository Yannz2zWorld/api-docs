'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker Fake OVO Balance",
  category: "Maker",
  path: "/api/maker/fake/ovo",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate fake OVO balance screenshot with custom balance amount.",
  parameters: [
    {name: "amount",required: true,description: "amount"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/fake/ovo', 'GET', values, cdn);
  }
};
