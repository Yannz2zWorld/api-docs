'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "JKT48 Stalker",
  category: "Stalker",
  path: "/api/stalker/jkt",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk profil member JKT48 berdasarkan username/slug: nama, team, generasi, showroom id, dan stats",
  parameters: [{"name":"username","required":true,"example":"freya"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/jkt", 'GET', values, cdn);
  }
};
