'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Fake IG Post",
  category: "Canvas",
  path: "/api/canvas/fakeigpost",
  method: 'POST',
  premium: false,
  source: 'kyzz',
  description: "Buat fake postingan Instagram",
  parameters: [{"name":"media","required":false,"description":"link file (gambar / video / audio)"},{"name":"username","required":true,"example":"yannz_official"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/canvas/fakeigpost", 'POST', values, cdn, ["media"]);
  }
};
