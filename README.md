# Music sound book

A web app for the iPad that works like a musical board book: the page on one side, a grid of
music buttons on the other. Each page meets an instrument, drawn as a character with a face. Pressing
its button, or the instrument itself, plays a short piece of famous music while the instrument plays
along, the page sways to the beat and notes float up. Made for 2 and 3 year olds, read aloud by a
grown-up. A sister app of the animal sound book, built on the same engine.

Five books:

| Book | Pages |
|---|---|
| Meet the Instruments | Piano, Violin, Cello, Flute, Trumpet, Harp, Drum, then the whole orchestra |
| Beethoven | Symphony No. 5, Minuet in G, Moonlight Sonata, Egmont, Symphony No. 3 (Scherzo and Finale) |
| Mozart | Figaro, Sonata in C, Flute Concerto No. 2, Symphony No. 40, A Little Night Music, a goodnight string quartet |
| The Four Seasons (Vivaldi) | Spring, Summer, a summer storm, Autumn, Winter, by the fire |
| Great Music | The Nutcracker (March, Sugar Plum Fairy on the celesta, Russian Dance, Reed Flutes, Waltz of the Flowers on the harp), Dvořák's New World Symphony (the finale's big tune, and the Largo's English horn), and Chopin (Heroic Polonaise, Raindrop Prelude, Nocturne) |

Each page's words name the instrument and the piece; a small picture in the sentence shows which
button to press, and that button pulses. When it has been played, stars fly up and the next-page
arrow pulses. Every button still works at any time. A button for a piece on another page turns to that page and plays it.

## Try it on this machine

```sh
python3 -m http.server 8123    # http://localhost:8123
```

## Put it on the iPad

GitHub Pages serves the `gh-pages` branch, and `.github/workflows/pages.yml` keeps that branch equal
to `main`, so a push to `main` is all it takes. The address is
`https://jklewa.github.io/music-sound-book/`, open to anyone who has it. Open it in Safari on the
iPad, then Share → Add to Home Screen.

A web page cannot stop the iPad's own gestures (swipe up to go home, the dock, Control Center).
For toddlers, lock the iPad to the book with **Guided Access**: Settings → Accessibility → Guided
Access, turn it on and set a passcode; open the book and triple-click the top (or Home) button.
Triple-click again to leave.

## Made for 2 and 3 year olds

- Music starts the moment a finger lands, however long or sloppy the press.
- A touch that lands beside an instrument, or between two buttons, counts for the nearest one.
- Mashing: pressing the piece that is already playing lets it carry on; another piece can only cut
  in after half a second, and fades the first one out rather than chopping it.
- Swipes and drags do nothing. Pages turn only with the arrows in the top corners, and only when a
  short press is let go on one. Turning the page stops the music.
- Nothing scrolls, zooms, selects text or opens a menu.

## Change the book

The pictures are drawn in `art.js`. Each instrument is a small skeleton of joints with a face: while
its music plays, its mouth opens with the loudness of the recording, it bounces, and its playing part
moves (the bow saws, the sticks and mallets beat, the trumpet's bell swells, the harp's strings
shimmer, the piano's lid lifts). `PLAYS` in `art.js` says which instrument each piece shows.

`book.js` starts with the data: `ALL` (every piece: name, what the bubble says, button colour), one
list of pages per book (the words with a `[cue]`, the scenery, where each instrument stands; `pic`
draws a different instrument playing the same piece, for a band), and `BOOKS` (title, cover, its
buttons, and `icons` when a button should show something other than the instrument). A new piece
needs an entry in `ALL`, a picture in `PLAYS`, its id in a book's `keys`, `sounds/<id>.mp3` and its
name in the list in `sw.js`.

Only the open book's music is loaded and decoded; the others are let go, to spare an old iPad's
memory. Every push to `main` is published as a new version, and an iPad that holds a copy fetches
it the next time the book is opened with internet, then reloads into it. With no internet it keeps
using the copy it has.

## The music

Every clip is a real performance: about 20 seconds cut from a recording, left exactly as recorded
(only made mono). The app levels each one (`g` in `ALL`) and fades it in and out as it plays.

| Clip | Piece | Performers | Source | Licence |
|---|---|---|---|---|
| waltz | Chopin, Waltz Op. 64 No. 1 ("Minute Waltz") | Musopen | Internet Archive, musopen-chopin | Public domain (CC0) |
| spring, summer, storm, autumn, winter, fireside | Vivaldi, The Four Seasons (Spring I, Summer I and III, Autumn I, Winter I and II) | John Harrison, violin, with the Wichita State University Chamber Players | Free Music Archive | CC BY-SA 3.0 |
| celloprelude | Bach, Cello Suite No. 3, BWV 1009, Prelude | Colin Carr, cello (Isabella Stewart Gardner Museum) | Free Music Archive | CC BY-NC-ND 3.0 US |
| morning | Grieg, Peer Gynt: Morning Mood | Musopen | Internet Archive, MusopenCollectionAsFlac | Public domain |
| festival | Rimsky-Korsakov, Russian Easter Festival Overture (the brass fanfare) | Musopen | Internet Archive, MusopenCollectionAsFlac | Public domain |
| harp | Bach, Italian Concerto, BWV 971, Andante | Catrin Finch, harp (Isabella Stewart Gardner Museum) | Free Music Archive | CC BY-NC-ND 3.0 |
| mountainking | Grieg, Peer Gynt: In the Hall of the Mountain King | Musopen | Internet Archive, MusopenCollectionAsFlac | Public domain |
| italian | Mendelssohn, Symphony No. 4 "Italian", first movement | Musopen | Internet Archive, MusopenCollectionAsFlac | Public domain |
| fifth | Beethoven, Symphony No. 5, first movement | Musopen | Internet Archive, SymphonyNo.5 | Public domain |
| menuetto | Beethoven, Sonata No. 20, Op. 49 No. 2, Tempo di menuetto | Daniel Veesey, piano | Internet Archive | Public domain |
| moonlight | Beethoven, Moonlight Sonata, third movement | Paul Pitman, piano (Musopen) | Internet Archive | Public domain |
| egmont | Beethoven, Egmont Overture (the brass passage about a minute in) | Musopen | Internet Archive, MusopenCollectionAsFlac | Public domain |
| eroica3, eroica | Beethoven, Symphony No. 3 "Eroica", Scherzo and the end of the Finale | Musopen | Internet Archive, MusopenCollectionAsFlac | Public domain |
| figaro | Mozart, The Marriage of Figaro, overture | Musopen | Internet Archive, MusopenCollectionAsFlac | Public domain |
| sonata | Mozart, Sonata in C, K. 545, first movement | Musopen | Internet Archive | Public domain |
| fluteconcerto | Mozart, Flute Concerto No. 2, K. 314, first movement (the flute's first solo) | Gardner Chamber Orchestra (Isabella Stewart Gardner Museum) | Free Music Archive | CC BY-NC-ND 3.0 |
| symphony40 | Mozart, Symphony No. 40, first movement | Musopen | Internet Archive, MusopenCollectionAsFlac | Public domain |
| nachtmusik | Mozart, Eine kleine Nachtmusik, first movement | Advent Chamber Orchestra | Free Music Archive | CC BY-SA 3.0 |
| goodnight | Mozart, String Quartet No. 19 in C, K. 465, Andante cantabile | Musopen | Internet Archive, MusopenCollectionAsFlac | Public domain |

| ncmarch, sugarplum, trepak, reedflutes, flowers | Tchaikovsky, The Nutcracker Suite: March, Dance of the Sugar Plum Fairy, Trepak, Dance of the Reed Flutes, Waltz of the Flowers | DuPage Symphony Orchestra, live at Wentz Concert Hall, 12 December 2010 | Internet Archive, dso20101212 | CC BY-NC-ND 3.0 US |
| newworld, largo | Dvořák, Symphony No. 9 "From the New World": Finale, and the Largo from the English horn's entry | DuPage Symphony Orchestra, live at Wentz Concert Hall, 12 February 2012 | Internet Archive, dso20120212 | CC BY-SA 3.0 US |
| polonaise, raindrop, nocturne | Chopin, Polonaise Op. 53 "Heroic", Prelude Op. 28 No. 15 "Raindrop", Nocturne Op. 9 No. 2 | Musopen | Internet Archive, musopen-chopin | Public domain (CC0) |
The CC BY-NC-ND recordings (cello, harp, flute and the Nutcracker) may be shared only unchanged, credited, and not for money:
this app is free and keeps them as unaltered excerpts. The CC BY-SA ones are shared under the same
licence. If you share the app, keep this section with it.
