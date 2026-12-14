'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "DrakorKu By Category",
  category: "Streaming",
  path: "/api/streaming/drama/drakorku/category",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Filter Korean dramas by category or genre enum (returns up to 70 items).",
  parameters: [
    {name: "category",required: true,example: "Romance",description: "Drama category: Romance, Drama, Comedy, Mystery, Thriller, Historical, Action, Fantasy, Life, Crime, Youth, Melodrama, Supernatural, Horror, Wuxia, Psychological, Adventure, Business, Family, Sci-Fi, Music, Law, Political, Food, Medical, Sports"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/drama/drakorku/category', 'GET', values, cdn);
  }
};
