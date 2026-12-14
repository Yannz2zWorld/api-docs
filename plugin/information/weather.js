'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Global Weather Forecast",
  category: "Information",
  path: "/api/information/weather",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get real-time weather information and multi-day forecast for any city or coordinates worldwide (powered by Xiaomi Weather).",
  parameters: [
    {name: "city",required: false,example: "Jakarta",description: "City name to search (e.g. Jakarta, Tokyo, London, Bandung)"},
    {name: "lat",required: false,description: "Latitude coordinate (optional if city is provided)"},
    {name: "lon",required: false,description: "Longitude coordinate (optional if city is provided)"},
    {name: "days",required: false,description: "Number of forecast days (1 to 15, default: 5)"},
    {name: "locale",required: false,example: "id_ID",description: "Language locale (default: id_ID)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/info/weather', 'GET', values, cdn);
  }
};
