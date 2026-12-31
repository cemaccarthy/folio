# Folio v1.0

A slideshow console for the browser — one self-contained `index.html`, no build step, no module loading. Hosted free on GitHub Pages and installed on an iPad home screen. Works with mouse, keyboard, touch and Apple Pencil, and even opened directly from `file://`.

## Host it
1. Push these files with `index.html` at the repository root.
2. Settings → Pages → deploy from the `main` branch.
3. Open `https://<user>.github.io/<repo>/` in Safari on iPad → Share → **Add to Home Screen**.

If a previous version is stuck on "Loading folio…", the new service worker (`folio-v2`) replaces the old cache on the next visit. If it persists, delete the home-screen icon and re-add it, or clear the site's data in Safari settings.

## First run
Folio opens immediately with two seeded decks (a Brahms late-chamber-music deck and a Quick start). Everything autosaves to IndexedDB on the device. GitHub sync is optional and lives in **Settings → GitHub** — the app is never blocked by it.

## GitHub sync (optional)
- Create a **private** repository for your decks (e.g. `my-decks`), separate from the public app repository.
- Create a **fine-grained token** limited to that one repository with **Contents: Read and write** and an expiry date.
- Paste it in Settings → GitHub. Data lives at `decks/<deck-id>/deck.json`, `decks/<deck-id>/media/`, `settings.json`.
- Saves batch into one Git Data API commit after a pause; SHA conflicts prompt before overwriting; offline edits queue.
- The key is kept in memory by default ("Remember on this device" is opt-in — project sites under one `username.github.io` share storage). It is sent only to `api.github.com`, never written to the repo, deck files, exports, URLs or logs. Disconnect clears it; revoke it on GitHub any time.
- Download `.folio.json` decks and full backups from the sidebar footer — browser storage can be cleared.

## Features
Slides (add/duplicate/delete/hide/reorder/sections/sorter/layouts/master), text with fonts/lists/links/highlight, photos with crop, 25 shapes, tables, charts, video/audio, freehand drawing, group/lock/layer/align/distribute, snapping + smart guides + grid + rulers, find & replace, undo/redo, 44 console themes, 32 console typefaces + 46 slide fonts, fade/push/wipe transitions, entrance/emphasis builds, full-screen presenting with laser/pen/black/jump/timer, a synced presenter window (BroadcastChannel) with notes and next slide, PDF/PNG/PPTX export (PPTX embeds each slide as a 2× image), offline support, interface sounds with a master mute.

## Keys
⌘K search · ⌘E edit⇄present · ⌘S save · ⌘⇧P export · ⌘⇧F focus · ⌘Z/⌘⇧Z undo/redo · ⌘D duplicate · ⌘C/X/V · ⌘A select all · ⌘G group · ⌘B/I/U format · [ ] layer · arrows nudge (⇧ ×10) · in Present: → ← space, B blank, L laser, P pen, E erase, G jump, T timer, Esc exit.

PPTX import is intentionally out of scope for v1.0. Accounts, real-time collaboration and sharing permissions need a server and are not part of a static Pages app.