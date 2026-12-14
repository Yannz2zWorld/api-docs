'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Maker Fake DANA Balance",
  category: "Maker",
  path: "/api/maker/fake/dana",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate fake DANA balance screenshot with custom nominal balance amount.",
  parameters: [
    {name: "amount",required: true,description: "DANA balance nominal amount (e.g. 50.000 or 1500000)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/maker/fake/dana', 'GET', values, cdn);
  }
};
