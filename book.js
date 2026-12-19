/* Music sound book. Pages of instruments on one side, a grid of music buttons on the other.
   Tapping a button, or an instrument on the page, plays a short piece of famous music.
   Plain ES5-style script so that an old hand-me-down iPad runs it. */
(function () {
  "use strict";

  // c / cd: the button's colour and its shaded side. Every piece of music, in any book: a short
  // excerpt each, loaded only while its book is open (see loadMusic). says: what the bubble shows.
  // g: how much to turn this recording up or down, so every piece plays at about the same loudness
  // (the files themselves are left as recorded).
  var ALL = [
    { id: "waltz",        name: "Minute Waltz",                says: "Minute Waltz",        c: "#c9b8f0", cd: "#9379c9", g: 1.24 },
    { id: "spring",       name: "Spring",                      says: "Spring",              c: "#ff9ac0", cd: "#d4558f", g: 1.22 },
    { id: "celloprelude", name: "Cello Suite No. 3",           says: "Cello Suite",         c: "#f2b27a", cd: "#c98344", g: 1.24 },
    { id: "morning",      name: "Morning",                     says: "Morning",             c: "#ffe27a", cd: "#d9b23a" },
    { id: "festival",     name: "Russian Easter Festival Overture", says: "Festival Overture", c: "#ffc83a", cd: "#d98f00", g: 2.07 },
    { id: "harp",         name: "Italian Concerto",            says: "Italian Concerto",    c: "#8fd0f5", cd: "#4f9ccc", g: 3.73 },
    { id: "mountainking", name: "Hall of the Mountain King",   says: "Mountain King",       c: "#ff8a5c", cd: "#d1602f" },
    { id: "italian",      name: "Italian Symphony",            says: "Italian Symphony",    c: "#ff6b5e", cd: "#c9382c", g: 1.68 },
    { id: "fifth",        name: "Symphony No. 5",              says: "Symphony No. 5",      c: "#ff8a5c", cd: "#d1602f" },
    { id: "menuetto",     name: "Minuet in G",                 says: "Minuet in G",         c: "#c9b8f0", cd: "#9379c9", g: 1.95 },
    { id: "moonlight",    name: "Moonlight Sonata",            says: "Moonlight Sonata",    c: "#5f73c9", cd: "#3a4b96", g: 1.34 },
    { id: "egmont",       name: "Egmont Overture",             says: "Egmont",              c: "#ffc83a", cd: "#d98f00", g: 3.02 },
    { id: "eroica3",      name: "Symphony No. 3, Scherzo",     says: "Symphony No. 3",      c: "#8fd66a", cd: "#5aa23a", g: 0.82 },
    { id: "eroica",       name: "Symphony No. 3, Finale",      says: "Hooray!",             c: "#ff6b5e", cd: "#c9382c", g: 0.83 },
    { id: "figaro",       name: "The Marriage of Figaro",      says: "Figaro",              c: "#7cc8f5", cd: "#3f95c9" },
    { id: "sonata",       name: "Sonata in C",                 says: "Sonata in C",         c: "#c9b8f0", cd: "#9379c9", g: 2.07 },
    { id: "fluteconcerto",   name: "Flute Concerto No. 2",             says: "Flute Concerto",     c: "#ffe27a", cd: "#d9b23a", g: 1.51 },
    { id: "symphony40",   name: "Symphony No. 40",             says: "Symphony No. 40",     c: "#f2b27a", cd: "#c98344" },
    { id: "nachtmusik",   name: "A Little Night Music",        says: "A Little Night Music", c: "#5f73c9", cd: "#3a4b96", g: 1.32 },
    { id: "goodnight",    name: "String Quartet in C",         says: "Goodnight Song",      c: "#8fa0e0", cd: "#5a6bb0", g: 1.82 },
    { id: "summer",       name: "Summer",                      says: "Summer",              c: "#ffc83a", cd: "#d98f00", g: 1.88 },
    { id: "storm",        name: "Summer Storm",                says: "Summer Storm",        c: "#8a90a5", cd: "#5d6378", g: 0.89 },
    { id: "autumn",       name: "Autumn",                      says: "Autumn",              c: "#ef7b2b", cd: "#b9541a", g: 1.55 },
    { id: "winter",       name: "Winter",                      says: "Winter",              c: "#8fd0f5", cd: "#4f9ccc", g: 1.26 },
    { id: "fireside",     name: "Winter by the Fire",          says: "By the Fire",         c: "#ffa53d", cd: "#cf7410", g: 3.2 },
    { id: "ncmarch",      name: "March, The Nutcracker",         says: "March",               c: "#ff6b5e", cd: "#c9382c", g: 1.54 },
    { id: "sugarplum",    name: "Dance of the Sugar Plum Fairy", says: "Sugar Plum Fairy",    c: "#ff9ac0", cd: "#d4558f", g: 5.62 },
    { id: "trepak",       name: "Trepak, The Nutcracker",        says: "Russian Dance",       c: "#ffc83a", cd: "#d98f00", g: 1.32 },
    { id: "reedflutes",   name: "Dance of the Reed Flutes",      says: "Reed Flutes",         c: "#8fd66a", cd: "#5aa23a", g: 3.98 },
    { id: "flowers",      name: "Waltz of the Flowers",          says: "Waltz of the Flowers", c: "#c9b8f0", cd: "#9379c9", g: 4.17 },
    { id: "newworld",     name: "New World Symphony, Finale",    says: "New World Symphony",  c: "#7cc8f5", cd: "#3f95c9", g: 0.74 },
    { id: "largo",        name: "New World Symphony, Largo",     says: "Going Home",          c: "#ffb07a", cd: "#d97a3f", g: 7 },
    { id: "polonaise",    name: "Heroic Polonaise",              says: "Heroic Polonaise",    c: "#ff8a5c", cd: "#d1602f", g: 1.16 },
    { id: "raindrop",     name: "Raindrop Prelude",              says: "Raindrop Prelude",    c: "#8fa0e0", cd: "#5a6bb0", g: 2.38 },
    { id: "nocturne",     name: "Nocturne in E-flat",            says: "Nocturne",            c: "#5f73c9", cd: "#3a4b96", g: 1.57 }
  ];
  ALL.forEach(function (a) { a.music = 1; });

  // The pictures are drawn in art.js. On a page: x, y is where something stands, in % of the page;
  // s is its size, in % of the page's shorter side; d staggers its idle motion.
  function prop(name, x, y, s, style) { return '<i class="e" style="left:' + x + "%;top:" + y + "%;--s:" + s + ";" + (style || "") + '">' + ART.prop[name] + "</i>"; }
  // an instrument: scenery that bops while music plays and sends the notes up
  function inst(name, x, y, s, style) { return prop(name, x, y, s, style).replace('class="e"', 'class="e inst"'); }
  // a character drawn as scenery: tiny and far away, or peeking from behind something. Not pressable.
  function pic(id, x, y, s, style) { return '<i class="e far-pic" style="left:' + x + "%;top:" + y + "%;--s:" + s + ";" + (style || "") + '">' + ART.pic[id] + "</i>"; }
  function hill(x, y, w, h, c, style) { return '<i class="hill" style="left:' + x + "%;top:" + y + "%;width:" + w + "%;height:" + h + "%;background:" + c + ";" + (style || "") + '"></i>'; }
  function ground(c, h) { return '<i class="ground" style="background:' + c + (h ? ";height:" + h + "%" : "") + '"></i>'; }
  var SNOW = '<i class="snow"></i><i class="snow far"></i>', STARS = '<i class="stars"></i>';

  var UP = "z-index:3", LEFT = "transform:translate(-50%,-50%) scaleX(-1)";
  function fence(top, left, style) { return '<i class="fence" style="top:' + top + "%;" + (left ? "left:" + left + "%;" : "") + (style || "") + '"></i>'; }
  function water(l, t, w, h, style) { return '<i class="water" style="left:' + l + "%;top:" + t + "%;width:" + w + "%;height:" + h + "%;" + (style || "") + '"></i>'; }
  var ICE = "background:radial-gradient(ellipse at 50% 35%, #e3f6ff, #9fd8f2)";
  var WINDOW = '<i class="window" style="left:4%;top:7%"></i><i class="frame" style="left:4%;top:7%"></i>';

  // the concert stage: curtains, a spotlight and wooden boards
  var STAGE = '<i class="spot"></i><i class="boards"></i><i class="curtain l"></i><i class="curtain r"></i><i class="valance"></i>';
  var ROOM = WINDOW + '<i class="floor"></i>';
  var NIGHT_HILLS = STARS + hill(-20, 46, 90, 60, "#1f5a4a") + hill(40, 42, 90, 60, "#1a4f41") + ground("#17463a");
  var DAY_HILLS = hill(-20, 40, 80, 60, "#8fd46a") + hill(45, 36, 85, 60, "#7cc95a") + ground("#6fbf4d");
  var LEAVES = prop("leaf", 12, 20, 7, "transform:translate(-50%,-50%) rotate(-30deg)") + prop("leaf", 46, 12, 6) + prop("leaf", 70, 30, 7, "transform:translate(-50%,-50%) rotate(40deg)") + prop("leaf", 88, 14, 6);

  /* ---------- the books ----------
     One piece a page. The words name the instrument and the piece, with a cue where the music goes.
     On a page, each character is an instrument with a face: id is the piece it plays, pic (if given)
     the instrument drawn, so a whole band can play one piece. beat: how fast everyone sways. */
  var MEET_PAGES = [
    { text: "Hello, Piano! Piano has black keys and white keys. Listen: a quick little waltz by Chopin! [waltz]", sky: "sky-stage", beat: .7,
      scene: STAGE, animals: [ { id: "waltz", x: 50, y: 62, s: 52, d: 0 } ] },
    { text: "Hello, Violin! Violin is small, with four strings and a bow. Swish, swish: Violin sings about spring. [spring]", sky: "sky-day", beat: .6,
      scene: prop("sun", 86, 14, 20) + prop("cloud", 30, 12, 16) + DAY_HILLS + prop("tree", 84, 40, 40) + prop("flower", 10, 88, 10) + prop("tulip", 30, 92, 9) + prop("daisy", 74, 90, 9),
      animals: [ { id: "spring", x: 48, y: 62, s: 54, d: 0 } ] },
    { text: "Hello, Cello! Cello is a big violin. It stands on the floor and sings low and deep. [celloprelude]", sky: "sky-stage", beat: 1.1,
      scene: STAGE + prop("stand", 74, 70, 26), animals: [ { id: "celloprelude", x: 42, y: 60, s: 60, d: 0 } ] },
    { text: "Hello, Flute! Flute is a shiny silver pipe. Blow softly, and it sounds like morning. [morning]", sky: "sky-gold", beat: 1.2,
      scene: prop("sun", 74, 40, 30) + hill(-20, 46, 80, 60, "#8fd46a") + hill(45, 42, 85, 60, "#7cc95a") + ground("#6fbf4d") + prop("tree", 12, 40, 34) + prop("flower", 86, 90, 9),
      animals: [ { id: "morning", x: 44, y: 60, s: 58, d: 0 } ] },
    { text: "Hello, Trumpet! Trumpet is gold and shiny, and very, very loud. Ta-ta-taaa! [festival]", sky: "sky-stage", beat: .5,
      scene: STAGE, animals: [ { id: "festival", x: 50, y: 60, s: 56, d: 0 } ] },
    { text: "Hello, Harp! Harp has lots and lots of strings. Pluck them, and they sparkle. [harp]", sky: "sky-night", beat: 1.3,
      scene: NIGHT_HILLS + prop("moon", 84, 16, 18) + prop("star", 20, 14, 6) + prop("star", 60, 10, 5),
      animals: [ { id: "harp", x: 48, y: 60, s: 58, d: 0 } ] },
    { text: "Hello, Drum! Drum keeps the beat. Boom, boom, faster and faster, LOUDER and LOUDER! [mountainking]", sky: "sky-stage", beat: .35,
      scene: STAGE, animals: [ { id: "mountainking", x: 50, y: 62, s: 54, d: 0 } ] },
    { text: "Now everybody plays together. That is an orchestra! Hooray! [italian]", sky: "sky-stage", beat: .7, end: 1,
      scene: STAGE,
      animals: [ { id: "italian", pic: "cello", x: 20, y: 58, s: 38, d: .5 }, { id: "italian", pic: "drum", x: 50, y: 56, s: 32, d: .4 }, { id: "italian", pic: "trumpet", x: 82, y: 56, s: 28, d: .7 },
                 { id: "italian", pic: "violin", x: 36, y: 78, s: 28, d: .3, z: 4 }, { id: "italian", pic: "flute", x: 66, y: 80, s: 26, d: .9, z: 4 } ] }
  ];
  var BEETHOVEN_PAGES = [
    { text: "This music is by Beethoven. The violins start it with four big notes: da-da-da-DUM! [fifth]", sky: "sky-stage", beat: .6,
      scene: STAGE, animals: [ { id: "fifth", pic: "violin", x: 34, y: 62, s: 48, d: 0 }, { id: "fifth", pic: "cello", x: 70, y: 60, s: 52, d: .4 } ] },
    { text: "Piano plays a gentle little dance: step, step, turn around. [menuetto]", sky: "room", beat: 1,
      scene: ROOM + prop("teddy", 86, 86, 12, "z-index:5"), animals: [ { id: "menuetto", x: 60, y: 62, s: 52, d: 0, z: 4 } ] },
    { text: "The moon is up, but Piano is wide awake! Fast, fast, fast! [moonlight]", sky: "sky-night", beat: .35,
      scene: NIGHT_HILLS + prop("moon", 80, 16, 24) + prop("star", 20, 14, 6) + prop("star", 48, 10, 4),
      animals: [ { id: "moonlight", x: 42, y: 64, s: 52, d: 0 } ] },
    { text: "Trumpet stands up tall and plays a big, brave tune! [egmont]", sky: "sky-stage", beat: .6,
      scene: STAGE, animals: [ { id: "egmont", x: 50, y: 60, s: 56, d: 0 } ] },
    { text: "Violin and Cello dance round and round the meadow. Faster, faster! [eroica3]", sky: "sky-day", beat: .4,
      scene: prop("sun", 14, 14, 20) + prop("cloud", 62, 12, 16) + DAY_HILLS + prop("tree", 88, 40, 40) + prop("daisy", 20, 90, 9) + prop("flower", 70, 92, 9),
      animals: [ { id: "eroica3", x: 34, y: 62, s: 48, d: 0 }, { id: "eroica3", pic: "cello", x: 70, y: 60, s: 52, d: .4 } ] },
    { text: "Everybody plays together, as big and happy as can be. Hooray! [eroica]", sky: "sky-stage", beat: .7, end: 1,
      scene: STAGE,
      animals: [ { id: "eroica", pic: "cello", x: 20, y: 58, s: 38, d: .5 }, { id: "eroica", pic: "drum", x: 50, y: 56, s: 32, d: .1 }, { id: "eroica", pic: "trumpet", x: 82, y: 56, s: 28, d: .7 },
                 { id: "eroica", pic: "violin", x: 36, y: 78, s: 28, d: .3, z: 4 }, { id: "eroica", pic: "flute", x: 66, y: 80, s: 26, d: .9, z: 4 } ] }
  ];
  var MOZART_PAGES = [
    { text: "This music is by Mozart. Violin and Flute are in a hurry, hurry, hurry! [figaro]", sky: "sky-day", beat: .45,
      scene: prop("sun", 86, 14, 20) + prop("cloud", 28, 12, 16) + DAY_HILLS + prop("house", 14, 40, 30) + prop("tulip", 88, 90, 9),
      animals: [ { id: "figaro", x: 44, y: 62, s: 50, d: 0 }, { id: "figaro", pic: "flute", x: 74, y: 60, s: 48, d: .4 } ] },
    { text: "Piano plays a sonata: tinkle, tinkle, up and down the keys. [sonata]", sky: "room", beat: .7,
      scene: ROOM, animals: [ { id: "sonata", x: 60, y: 62, s: 52, d: 0, z: 4 } ] },
    { text: "Flute plays a happy, twirly tune, high and bright. Tweedle-dee! [fluteconcerto]", sky: "sky-day", beat: .5,
      scene: prop("sun", 84, 14, 20) + prop("cloud", 26, 12, 16) + DAY_HILLS + prop("tree", 12, 40, 36) + prop("tulip", 86, 90, 9) + prop("daisy", 70, 92, 8), animals: [ { id: "fluteconcerto", x: 48, y: 60, s: 58, d: 0 } ] },
    { text: "Violin plays quick, quick, quick, and Cello helps. [symphony40]", sky: "sky-stage", beat: .45,
      scene: STAGE + prop("stand", 50, 70, 22), animals: [ { id: "symphony40", x: 28, y: 62, s: 46, d: 0 }, { id: "symphony40", pic: "cello", x: 74, y: 60, s: 50, d: .4 } ] },
    { text: "At night, Violin and Cello play a little night music for the stars. [nachtmusik]", sky: "sky-night", beat: .6,
      scene: NIGHT_HILLS + prop("moon", 16, 16, 20) + prop("star", 60, 12, 6) + prop("star", 84, 22, 4) + prop("pine", 88, 46, 30),
      animals: [ { id: "nachtmusik", pic: "violin", x: 34, y: 62, s: 46, d: 0 }, { id: "nachtmusik", pic: "cello", x: 68, y: 60, s: 52, d: .4 } ] },
    { text: "Night, night. Violin and Cello play a soft, sleepy song for you. Goodnight! [goodnight]", sky: "sky-night", beat: 1.4, end: 1,
      scene: NIGHT_HILLS + prop("moon", 84, 14, 18) + prop("star", 20, 14, 7) + prop("star", 50, 10, 5) + prop("star", 66, 22, 4),
      animals: [ { id: "goodnight", pic: "violin", x: 30, y: 64, s: 46, d: 0 }, { id: "goodnight", x: 68, y: 62, s: 52, d: .5 } ] }
  ];
  var SEASON_PAGES = [
    { text: "Violin plays the seasons. First comes spring: the birds sing and the flowers wake up. [spring]", sky: "sky-day", beat: .6,
      scene: prop("sun", 88, 14, 20) + prop("cloud", 40, 12, 16) + DAY_HILLS + prop("tree", 84, 40, 42) +
             prop("flower", 8, 88, 10) + prop("tulip", 30, 92, 10) + prop("daisy", 70, 90, 9) + prop("flower", 94, 90, 9),
      animals: [ { id: "spring", x: 48, y: 60, s: 56, d: 0 } ] },
    { text: "Summer. The sun is hot, and everything feels slow and sleepy. [summer]", sky: "sky-gold", beat: 1.5,
      scene: prop("sun", 80, 16, 28) + hill(-20, 42, 80, 60, "#a8d65f") + hill(45, 38, 85, 60, "#9acb52") + ground("#8fc24a") + prop("tree", 14, 38, 44) + prop("sunflower", 90, 66, 12),
      animals: [ { id: "summer", x: 50, y: 60, s: 56, d: 0 } ] },
    { text: "Boom! A summer storm! Violin plays the wind and the pouring rain. [storm]", sky: "sky-storm", beat: .3,
      scene: prop("stormcloud", 24, 18, 26) + prop("stormcloud", 74, 14, 30) + hill(-20, 42, 80, 60, "#5f8a4a") + hill(45, 38, 85, 60, "#557f42") + ground("#4f773d"),
      animals: [ { id: "storm", x: 50, y: 62, s: 54, d: 0 } ] },
    { text: "Autumn. The leaves come tumbling down. Time to dance! [autumn]", sky: "sky-autumn", beat: .55,
      scene: LEAVES + hill(-20, 42, 80, 60, "#d9a441") + hill(45, 38, 85, 60, "#c98f34") + ground("#b9822e") + prop("autumntree", 86, 40, 42),
      animals: [ { id: "autumn", x: 46, y: 60, s: 56, d: 0 } ] },
    { text: "Winter. Brrr! Violin shivers and shakes in the cold, cold snow. [winter]", sky: "sky-snow", beat: .3,
      scene: prop("cloud", 70, 12, 16) + hill(-20, 42, 80, 60, "#e9f4fb") + hill(40, 40, 90, 60, "#dcedf8") + ground("#fff") + prop("snowpine", 88, 54, 26) + prop("snowflake", 16, 18, 8) + prop("snowflake", 52, 10, 6) + SNOW,
      animals: [ { id: "winter", x: 46, y: 62, s: 54, d: 0 } ] },
    { text: "Inside by the warm fire, Violin sings a cozy song while the rain goes pitter-patter. Goodnight! [fireside]", sky: "room", beat: 1.4, end: 1,
      scene: ROOM + '<i class="hearth" style="left:56%;top:26%"></i>' + pic("fire", 78, 71, 26),
      animals: [ { id: "fireside", x: 34, y: 60, s: 56, d: 0, z: 4 } ] }
  ];

  // Great music: the Nutcracker, the New World Symphony and Chopin.
  var NUTTREE = pic("tree", 80, 58, 40, "z-index:2") + prop("gift", 66, 84, 10, "z-index:3") + prop("gift", 92, 86, 8, "z-index:3") + prop("stocking", 46, 22, 8);
  var GREAT_PAGES = [
    { text: "This music is from The Nutcracker, a Christmas story. The toy soldiers march: left, right, left, right! [ncmarch]", sky: "room", beat: .55,
      scene: ROOM + NUTTREE, animals: [ { id: "ncmarch", x: 40, y: 62, s: 46, d: 0, z: 4 }, { id: "ncmarch", pic: "drum", x: 18, y: 78, s: 26, d: .4, z: 4 } ] },
    { text: "Celesta looks like a little piano, but it rings like tiny bells. Here comes the Sugar Plum Fairy: tiptoe, tiptoe. [sugarplum]", sky: "sky-night", beat: .9,
      scene: STARS + prop("moon", 84, 14, 18) + prop("star", 20, 14, 6) + prop("star", 56, 10, 4) + hill(-20, 46, 90, 60, "#d5e3f5") + hill(40, 42, 90, 60, "#c3d3ee") + ground("#e4ecfb") + SNOW,
      animals: [ { id: "sugarplum", x: 50, y: 62, s: 52, d: 0 } ] },
    { text: "A Russian dance! Jump, kick, spin, faster and faster. Hey! [trepak]", sky: "sky-snow", beat: .3,
      scene: prop("cloud", 70, 12, 16) + hill(-20, 42, 80, 60, "#e9f4fb") + hill(40, 40, 90, 60, "#dcedf8") + ground("#fff") + prop("snowpine", 90, 54, 26) + SNOW,
      animals: [ { id: "trepak", x: 36, y: 62, s: 48, d: 0 }, { id: "trepak", pic: "drum", x: 70, y: 70, s: 34, d: .4 } ] },
    { text: "Three flutes play a dance together: tootle-oo, tootle-oo! [reedflutes]", sky: "sky-stage", beat: .6,
      scene: STAGE, animals: [ { id: "reedflutes", x: 28, y: 62, s: 40, d: 0 }, { id: "reedflutes", x: 50, y: 58, s: 42, d: .3 }, { id: "reedflutes", x: 72, y: 62, s: 40, d: .6 } ] },
    { text: "Harp plays, and the flowers wake up and waltz: one, two, three, one, two, three. [flowers]", sky: "sky-day", beat: .7,
      scene: prop("sun", 86, 14, 20) + prop("cloud", 30, 12, 16) + DAY_HILLS + prop("flower", 10, 86, 11) + prop("tulip", 24, 92, 10) + prop("daisy", 74, 88, 10) + prop("flower", 88, 92, 11) + prop("tulip", 62, 94, 9) + prop("sunflower", 92, 66, 12),
      animals: [ { id: "flowers", x: 46, y: 60, s: 54, d: 0 } ] },
    { text: "This music is by Dvořák, about a big new world across the sea. Trumpet plays a mighty tune! [newworld]", sky: "sky-day", beat: .6,
      scene: prop("sun", 14, 14, 18) + prop("cloud", 60, 12, 18) + DAY_HILLS + prop("house", 88, 42, 22),
      animals: [ { id: "newworld", x: 50, y: 58, s: 44, d: 0 }, { id: "newworld", pic: "drum", x: 22, y: 74, s: 30, d: .4 }, { id: "newworld", pic: "violin", x: 78, y: 74, s: 30, d: .7 } ] },
    { text: "The sun goes down. English Horn sings a soft song about going home. [largo]", sky: "sky-dusk", beat: 1.6,
      scene: hill(-20, 46, 90, 60, "#8f7fb8") + hill(40, 42, 90, 60, "#7a6aa6") + ground("#6a5a96") + prop("house", 80, 46, 24),
      animals: [ { id: "largo", x: 38, y: 60, s: 56, d: 0 } ] },
    { text: "Now Chopin! Piano plays a proud, brave dance: ta-dum, ta-dum! [polonaise]", sky: "sky-stage", beat: .5,
      scene: STAGE, animals: [ { id: "polonaise", x: 50, y: 62, s: 52, d: 0 } ] },
    { text: "Pitter, patter. Piano plays the raindrops: drip, drip, drip, all day long. [raindrop]", sky: "sky-storm", beat: 1.1,
      scene: prop("cloud", 20, 14, 22, "z-index:2") + prop("cloud", 70, 10, 20, "z-index:2") + hill(-20, 42, 80, 60, "#5f8a4a") + hill(45, 38, 85, 60, "#557f42") + ground("#4f773d") + '<i class="rain"></i>',
      animals: [ { id: "raindrop", x: 50, y: 62, s: 52, d: 0 } ] },
    { text: "The stars come out. Piano plays a dreamy night song. Goodnight! [nocturne]", sky: "sky-night", beat: 1.5, end: 1,
      scene: NIGHT_HILLS + prop("moon", 16, 16, 20) + prop("star", 60, 12, 6) + prop("star", 84, 22, 4) + prop("star", 40, 20, 4),
      animals: [ { id: "nocturne", x: 44, y: 62, s: 52, d: 0 } ] }
  ];

  // module: the colour of the plastic sound module and its shaded side.
  // grid: [columns when wide, columns when tall]; flow "column" fills the wide grid downwards.
  var BOOKS = [
    { id: "meet", title: "Meet the Instruments", kind: "Music", cover: ["violin", "trumpet", "drum"], sky: "sky-stage", module: ["#7b4fc9", "#55339a", "#36205f"], pages: MEET_PAGES, grid: [2, 4], flow: "column",
      keys: ["waltz", "spring", "celloprelude", "morning", "festival", "harp", "mountainking", "italian"] },
    { id: "beethoven", title: "Beethoven", kind: "Music", cover: ["violin", "piano", "trumpet"], sky: "sky-stage", module: ["#3a3145", "#241d2c", "#17121d"], pages: BEETHOVEN_PAGES, grid: [2, 3], flow: "column",
      keys: ["fifth", "menuetto", "moonlight", "egmont", "eroica3", "eroica"] },
    { id: "mozart", title: "Mozart", kind: "Music", cover: ["violin", "piano", "flute"], sky: "sky-day", module: ["#c8443c", "#952d27", "#5e1b17"], pages: MOZART_PAGES, grid: [2, 3], flow: "column",
      keys: ["figaro", "sonata", "fluteconcerto", "symphony40", "nachtmusik", "goodnight"] },
    { id: "seasons", title: "The Four Seasons", kind: "Music by Vivaldi", cover: ["s_spring", "violin", "s_winter"], sky: "sky-day", module: ["#5aa9a0", "#3a7d75", "#24514c"], pages: SEASON_PAGES, grid: [2, 3], flow: "column",
      keys: ["spring", "summer", "storm", "autumn", "winter", "fireside"],
      icons: { spring: "s_spring", summer: "s_summer", storm: "s_storm", autumn: "s_autumn", winter: "s_winter", fireside: "s_fireside" } },
    { id: "great", title: "Great Music", kind: "Tchaikovsky, Dvořák, Chopin", cover: ["celesta", "trumpet", "piano"], sky: "sky-night", module: ["#2f7fb5", "#1f5c8a", "#143d5c"], pages: GREAT_PAGES, grid: [2, 5], flow: "column",
      keys: ["ncmarch", "sugarplum", "trepak", "reedflutes", "flowers", "newworld", "largo", "polonaise", "raindrop", "nocturne"],
      icons: { ncmarch: "i_gift", raindrop: "i_rain", nocturne: "i_moon" } }
  ];
  var ANIMALS = [], PAGES = [], book = null;
  // What a button shows behind its picture: a little scene that suits the music.
  var CREAM = "radial-gradient(#fffaf0, #ffe4b0)", SKY = "linear-gradient(#69c3ff, #c9ecff)", STORM = "linear-gradient(#5d6a86, #9aa6bd)", FALL = "linear-gradient(#ffe0b0, #ffb877)",
      MEADOW = "linear-gradient(#7cc8ff 0, #b5e2ff 60%, #74c455 60%, #5fb043 100%)", NIGHT = "linear-gradient(#1c245c 0, #33407f 62%, #1f5a4a 62%)",
      DUSK = "linear-gradient(#4f66b8 0, #7f97d8 62%, #c3d3ee 62%)", HEARTH = "linear-gradient(#3a241c, #2b1a14)", VELVET = "radial-gradient(#8e3a7a, #4a1d4f)";
  var SCENE = { meet: VELVET, beethoven: VELVET, mozart: CREAM, seasons: SKY, great: NIGHT };
  var BEHIND = { moonlight: NIGHT, nachtmusik: NIGHT, goodnight: NIGHT, harp: NIGHT, fluteconcerto: MEADOW, eroica3: MEADOW, spring: MEADOW, figaro: MEADOW, morning: "linear-gradient(#ffb347, #ffe08a)",
    summer: "linear-gradient(#ffd98a, #ffc46b)", storm: STORM, autumn: FALL, winter: DUSK, fireside: HEARTH, menuetto: CREAM, sonata: CREAM,
    ncmarch: HEARTH, trepak: DUSK, flowers: MEADOW, newworld: MEADOW, largo: "linear-gradient(#ffb07a, #8f7fb8)", polonaise: VELVET, raindrop: STORM, reedflutes: VELVET };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  // ANIMAL_SOUNDS, when a page defines it, holds the recordings as data: URLs (the one-file build).
  var inline = window.ANIMAL_SOUNDS || null;
  var byId = {}, keys = {}, onPage = {}, homePage = {}, pageEls = [], page = 0;
  ALL.forEach(function (a) { byId[a.id] = a; });

  /* ---------- sound ---------- */
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, buffers = {}, playing = null, wanted = null;

  function b64ToBuffer(url) {
    var bin = atob(url.slice(url.indexOf(",") + 1)), n = bin.length, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
  }
  function decode(id, data) {
    ctx.decodeAudioData(data, function (buf) {            // callback form: Safari before 14.1 has no promise form
      delete loading[id];
      buffers[id] = buf; env[id] = envelope(buf);
      // pressed while it was still loading: play it now, with its acting, if it is still wanted
      if (wanted === id) { wanted = null; lastAt = 0; lastId = null; speak(id); }
    }, function () { failed(id); });
  }
  function load(id) {
    if (inline && inline[id]) { decode(id, b64ToBuffer(inline[id])); return; }
    var x = new XMLHttpRequest();
    x.open("GET", "sounds/" + id + ".mp3");
    x.responseType = "arraybuffer";
    x.timeout = 30000;
    x.onload = function () { if (x.status === 200 || x.status === 0) decode(id, x.response); else failed(id); };
    x.onerror = x.ontimeout = function () { failed(id); };
    x.send();
  }
  // could not load or decode: stop waiting for it (a later press tries again)
  function failed(id) {
    delete loading[id];
    if (wanted === id) { wanted = null; quiet(id); }
  }
  function initAudio() {
    if (!AC || ctx) return;
    ctx = new AC();
    loadMusic();
  }
  // Music is long, and decoded music is large: only the open book's pieces are kept, the rest let go.
  var loading = {};
  function loadMusic() {
    if (!ctx) return;
    ALL.forEach(function (a) {
      if (!a.music) return;
      var need = !!book && book.keys.indexOf(a.id) >= 0;
      if (need && !buffers[a.id] && !loading[a.id]) { loading[a.id] = 1; load(a.id); }
      if (!need && buffers[a.id]) { delete buffers[a.id]; delete env[a.id]; }
    });
  }
  // Safari only lets sound start from inside a touch, and suspends it again after a phone call or a
  // switch of apps, so every touch wakes it. Coming back to the app it can also hand back sound that is
  // "interrupted", closed, or running with a clock that never moves, and then waking it does nothing:
  // the app would stay silent until it was closed and reopened. So sound found in any of those states
  // is replaced by a fresh one (the recordings already loaded are kept and work in the new one).
  var broken = false;
  function rebuild() {
    var old = ctx;
    if (playing) { var p = playing; playing = null; try { p.src.onended = null; } catch (e) {} quiet(p.id); }
    try { ctx = new AC(); } catch (e) { return; }
    broken = false;
    try { if (old && old.state !== "closed" && old.close) old.close(); } catch (e) {}
  }
  function ensure() { if (ctx && (broken || ctx.state === "closed" || ctx.state === "interrupted")) rebuild(); }
  function wake() {
    if (!ctx) return;
    ensure();
    if (ctx.state !== "running" && ctx.resume) { try { var r = ctx.resume(); if (r && r.catch) r.catch(function () {}); } catch (e) {} }
  }
  // back from the background: if the sound is not running, or its clock is stuck, replace it at the next touch
  document.addEventListener("visibilitychange", function () {
    if (document.hidden || !ctx) return;
    if (ctx.state !== "running") { broken = true; return; }
    var c = ctx, t0 = c.currentTime;
    setTimeout(function () { if (ctx === c && c.currentTime === t0) broken = true; }, 500);
  });
  window.addEventListener("pageshow", function (e) { if (e.persisted && ctx) broken = true; });

  function stop() {
    if (!playing) return;
    var p = playing; playing = null;
    p.src.onended = null;
    // a short fade, so a sound cut off by the next one slides away instead of clicking off
    try { p.gain.gain.cancelScheduledValues(ctx.currentTime); p.gain.gain.setValueAtTime(p.gain.gain.value, ctx.currentTime); p.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + .15); p.src.stop(ctx.currentTime + .16); } catch (e) {}
    endedAt = Date.now();
    quiet(p.id);
  }
  // Each clip is an untouched excerpt of its recording: it is levelled (g) and eased in and out here.
  function start(id, vol, again) {
    try { begin(id, vol); }
    catch (e) { if (again) return; broken = true; rebuild(); start(id, vol, true); }
  }
  function begin(id, vol) {
    var src = ctx.createBufferSource(), gain = ctx.createGain(), t = ctx.currentTime, len = buffers[id].duration;
    vol *= byId[id].g || 1;
    src.buffer = buffers[id]; src.connect(gain); gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0, t); gain.gain.linearRampToValueAtTime(vol, t + .06);
    gain.gain.setValueAtTime(vol, t + Math.max(.1, len - 2.5)); gain.gain.linearRampToValueAtTime(0, t + len);
    var me = { id: id, src: src, gain: gain, vol: vol, at: ctx.currentTime };
    src.onended = function () { if (playing === me) { playing = null; endedAt = Date.now(); quiet(id); } };
    playing = me;
    src.start(0);
  }

  /* ---------- acting ---------- */
  // The drawings are jointed (art.js). While a sound plays, each joint is posed from two numbers:
  // a, which eases to 1 while the animal is sounding and back to 0 after, and v, the loudness of
  // the recording at this instant. So a jaw opens on each bark and a howl holds the head up.
  var env = {}, acts = [], raf = 0, lastTick = 0;
  function envelope(buf) {
    var d = buf.getChannelData(0), n = Math.max(1, Math.floor(buf.sampleRate / 60)), out = [], top = 0, i, j;
    for (i = 0; i + n <= d.length; i += n) { var s = 0; for (j = i; j < i + n; j += 4) s += d[j] * d[j]; s = Math.sqrt(s / (n / 4)); out.push(s); if (s > top) top = s; }
    for (i = 0; i < out.length; i++) out[i] = Math.min(1, Math.pow(out[i] / (top * .8 || 1), .7));
    var soft = [];                                        // average over about a twelfth of a second, so flutter in the recording does not show
    for (i = 0; i < out.length; i++) { var sum = 0, c = 0; for (j = i - 2; j <= i + 2; j++) if (out[j] != null) { sum += out[j]; c++; } soft.push(sum / c < .12 ? 0 : sum / c); }
    return soft;
  }
  function act(node, id) {
    for (var i = acts.length - 1; i >= 0; i--) if (acts[i].node === node) { ART.rest(acts[i].parts); acts.splice(i, 1); }
    node.classList.add("act");
    acts.push({ node: node, id: id, parts: ART.rigOf(node), a: 0, v: 0, u: 0, t0: Date.now() });
    if (!raf) { lastTick = Date.now(); raf = requestAnimationFrame(tick); }
  }
  var heardAt = 0, heardTime = -1;
  function tick() {
    var now = Date.now(), dt = Math.min(.1, (now - lastTick) / 1000); lastTick = now;
    if (playing) {                                        // the music must be moving: if the iPad paused it, or it ran past its end, stop
      if (ctx.currentTime !== heardTime) { heardTime = ctx.currentTime; heardAt = now; }
      else if (now - heardAt > 1200) { broken = true; stop(); }
      if (playing && ctx.currentTime - playing.at > playing.src.buffer.duration + .5) stop();
    } else heardAt = now;
    for (var i = acts.length - 1; i >= 0; i--) {
      var m = acts[i], live = (playing && playing.id === m.id) || wanted === m.id, t = (now - m.t0) / 1000, tv = 0;
      if (live && playing && env[m.id]) tv = env[m.id][Math.floor((ctx.currentTime - playing.at) * 60)] || 0;
      else if (live) tv = .5 + .5 * Math.sin(t * 7);                       // no sound (yet): mime it
      m.a += ((live ? 1 : 0) - m.a) * (1 - Math.exp(-dt * (live ? 7 : 4.5)));
      m.v += (tv - m.v) * (1 - Math.exp(-dt * (tv > m.v ? 26 : 11)));      // mouths: quick to open, slower to close
      m.u += (tv - m.u) * (1 - Math.exp(-dt * (tv > m.u ? 9 : 3.5)));      // bodies: swell and settle
      if (!live && m.a < .01) { ART.rest(m.parts); m.node.classList.remove("act"); acts.splice(i, 1); }
      else ART.pose(m.parts, m.a, m.v, t, m.u);
    }
    raf = acts.length ? requestAnimationFrame(tick) : 0;
  }

  /* ---------- an animal speaks ---------- */
  // Calm for grown-up ears, however the buttons are mashed:
  // - a sound that is playing finishes when its own button or picture is pressed again;
  // - a different sound can only cut in once the playing one has had half a second (or has
  //   finished, if it is shorter), so mashing two buttons can't make a stutter of half-sounds;
  // - the same sound again needs a short breath after it ends;
  // - the same sound over and over gets a little softer each time, down to about half, and is back
  //   to full as soon as another sound is played or there is a few seconds' pause.
  var bubbleTimer = 0, lastAt = 0, lastId = null, endedAt = 0, streak = 0;
  var HOLD = 500, BREATH = 400, RESET = 6000;
  var JUMP = 1000;                                       // a button that turns the page waits a second after the last piece started
  var WAIT = 6000;                                       // how long a pressed piece that is still loading may keep everyone acting
  // On a story page where someone has borrowed a sound (the rooster who moos), pressing them plays that sound.
  function voice(id) {
    var as = PAGES[page] && PAGES[page].as;
    if (as) for (var k in as) if (as[k] === id) return k;
    return id;
  }
  // true when the calm rules below would ignore a press of id right now
  function refused(id) {
    var now = Date.now();
    var busy = playing ? playing.id : (wanted && now - lastAt < 1200 ? wanted : null);
    if (busy) {
      if (busy === id) return true;
      var len = playing && buffers[busy] ? buffers[busy].duration * 1000 : 1200;
      return now - lastAt < Math.min(len, HOLD);
    }
    return now - lastAt < 250 || (id === lastId && now - endedAt < BREATH);
  }
  // A button (or a touch that lands near one) takes you to its piece's page, then plays it there.
  function playKey(id) {
    var h = homePage[id];
    if (h != null && h !== page) { if (refused(id) || Date.now() - lastAt < JUMP) return; show(h, h > page ? 1 : -1); }
    speak(id);
  }
  function speak(id) {
    var a = byId[id]; if (!a) return;
    var now = Date.now();
    if (refused(id)) return;
    if (homePage[id] != null && homePage[id] !== page && !pageEls[page].querySelector('.animal[data-id="' + id + '"]')) return;
    streak = id === lastId && now - Math.max(endedAt, lastAt) < RESET ? streak + 1 : 0;
    lastAt = now; lastId = id;
    initAudio(); wake(); stop(); ensure();
    wanted = null;
    if (ctx && buffers[id]) start(id, Math.max(.5, 1 - streak * .12));
    else {                                               // not loaded yet: act it out while it loads, for a few seconds at most
      wanted = id;
      if (ctx && !loading[id]) { loading[id] = 1; load(id); }
      setTimeout(function () { if (wanted === id) { wanted = null; quiet(id); } }, WAIT);
    }

    if (!keys[id]) return;
    keys[id].classList.add("on"); act(keys[id], id);
    var pg = PAGES[page], words = $("words");
    if (pg.text) cuePressed(id);
    else {
      words.innerHTML = a.line || "The " + a.name + " says <b>" + a.says + "!</b>";
      words.classList.remove("pop"); void words.offsetWidth; words.classList.add("pop");
    }

    var stage = $("stage"), sr = stage.getBoundingClientRect(), bubble = $("bubble"), cameo = $("cameo");
    // In a story a sound can come out of someone else (the rooster who moos), or from far away.
    var star = pageEls[page].querySelector('[data-id="' + ((pg.as && pg.as[id]) || id) + '"]'), far = pg.far && pg.far[id];
    var x, y;
    var away = far && pageEls[page].querySelector('[data-far="' + id + '"]');
    var band = pageEls[page].querySelectorAll('.animal[data-id="' + id + '"]');
    if (band.length) {                                     // everyone playing this piece plays, the page sways and notes float up
      groove(true);
      for (var bi = 0; bi < band.length; bi++) { band[bi].classList.add("sing"); act(band[bi], id); }
      var mr = band[0].getBoundingClientRect(); x = mr.left + mr.width / 2 - sr.left; y = mr.top - sr.top;
      cameo.classList.remove("show");
    }
    else if (away) {                                            // the far-off one is in the picture: it acts and the bubble sits over it
      act(away, id);
      var fr = away.getBoundingClientRect();
      x = fr.left + fr.width / 2 - sr.left; y = fr.top - sr.top;
      cameo.classList.remove("show");
    }
    else if (far) { x = sr.width * far[0] / 100; y = sr.height * far[1] / 100; cameo.classList.remove("show"); }
    else if (star) {
      star.classList.add("sing"); act(star, id);
      var r = star.getBoundingClientRect();
      x = r.left + r.width / 2 - sr.left; y = r.top - sr.top;
      cameo.classList.remove("show");
    } else {                                              // not on this page: it pops up from the bottom
      cameo.firstChild.innerHTML = ART.pic[a.id];
      cameo.classList.add("show"); act(cameo, id);
      x = sr.width / 2; y = sr.height * .5;
    }
    bubble.textContent = a.says + (a.music ? " \u266a" : "!");
    bubble.classList.toggle("tune", !!a.music);
    if (pg.text) {                                         // in a story the bubble also shows whose sound it is
      var face = el("span", "face"); face.innerHTML = keyPic(id); face.style.background = backdrop(id);
      bubble.insertBefore(face, bubble.firstChild);
    }
    var half = bubble.offsetWidth / 2 + 10;
    bubble.style.left = Math.max(half, Math.min(sr.width - half, x)) + "px";
    bubble.style.top = Math.max(bubble.offsetHeight + 16, y - 6) + "px";
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
  }
  function quiet(id) {
    if (keys[id]) keys[id].classList.remove("on");
    groove(false);
    var star = document.querySelectorAll(".animal.sing");
    for (var i = 0; i < star.length; i++) star[i].classList.remove("sing");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () { if (!playing) { $("bubble").classList.remove("show"); $("cameo").classList.remove("show"); } }, 350);
  }

  // While music plays the page grooves, and notes rise from the instruments (or the players).
  var noteTimer = 0, NOTE = "";
  function groove(on) {
    clearInterval(noteTimer); noteTimer = 0;
    pageEls.forEach(function (p) { p.classList.remove("groove"); });
    if (!on || !pageEls[page]) return;
    var pg = pageEls[page]; pg.classList.add("groove");
    if (!NOTE) NOTE = ART.prop.note.replace(/fill="#[0-9a-f]+"/g, 'fill="currentColor"');
    var from = pg.querySelectorAll(".inst"), n = 0;
    if (!from.length) from = pg.querySelectorAll(".animal");
    noteTimer = setInterval(function () {
      var src = from[n++ % from.length], sr = $("stage").getBoundingClientRect(), r = src.getBoundingClientRect();
      var f = el("i", "flynote");
      f.innerHTML = NOTE;
      f.style.cssText = "left:" + (r.left - sr.left + r.width * (.3 + Math.random() * .4)) + "px;top:" + (r.top - sr.top + r.height * .25) + "px;--dx:" + (Math.random() * 16 - 8).toFixed(1) +
        ";--rot:" + (Math.random() * 40 - 20).toFixed(0) + "deg;color:" + ["#ff6b8f", "#ffb43a", "#5aa9ff", "#7bd36a", "#b48cff"][n % 5];
      $("stage").appendChild(f);
      setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 2600);
    }, 520);
  }

  /* ---------- pages ---------- */
  function show(n, dir) {
    n = (n + PAGES.length) % PAGES.length;
    stop(); wanted = null;
    $("bubble").classList.remove("show"); $("cameo").classList.remove("show");
    pageEls.forEach(function (p, i) { p.className = "page " + PAGES[i].sky + (i === n ? " show" + (dir ? (dir > 0 ? " in-next" : " in-prev") : "") : ""); });
    page = n;
    document.body.classList.toggle("story", !!PAGES[n].text);
    $("end").classList.remove("show");
    if (PAGES[n].text) tell(PAGES[n]); else { cues = []; $("words").textContent = PAGES[n].words; mark(); }
    var dots = $("dots").children;
    for (var i = 0; i < dots.length; i++) dots[i].className = i === n ? "on" : "";
    ANIMALS.forEach(function (a) { keys[a.id].classList.toggle("here", !PAGES[n].text && onPage[a.id] === n); });
  }

  /* ---------- story pages ---------- */
  // A story page's text holds cues like [cow]: a little picture of that sound's button, set in the
  // sentence where the sound belongs. The cue whose turn it is pulses, and so does its button; when
  // the child presses it the cue is ticked off and the next one takes its turn. After the last, the
  // arrow to the next page pulses. Every button still works at any time: nothing is ever locked.
  var cues = [], at = 0;
  // a button's picture: the instrument, or what the book shows for that piece instead (the season)
  function keyPic(id) { return ART.pic[(book && book.icons && book.icons[id]) || id]; }
  function backdrop(id) { return BEHIND[id] || SCENE[book.id] || MEADOW; }
  function tell(pg) {
    var words = $("words"), parts = pg.text.split(/\[(\w+)\]/);
    words.innerHTML = ""; cues = []; at = 0;
    parts.forEach(function (part, i) {
      if (i % 2 === 0) { if (part) words.appendChild(document.createTextNode(part)); return; }
      var c = el("button", "cue"), s = el("span");
      c.setAttribute("aria-label", byId[part].name); c.setAttribute("data-id", part);
      s.innerHTML = keyPic(part); s.style.background = backdrop(part); c.appendChild(s);
      press(c, function () { speak(part); });
      words.appendChild(c); cues.push({ id: part, el: c });
    });
    mark();
  }
  function mark() {
    var want = cues[at] ? cues[at].id : null;
    cues.forEach(function (c, i) { c.el.className = "cue" + (i < at ? " done" : i === at ? " next" : ""); });
    ANIMALS.forEach(function (a) { if (keys[a.id]) keys[a.id].classList.toggle("next", a.id === want); });
    $("next").classList.toggle("go", cues.length > 0 && !want && !PAGES[page].end);
  }
  function cuePressed(id) {
    if (!cues[at] || cues[at].id !== id) return;
    at++; mark();
    if (at === cues.length) { if (PAGES[page].end) $("end").classList.add("show"); else sparkle(PAGES[page].big ? 22 : 10); }
  }
  // the page's last sound is done: a few stars fly up from the middle of the picture
  function sparkle(n) {
    var stage = $("stage");
    for (var i = 0; i < n; i++) {
      var s = el("i", "confetti"), a = Math.random() * 6.283, d = 18 + Math.random() * 26;
      s.style.cssText = "--dx:" + (Math.cos(a) * d).toFixed(1) + ";--dy:" + (Math.sin(a) * d - 14).toFixed(1) + ";animation-delay:" + (Math.random() * .18).toFixed(2) + "s;background:" + ["#ffd23e", "#ff8fc0", "#7fd6f5", "#fff"][i % 4];
      stage.appendChild(s);
      (function (s) { setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1500); })(s);
    }
  }

  /* ---------- sizes ---------- */
  function layout() {
    var w = window.innerWidth, h = window.innerHeight, tall = h > w * 1.05, n = ANIMALS.length || 1;
    document.body.classList.toggle("tall", tall);
    // The grid of buttons takes about a third of the screen; pick the column count that gives the biggest buttons.
    var boxW = tall ? w - 44 : w * .36, boxH = tall ? h * .36 - 50 : h - 84 - Math.max(44, Math.min(w * .05, 60)), best = 0, cols = 1;   // less the strip above the buttons
    for (var c = 1; c <= n; c++) {
      var rows = Math.ceil(n / c), b = Math.min(boxW / (c * 1.16), boxH / (rows * 1.16));
      if (b > best) { best = b; cols = c; }
    }
    var flow = "";
    if (book && book.grid) {                               // a storybook fixes its grid, so buttons keep their neighbours
      cols = book.grid[tall ? 1 : 0];
      var rws = Math.ceil(n / cols);
      best = Math.min(boxW / (cols * 1.16), boxH / (rws * 1.16));
      if (book.flow === "column" && !tall) flow = rws;
    }
    var root = document.documentElement.style;
    root.setProperty("--b", Math.floor(Math.min(best, 150)) + "px");
    root.setProperty("--cols", cols);
    $("keys").style.gridAutoFlow = flow ? "column" : "";
    $("keys").style.gridTemplateRows = flow ? "repeat(" + flow + ", var(--b))" : "";
    $("keys").style.gridTemplateColumns = flow ? "none" : "";
    $("keys").style.gridAutoColumns = flow ? "var(--b)" : "";
    var s = $("stage").getBoundingClientRect();
    root.setProperty("--u", (Math.min(s.width, s.height * 1.25) / 100).toFixed(2) + "px");
    s = $("stage").getBoundingClientRect();                // the words' height follows --u, so measure once more
    root.setProperty("--u", (Math.min(s.width, s.height * 1.25) / 100).toFixed(2) + "px");
  }

  /* ---------- build ---------- */
  function press(node, fn) {
    // pointerdown, not click: a toddler's press is long and sloppy, and the sound should come at once
    var ev = window.PointerEvent ? "pointerdown" : "touchstart";
    node.addEventListener(ev, function (e) { e.preventDefault(); node.classList.add("down"); fn(e); });
    node.addEventListener("click", function (e) { if (e.detail === 0) fn(e); });   // keyboard and switch access
  }

  ["pointerup", "pointercancel", "touchend", "touchcancel", "blur"].forEach(function (t) {
    window.addEventListener(t, function () {
      var d = document.querySelectorAll(".animal.down, .key.down");
      for (var i = 0; i < d.length; i++) d[i].classList.remove("down");
    });
  });

  /* ---------- books ---------- */
  function open(b) {
    stop(); wanted = null;
    book = b; PAGES = b.pages; ANIMALS = b.keys.map(function (id) { return byId[id]; });
    pageEls.forEach(function (p) { p.parentNode.removeChild(p); });
    pageEls = []; keys = {}; onPage = {}; homePage = {};
    $("dots").innerHTML = ""; $("keys").innerHTML = "";
    var root = document.documentElement.style;
    root.setProperty("--module", b.module[0]); root.setProperty("--module-edge", b.module[1]); root.setProperty("--hole", b.module[2]);

  PAGES.forEach(function (p, i) {
    var pg = el("div", "page");
    pg.innerHTML = p.scene;
    if (p.beat) pg.style.setProperty("--beat", p.beat + "s");
    p.animals.forEach(function (pos) {
      var a = byId[pos.id];
      if (!(a.id in onPage) && !p.text) onPage[a.id] = i;
      if (!(a.id in homePage)) homePage[a.id] = i;
      var b = el("button", "animal");
      b.setAttribute("data-id", a.id);
      b.setAttribute("aria-label", a.name);
      if (pos.f) b.className += " flip";
      if (pos.air) b.className += " perch";
      b.style.cssText = (pos.css || "left:" + pos.x + "%;top:" + pos.y + "%") + ";--s:" + pos.s + ";--d:-" + pos.d + "s" + (pos.z ? ";z-index:" + pos.z : "");
      var s = el("span"); s.innerHTML = ART.pic[pos.pic || a.id]; b.appendChild(s);
      press(b, function () { speak(voice(a.id)); });
      pg.appendChild(b);
    });
    $("stage").insertBefore(pg, $("cameo"));
    pageEls.push(pg);
    $("dots").appendChild(el("i"));
  });

  ANIMALS.forEach(function (a) {
    var k = el("button", "key");
    k.setAttribute("aria-label", a.name);
    k.setAttribute("data-id", a.id);
    var col = (b.colors && b.colors[a.id]) || [a.c, a.cd];
    k.style.cssText = "--c:" + col[0] + ";--cd:" + col[1];
    var s = el("span"); s.innerHTML = keyPic(a.id); k.appendChild(s);
    s.style.background = BEHIND[a.id] || SCENE[book.id];
    press(k, function () { playKey(a.id); });
    $("keys").appendChild(k);
    keys[a.id] = k;
  });

    document.body.classList.remove("shelf");
    try { localStorage.setItem("musicbook", b.id); } catch (e) {}
    layout();
    show(0, 0);
    loadMusic();
  }

  // The shelf: one big cover per book. A cover opens when a short press is let go on it.
  function shelf() {
    stop(); wanted = null;
    document.body.classList.add("shelf");
    try { localStorage.removeItem("musicbook"); } catch (e) {}
  }
  BOOKS.forEach(function (b) {
    var c = el("button", "cover " + b.sky);
    c.setAttribute("aria-label", b.title);
    c.innerHTML = '<span class="pics">' + b.cover.map(function (id) { return "<span>" + ART.pic[id] + "</span>"; }).join("") + '</span><span class="title">' + b.title + "</span>" + (b.kind ? '<span class="kind">' + b.kind + "</span>" : "");
    c.style.setProperty("--spine", b.module[0]);
    tap(c, function () { open(b); });
    $("covers").appendChild(c);
  });
  document.documentElement.style.setProperty("--books", BOOKS.length);

  // The arrows turn the page when a short press is let go on them: a hand resting on one, or a
  // finger dragged across, turns nothing. One turn at a time, so mashing can't flick through the book.
  var turnedAt = 0;
  function turn(dir) {
    var now = Date.now();
    if (now - turnedAt < 600) return;
    turnedAt = now; show(page + dir, dir);
  }
  function tap(node, fn) {
    var downAt = 0, pid = null;
    function inside(x, y) { var r = node.getBoundingClientRect(); return x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12; }
    function down(id) { downAt = Date.now(); pid = id; node.classList.add("down"); }
    function up(id, x, y) {
      if (pid !== id) return;
      pid = null; node.classList.remove("down");
      if (Date.now() - downAt < 1000 && inside(x, y)) fn();
    }
    if (window.PointerEvent) {
      node.addEventListener("pointerdown", function (e) { e.preventDefault(); down(e.pointerId); });
      window.addEventListener("pointerup", function (e) { up(e.pointerId, e.clientX, e.clientY); });
      window.addEventListener("pointercancel", function (e) { if (pid === e.pointerId) { pid = null; node.classList.remove("down"); } });
    } else {
      node.addEventListener("touchstart", function (e) { e.preventDefault(); down(e.changedTouches[0].identifier); });
      window.addEventListener("touchend", function (e) { for (var i = 0; i < e.changedTouches.length; i++) up(e.changedTouches[i].identifier, e.changedTouches[i].clientX, e.changedTouches[i].clientY); });
      window.addEventListener("touchcancel", function () { pid = null; node.classList.remove("down"); });
    }
    node.addEventListener("click", function (e) { if (e.detail === 0) fn(); });
  }
  tap($("prev"), function () { turn(-1); });
  tap($("next"), function () { turn(1); });

  // Back to the shelf takes a finger held on the books button for a second: a stray tap won't
  // close the book.
  (function () {
    var node = $("books"), timer = 0;
    function down(e) { e.preventDefault(); node.classList.add("holding"); clearTimeout(timer); timer = setTimeout(function () { node.classList.remove("holding"); shelf(); }, 1000); }
    function up() { clearTimeout(timer); node.classList.remove("holding"); }
    node.addEventListener(window.PointerEvent ? "pointerdown" : "touchstart", down);
    ["pointerup", "pointercancel", "pointerleave", "touchend", "touchcancel"].forEach(function (t) { node.addEventListener(t, up); });
    node.addEventListener("click", function (e) { if (e.detail === 0) shelf(); });
  })();

  // Swipes and drags turn nothing: only the arrows do. A touch that lands beside an animal or
  // between two buttons counts for the nearest one, and every touch leaves a ring where it landed.
  function nearest(nodes, x, y, reach) {
    var best = null, bd = reach;
    for (var i = 0; i < nodes.length; i++) {
      var r = nodes[i].getBoundingClientRect();
      var dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), d = Math.sqrt(dx * dx + dy * dy);
      if (d < bd) { bd = d; best = nodes[i]; }
    }
    return best;
  }
  function touched(target, x, y) {
    var r = el("div", "ripple"); r.style.left = x + "px"; r.style.top = y + "px";
    document.body.appendChild(r);
    setTimeout(function () { if (r.parentNode) r.parentNode.removeChild(r); }, 500);
    if (!book || document.body.classList.contains("shelf") || (target.closest && target.closest(".animal, .key, .turn, #books"))) return;
    var hit = null;
    if ($("stage").contains(target)) hit = nearest(pageEls[page].querySelectorAll(".animal, [data-far]"), x, y, $("stage").clientHeight * .14);
    else if ($("module").contains(target)) { hit = nearest($("keys").children, x, y, 60); if (hit) { playKey(hit.getAttribute("data-id")); return; } }
    if (hit) speak(hit.classList.contains("animal") ? voice(hit.getAttribute("data-id")) : hit.getAttribute("data-id") || hit.getAttribute("data-far"));
  }
  if (window.PointerEvent) document.addEventListener("pointerdown", function (e) { touched(e.target, e.clientX, e.clientY); });
  else document.addEventListener("touchstart", function (e) { for (var i = 0; i < e.changedTouches.length; i++) touched(e.target, e.changedTouches[i].clientX, e.changedTouches[i].clientY); });
  window.addEventListener("keydown", function (e) {
    if (document.body.classList.contains("shelf")) return;
    if (e.key === "ArrowRight") turn(1);
    if (e.key === "ArrowLeft") turn(-1);
  });

  // Nothing here scrolls, zooms, selects or opens a menu.
  ["gesturestart", "gesturechange", "contextmenu", "dblclick"].forEach(function (t) { document.addEventListener(t, function (e) { e.preventDefault(); }); });
  document.addEventListener("touchmove", function (e) { e.preventDefault(); }, { passive: false });
  ["pointerdown", "touchstart", "touchend"].forEach(function (t) { window.addEventListener(t, function () { initAudio(); wake(); }, true); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); });

  window.addEventListener("resize", layout);
  window.addEventListener("orientationchange", function () { setTimeout(layout, 250); });
  // Opens on the book that was open last time, or on the shelf.
  var last = null;
  try { last = localStorage.getItem("musicbook"); } catch (e) {}
  var start0 = BOOKS.filter(function (b) { return b.id === last; })[0];
  if (start0) open(start0); else { open(BOOKS[0]); shelf(); }
  initAudio();

  // The worker (sw.js) keeps a copy of the whole book on the iPad, so it opens with no internet.
  // Each time the page is opened or brought back to the front, and there is internet, it asks for a
  // newer version; when one has been fetched whole, the page reloads into it. Needs https, so a
  // plain file or http page just skips all this.
  if ("serviceWorker" in navigator && /^https:|^http:\/\/localhost/.test(location.href) && !inline) {
    var hadWorker = !!navigator.serviceWorker.controller, reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadWorker || reloading) return;                 // the very first install is not an update
      reloading = true; location.reload();
    });
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      function check() { if (reg && navigator.onLine !== false) reg.update().catch(function () {}); }
      document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
      window.addEventListener("online", check);
      check();
    }).catch(function () {});
  }
})();
