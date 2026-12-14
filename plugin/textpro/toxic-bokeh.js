'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Toxic Bokeh",
  category: "Textpro",
  path: "/api/textpro/toxic-bokeh",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bikin tulisan efek Toxic Bokeh dari teks yang dikirim.",
  parameters: [
    { name: "text", required: true, description: "Teks" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/textpro/toxic-bokeh", 'GET', values, cdn);
  }
};
