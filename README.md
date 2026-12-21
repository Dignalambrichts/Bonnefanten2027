# Bonnefanten · interactive installations, base build v0.20

Three local-first installations for the exhibition opening **11 March 2027**.
Plain HTML, CSS and JS. No framework, no build step, no CDN, no internet.

```bash
cd bonnefanten
python3 -m http.server 8080      # then open http://localhost:8080
```

Serve it over HTTP (not file://), the screens load their content from `content/*.json`.

## v0.20 · The front no longer turns over with a reversed draw (2026-12-21)

A reversed draw rotated the front artwork 180 degrees as well, so the
illustration looked upside down when the visitor tapped to see it. Sophie
already delivers a separate reversed text side, so the rotation was doing the
work twice and in the wrong place. The front now always reads upright; the
reversed state is carried by her text side (backReversed) and by the tag
("Omgekeerd" / "Reversed").

## v0.19 · Only Sophie's colours, nothing mixed (2026-12-21)

Digna's call: no derived values. So the 22% tint and the darkened label colour
are gone.

- On a draw the page takes the swatch itself, at full strength, untouched. Read
  back from a screenshot: the modal page colour equals the hex exactly
  (#f15e4b, #dabfb9, #b9b4b1 and #313f45 all check out).
- The stage grain is removed, because its 2% black dots made every swatch one
  level darker. Only the sheets keep their paper.
- Labels and tags are the card's ink (#1b1a17), not a darkened version of the
  draw colour, so no invented colour enters the screen. The colour still marks
  the panel's inner rule, the numeral box and the pressed button.
- The turn hint now sits on a white card with an ink border, because the page
  itself can be dark.
- The etched hatch of option 3 stays: it is a line texture on top of the exact
  colour, not a wash over it. It can be thinned if the field should read dead
  clean.

## v0.18 · A colour per draw, from the museum's own palette (2026-12-21)

The per-draw colour had gone missing when the interface moved onto paper. It is
back, and it uses the exact swatches from Sophie's "Kleuren keuzes" PDF rather
than approximations. The PDF's swatches were read out of the file itself (the
page has 18 flat blocks); they now live in `shared/tokens.css` as `--bf-pal-*`.

Every draw takes one of the 18 and applies it three ways:
- the page itself is tinted 22% toward that colour (700 ms colour transition),
- a radial wash of the colour bleeds in behind the card at 16%,
- the labels, the numeral box, the panel's inner rule, the ornament diamond and
  the pressed button take the colour, darkened in JS until small caps clear 5:1
  on the white sheet.

Checked across all 18: label contrast 5.05 to 10.16:1, title on the tinted page
10.42:1 or better. The sheets stay white, so a tinted page never costs the
reading side any legibility.

## v0.17 · Option 3 is the default, and the corner says what it does (2026-12-20)

- The print-room background (`?bg=3`) is now the default; 1, 2, 4 and 5 stay one
  parameter away, and the preview bundle opens on 3.
- The BF mark is gone from the three installation screens. The box now IS the
  back control: a white sheet with a 3px ink border, an arrow and the word
  Terug, 223x84 stage px (109x41 mm, the touch minimum). It uses fixed colours
  because the shared topbar inherits a light ink (#f7f3ee) that disappeared on
  paper; that was the readability problem at the top left.
- The NL/EN buttons got the same treatment: solid white ground, ink border, and
  84 px height so they meet the 41 mm touch rule.
- The hub keeps the BF mark, since it has no back control.

## v0.16 · Five backgrounds to choose from (2026-12-18)

All five keep the card's drawing style and the gilt edge; they differ in mood.
Pick one with `?bg=1` to `?bg=5` on any page load, or with the numbered buttons
in the preview bundle. Default is 1, the version Digna has seen.

1. **Drawing** - the knot emblem as a watermark, three watercolour washes, pen
   hatching in two corners. The current one, kept as an option.
2. **Gallery** - the screen hangs in a heavy gilt frame (26 px band, two inner
   rings and a soft inner shadow), a vignette over the field, and the emblem
   small in the bottom right like a maker's mark.
3. **Print room** - a fine etched hatch (45 degrees, 9 px, 8.5% ink) across the
   whole field, a thin 6 px band, and the emblem large and half off the left edge.
4. **Sky** - the firmament of a classic deck: 28 gilt stars, two arcs and a
   crescent, with an 8 px band and an inner gilt rule.
5. **Certificate** - corner ornaments in all four corners, a double gilt rule at
   14 and 40 px, a 4 px band, and the emblem centred and faint.

Title contrast against its own background stays between 13.1:1 and 14.3:1 in all
five, so none of them costs legibility. Each option is one static layer, so the
cost is the same as before.

## v0.15 · The card's drawing style in the background (2026-12-18)

A neutral surface on its own was too plain, so the background now carries the
card's own drawing language instead of a colour:

- The knot emblem is lifted from Sophie's card back (crop 150,115 to 520,485 of
  `schepping-back1.png`, paper made transparent into `assets/deco/emblem.png`)
  and sits behind the title as a 900 px watermark at 7% opacity. It is her line
  work, not an imitation.
- Three watercolour washes in the card's palette (red, green, gold) bleed in from
  the corners at 5 to 17% opacity.
- Quick pen hatching sits in two corners at 12%.
- The 10 px gold band and the ink hairline at 24 px stay.

Everything is a static SVG or PNG with opacity only: no filters, no animation, so
the Tizen browser keeps up. The layer is pointer-events:none, so taps and the
language switch keep working on top of it.

## v0.14 · Neutral surface instead of cream (2026-12-18)

The cream was my invention, not the card's. Sampling the delivered art shows the
front paper at rgb(237,229,218) and the reading sides at rgb(243,243,243): the
card itself is not consistent, and the reading side is the one the visitor looks
at. So the page is now a neutral light grey (233,233,232) and the sheets are
neutral white (247,247,246), taken from the card's reading side. No warmth left
in the interface, and the sheets separate from the surface by tone, border and
shadow instead of by colour.

Labels land at 7.19:1 and body text at 16.23:1 on the sheet.

## v0.13 · Transition fixed, stand-in deck, card frame on the page (2026-12-18)

- The jump came from doing two moves on one transform: the entry (scale,
  translate) and the turn (rotateY) shared the `transform` property, so the
  delay made the card snap. They are now two elements: `.flip-inner` rises,
  `.flip-card` turns, and the turn starts 430 ms later in JS so a manual turn
  stays instant.
- Cards II to XII point at De Schepping's art in content/tarot.json, so the deck
  can be seen as a finished spread. They keep `real: false`, so the panel still
  says the text is provisional. Sophie's files replace the three paths per card.
- The page now wears the card's printed edge: a 10 px gold band, an ink hairline
  at 24 px, and a printed flourish with two curls under the title.

## v0.12 · An explicit way to turn the card (2026-12-18)

The tap-the-card-only route was too quiet; on a panel it read as "there is no
option". The reading side still lands face up, and the panel now carries a
second button next to "Trek opnieuw": "Bekijk de voorkant", which becomes
"Bekijk de tekstkant" once the front is showing. Tapping the card itself still
turns it too, and the hint under the card stays as a teaching cue.

## v0.11 · Both sides of the card (2026-12-18)

The drawn card now shows its reading side, the way Sophie delivered it: the text
is on the back, upright or upside down. The front design is one tap away, with a
hint under the card ("Tik om de kaart te draaien"), so the visitor can turn the
card over like a real one. The panel on the right still carries the same reading
as real text at 12.7 mm, because the text printed into the card back is about
7 mm at this size and cannot be read from three metres.

## v0.10 · The cards are the designs (2026-12-18)

No invented card back. The fan shows Sophie's artwork on every card, so the
visitor picks the design that catches the eye; the numeral sits in the art
itself. Placeholder cards stay honest: dashed circle, question mark, the word
PLACEHOLDER. Picking a card now lifts it into place (transform and opacity only)
instead of a 3D flip, because there is no back to turn over.

Everything else stays: paper, printed frame, numeral box, ornament, one accent
pair per draw, reading text as real text at 12.7 mm.

## v0.9 · The deck has its own colour (2026-12-18)

Paper background plus paper cards made the fan disappear. The backs are now ink
dark with the card's gold frame inside and a 4 px paper gap between them, so the
deck reads as separate objects on the surface. The card and the reading sheet
both carry a soft shadow, so they sit on the paper instead of being printed on it.

## v0.8 · Tarot built on the card's own language (2026-12-18)

The screen now takes its visual language from Sophie's card rather than from the
brand alone: warm paper with a faint print grain, a black frame with a thin
accent rule inside it, the numeral in a printed box, a small ornament and
letterspaced small caps for the labels. Bonnefanten contributes the type and one
accent colour per draw, used only on the frame, the labels and the ornament.

Legibility was the real problem. The reading is baked into the card art at
670x1024, which on the panel works out to about 5 mm of text, unreadable at
three metres. So the card now shows the illustration and the text is set as real
text in the panel: 26 px on the 1920 stage, which is 12.7 mm on the QM43B-T,
with a 15:1 contrast against the paper.

Accents come as pairs [frame, label]. Every pair clears 4.5:1 on the paper
(worst case 5.29:1), because the frame may be any brand colour but a small caps
label may not.

Reversed draws rotate the illustration 180 degrees, the way a printed card is
laid down.

## v0.7 · Het Gerucht stopped moving on its own (2026-12-11)

Digna saw a story appear and vanish without touching anything, plus boxes around
a headline. Both came from the idle walk: 45 s without touch started a loop that
outlined a story and opened it, then closed it again. Removed.

- No automatic opening or closing on Het Gerucht.
- No outline box around headlines. A focus ring is now keyboard-only
  (`:focus-visible`), never drawn after a tap.
- The attract is the single 8 s pulse on the lead, which stops at the first touch.
- Tarot and photobooth still reset after 45 s, on purpose: that clears the screen
  for the next visitor instead of leaving a stranger's card or photo up.

To bring the walk back, uncomment the two `bf:idle` lines in bentogrid/index.html.

## v0.6 · Copy fix and a real call to action (2026-12-11)

Two fixes after review:

- No HTML in translation strings. `content/ui.json` values are inserted as plain
  text, so a `<br>` showed up literally in the masthead. The creed is now two
  elements with two keys (bento.creed2 / bento.creed3). Rule: strings stay plain
  text, markup lives in the HTML.
- The thin arrow was too quiet to read as "this opens". Each story now carries a
  filled tab in its folio line: "Lees p. 2 ->" in ink on paper, with the page
  number inside it. It turns red and the arrow slides while pressed. The bottom
  rail gets a smaller version of the same tab.

## v0.5 · Tap affordance on Het Gerucht (2026-12-11)

A front page looks like print, so nothing on it reads as tappable. Four cues now
say otherwise, all in the newspaper's own language:

- a small arrow at the end of every story's folio line, which slides 4 px on press
- a touch-ripple glyph in the footer next to "Tik op een bericht voor het hele verhaal"
- press feedback: the block scales to .988 while held, and the cursor is a pointer
- after 8 quiet seconds the lead story pulses three times (transform only), and
  the first touch cancels it for good, so it teaches once and then stays still

`aria-haspopup="dialog"` is on every story for screen readers.

## v0.4 · Het Gerucht as a front page (2026-12-11)

The bento no longer scrolls sideways. All 13 stories sit on one 1920x1080
tabloid front page, in the structure of a real newspaper: date strip, masthead,
lead story with body copy and a starburst sticker, two columns of secondary
stories with teaser text, a bottom rail of seven teasers, and a dark footer bar
with a barcode. Tapping any block opens the full story.

Why: on the panel, horizontal drag was unreliable and Digna asked for
everything visible at once. Nothing on this screen scrolls now.

Editorial notes:
- English fields in content/bento.json still hold "(translation to come)".
  The page treats those as untranslated and shows the Dutch headline plus a
  note, so no filler text ever reaches a visitor.
- Commenters without a username still read "anoniem" rather than invented names.
- Headlines are sized so every one fits whole; teaser copy ends with an ellipsis,
  the way a front page does.

## The screens it is built for (measured, not guessed)

| | QM43B-T (touch) | QM43C (no touch) |
| --- | --- | --- |
| Native resolution | 3840 x 2160, 16:9 landscape | 3840 x 2160, 16:9 landscape |
| Pixel pitch | 0.245 mm | 0.245 mm |
| Active picture area | about 940.8 x 529.2 mm (derived) | same panel size |
| Outer size (W x H x D) | 986.2 x 584.4 x 56.7 mm | 969.5 x 557.8 x 28.5 mm |
| Touch | 10-point capacitive | **none** |
| OS | Tizen 6.5, 16 GB | Tizen |

Source: Samsung spec pages for both models, checked 8 Dec 2026. Full numbers in `shared/screens.json`.

**How the code uses this.** Every screen is drawn on a fixed 1920 x 1080 stage that is scaled as
one piece to the window (`shared/stage.js`). On the 3840 x 2160 panel that is exactly x2.
So 1 mm on the QM43B-T is 2.04 canvas px. Measured on the real-size render:

- back button 60 x 41 mm, language buttons 53 x 31 mm, tarot cards 147 x 197 mm
- nothing a visitor must touch is smaller than 20 mm (`--bf-touch` = 84 px, about 41 mm)

Add `?grid` to any URL for a ruler overlay (each square = 10 mm on the real panel) and
`?debug` for a scale readout. The photobooth's own screen is not specified yet, it follows the same 16:9 stage.

**Consequence to flag to the museum:** the QM43C has no touch, so it cannot run the tarot or the
bentogrid as ordered. It needs a touch overlay or a second QM43B-T.

## Branding

Taken from two sources, both in `shared/tokens.css`:

1. **Sophie's "Kleuren keuzes" PDF**: the 18 exhibition colours (hex sampled from the swatches, NCS and RAL codes kept in comments).
2. **bonnefanten.nl** (identity by Barnbrook, 2020): each page is one saturated colour on a pastel field
   (`#ffd100` yellow, `#f9423a` red, `#216d6a` teal, `#7841b3` purple), and shapes have 45-degree cut corners instead of rounded ones.
   The cut corners are used on every button and tile.

**Fonts are not the museum's yet.** The museum uses three custom typefaces (Bonnefanten Block, Gothic, Slab by
Barnbrook) plus Styrene and Univers Condensed. Those are licensed, so they are NOT copied. Libre Franklin
(free, and already the fallback in the museum's own CSS) is bundled locally as a stand-in. When the files
arrive: drop them in `assets/fonts/`, uncomment the lines in `shared/fonts.css`. Nothing else changes.
The logo (the Bonnefanten wordmark) is also still to come as a file.

## What is real and what is placeholder

| Piece | State |
| --- | --- |
| Tarot card I "De Schepping" | **Real**: front, text-back upright, text-back reversed (from Sophie) |
| Tarot cards II to XII, all 24 meanings | Placeholder. The cards already carry their texts in the art, so this is 11 more cards x (front, back, reversed back) |
| Bento text | **Real**: 13 gossip stories with 32 reader comments (Sophie's docx), Dutch only |
| Bento paintings | Placeholder images, to come |
| Bento English | To come. The screen falls back to Dutch and says so |
| Bento commenter usernames | 21 of 32 comments have none yet (Sophie said so). Shown as "anoniem", not invented |
| Photobooth costumes + cost texts | Placeholder |
| Colours | **Real** |
| Fonts, logo | Stand-in, see above |

## Where each delivery goes

| Arrives | Goes in |
| --- | --- |
| Tarot cards | `content/tarot.json` + `assets/cards/`. Keep ids, 3 images per card |
| Bento painting images | `assets/bento/item-NN.svg` (any png/jpg, update `image` in `content/bento.json`) |
| English bento text | the `en` block of each item in `content/bento.json` |
| Costumes + cost texts | `content/costumes.json` + `assets/costumes/` (transparent PNG, 16:9) |
| Fonts, logo | `assets/fonts/` + `shared/fonts.css` |

## Behaviour already built

- **Tarot** ("kaart van de dag", Sophie's concept): pick a face-down card, it flips, drawn upright or reversed at random
  (12 x 2 = 24 readings). The card shows the illustration; the reading sits beside it as real text.
- **Bentogrid** ("Het Gerucht"): one tabloid front page, all 13 stories visible, tap a story for the full text
  and reader comments. Nothing opens by itself; the only sign of life is a single pulse on the lead after
  8 quiet seconds, which the first touch cancels. Every headline fits whole, checked by measurement.
- **Photobooth**: camera, costume overlay, 3-2-1 capture, cost reveal. The photo lives in memory only, never uploaded or saved.
- **Language**: NL/EN switch, or `?lang=nl` / `?lang=en` to lock a kiosk.
- **Idle**: 45 s (`--bf-idle-ms`). Tarot and photobooth reset to their start screen so the next visitor
  begins clean; Het Gerucht stays exactly as it is.

## Still open

1. Tarot cards II to XII, English, bento paintings and English, costumes, fonts, logo.
2. Update route: local-first means no remote fixes. USB or a museum staff member with access, to be agreed.
3. GDPR for the photobooth: nothing is stored in this build. Confirm that is what the museum wants.
4. Hardware: QM43C has no touch. Photobooth needs its own screen, camera and mini-PC.
5. Installation date, who is on site, who tests on the panels, travel (not in the quote).
6. Sophie noted the bento text still needs an editorial round.
