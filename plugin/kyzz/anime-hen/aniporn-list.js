'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "AniPorn List",
  category: "Anime Hen",
  path: "/api/anime-hen/aniporn/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan daftar video hentai anime dari AniPorn berdasarkan urutan, kategori, dan halaman",
  parameters: [{"name":"sort","required":false,"example":"latest-updates","description":"pilihan: latest-updates, most-popular, top-rated, longest"},{"name":"page","required":false,"example":"1"},{"name":"count","required":false,"example":"30","description":"pilihan: 10, 20, 30, 40, 50, 60"},{"name":"category","required":false,"description":"pilihan: big-tits, anime, hentai, cartoon, creampie, hd, japanese, asian, brunette, big-cock, censored, big-ass, pov, 3d-animation, deepthroat, red-head, anal, blonde, stockings, group-sex, uncensored, blowjob, milf, titsjob, teens, hardcore, outdoor, threesome, busty, fantasy-character, hairy, couple, gangbang, bdsm, bbw, fetish, tentacles, handjob, bondage, toys, double-penetration, cumshot, cosplay, shower, facial, oiled, cowgirl, old-and-young, college, amateur, furry, lingerie, small-tits, bukkake, cuckold, compilation, device-bondage, japanese-big-tits, interracial, teacher, cum-in-mouth, foot-fetish, futanari, step-fantasy, uniform, lactating, masturbation, tattoo, lesbian, swimsuit, pregnant, public, squirt, handcuffs, maid, gagging, footjob, strapon, humiliation, slave, game-character, cunnilingus, big-natural-tits, insect-fetish, whipping, skinny, doggystyle, ebony, spanking, shibari-bondage, nurse, latex, fingering, bikini, bath, rimming, young-japanese-18, beach, glasses, domination, female-orgasm, hanging, femdom, goth, face-sitting, mature, office, piercing, fisting, shaved, tickling, 69-pose, close-up, muscular-man, swallow-cum, pov-point-of-view, funny, pissing, high-heels, gym, missionary, young-18, fuck-machine, clamps, pantyhose, hotel, pumping-device, massage, french, party, medical, submissive, arab, gaping, glory-hole, toon, wife-sharing, smoking, cougar, boobs, hooters, huge-tits, juggs, knockers, melons, dick, veiny, cgi, behind-the-scenes, vr-porn, yoga, celebrity, chinese, nipples, striptease, casting, car, voyeur, secretary, nudist, granny, fishnet"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime-hen/aniporn/list", 'GET', values, cdn);
  }
};
