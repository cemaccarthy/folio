# Folio v1.5.1

## What's new in 1.5.1
- The presenter notes view has a Back button. On iPad it opens over the slideshow.

## What's new in 1.5
- More transitions, entrance and emphasis animations.
- 144 more font names, a picker with previews, and any Google Font by name.
- A separate Icons button and 500 more icons (Phosphor Icons, MIT).
- Only text being edited can be selected.
- Faster thumbnails and safer saving on iPad.

A slideshow console for the browser — one self-contained `index.html`, no build step, no module loading. Hosted free on GitHub Pages and installed on an iPad home screen. Works with mouse, keyboard, touch and Apple Pencil, and even opened directly from `file://`.

## What's new in 1.4
- 246 shapes, and an Icons tab with 306 searchable, colourable icons.
- Alignment markers, and X/Y coordinates while dragging.
- `G` toggles the grid, `Shift+G` the slide grid, `N` speaker notes.
- Light themes listed first; black app icon.

## What's new in 1.3
- **More fonts**, grouped in the slide font pickers as Serif, Sans-serif and Monospace.
- **Many more shapes**, including block arrows and flowchart shapes, with a **No fill** option.
- **Line spacing and stroke width** work like font size: type a value, use − / +, or drag.
- **Position lines.** Dotted horizontal and vertical lines show an object's centre while you drag it.
- **Deck folders**, plus a new deck icon.
- **iPad screen fit** adjusted for the home-screen app.

## What's new in 1.2
- **Exact fit on iPad Air M1 11-inch** (1180×820 landscape, 820×1180 portrait). The app tracks the visual viewport (including the on-screen keyboard), refits the canvas on resize/orientation via ResizeObserver, respects safe areas, and starts with the sidebar closed below 1280px so the canvas gets the full width. No page scroll, no letterboxing.
- **Empty-repository fix.** Linking a brand-new empty repository no longer reports “Repository changed elsewhere.” Folio now initializes a truly empty repo through the Contents API (one `folio-init.json` commit on the default branch), creates your chosen branch if needed, and if the branch head moves mid-sync it silently retries once with the fresh head — the conflict dialog only appears for a genuine concurrent push.
- **Style memory.** The font and text colour you last set on a slide — and any slide background override — carry over to the next slide you add in that deck. Changing the deck master clears the corresponding memory.
- **Recently used fonts.** Slide font pickers (per-object and master) show your last 4 fonts at the top in order, repeated from the full list; the console typeface picker gets a “Recently used” section too.
- **Font size your way.** Type an exact size, step by one with − / +, or drag the slider — all synced live (text 6–400px, tables 6–120px).

## Host it
1. Push these files with `index.html` at the repository root.
2. Settings → Pages → deploy from the `main` branch.
3. Open `https://<user>.github.io/<repo>/` in Safari on iPad → Share → **Add to Home Screen**.

The new service worker (`folio-v1.5.1`) purges older caches on the next visit. If an old install is stuck, delete the home-screen icon and re-add it.

## First run
Folio opens immediately with two seeded decks (a Brahms late-chamber-music deck and a Quick start). Everything autosaves to IndexedDB on the device. GitHub sync is optional and lives in **Settings → GitHub** — the app is never blocked by it.

## GitHub sync (optional)
- Create a **private** repository for your decks (e.g. `my-decks`), separate from the public app repository. Empty is fine.
- Create a **fine-grained token** limited to that one repository with **Contents: Read and write** and an expiry date.
- Paste it in Settings → GitHub. Data lives at `decks/<deck-id>/deck.json`, `decks/<deck-id>/media/`, `settings.json`.
- Saves batch into one Git Data API commit after a pause; a moved head is retried once before any conflict prompt; offline edits queue.
- The key is kept in memory by default ("Remember on this device" is opt-in — project sites under one `username.github.io` share storage). It is sent only to `api.github.com`, never written to the repo, deck files, exports, URLs or logs. Disconnect clears it; revoke it on GitHub any time.
- Download `.folio.json` decks and full backups from the sidebar footer — browser storage can be cleared.

## Features
Slides (add/duplicate/delete/hide/reorder/sections/sorter/layouts/master), text with fonts/lists/links/highlight, photos with crop, 246 shapes, 306 colourable icons, tables, charts, video/audio, freehand drawing, group/lock/layer/align/distribute, snapping + smart guides + grid + rulers, find & replace, undo/redo, 44 console themes, 43 console typefaces + 162 slide fonts, fade/push/wipe transitions, entrance/emphasis builds, full-screen presenting with laser/pen/black/jump/timer, a synced presenter window (BroadcastChannel) with notes and next slide, PDF/PNG/PPTX export (PPTX embeds each slide as a 2× image), offline support, interface sounds with a master mute.

## Keys
⌘K search · ⌘E edit⇄present · ⌘S save · ⌘⇧P export · ⌘⇧F focus · ⌘Z/⌘⇧Z undo/redo · ⌘D duplicate · ⌘C/X/V · ⌘A select all · ⌘G group · ⌘B/I/U format · [ ] layer · arrows nudge (⇧ ×10) · in Present: → ← space, B blank, L laser, P pen, E erase, G jump, T timer, Esc exit.

PPTX import is intentionally out of scope for v1.x. Accounts, real-time collaboration and sharing permissions need a server and are not part of a static Pages app.