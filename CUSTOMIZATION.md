# Customization Guide (no coding skills needed) ♡

Open files in any text editor (Notepad, TextEdit in plain-text mode, VS Code). After saving, refresh the page (**Ctrl/Cmd + Shift + R**).
**Golden rules:** keep the quotation marks `"..."` and the commas at the ends of lines. Write `{name}` anywhere and it becomes her name automatically. Use `\n` for a new line inside a quoted text.

## 1. Name · birthday · signature
`js/config.js` → `recipient: { name: "Rukaoey" }`, `birthday`, `signature`.

## 2. The PIN
`password.value` is currently **`"1412"`** (her birthday, DDMM). Any digits work (`"1412"`, `"14/12"`, `"14122000"`) — symbols are ignored. With a 4-digit PIN the lock opens by itself after the 4th digit (`autoSubmit: false` to turn this off). Also edit `hint` and `alsoAccept` (extra accepted answers) if you like.

## 3. Photos (JPG, JPEG, PNG, WebP)
1. Copy pictures into `assets/images/memories/` (about 1000 px wide, under 500 KB each is perfect).
2. In `memories.photos` add/edit lines:
```js
{ src: "assets/images/memories/beach.jpg", caption: "วันที่ไปทะเล 🌊", date: "12 ก.ค. 2024", pos: "50% 20%" },
```
`pos` is optional: it chooses which part stays visible when the photo is cropped (`"50% 20%"` keeps faces near the top). Photos are never stretched. Delete a line to remove a photo. Photos also feed the Polaroid stack, memory board, swipe view and Photo Booth automatically.

## 4. Captions · notes · timeline
Edit `caption` / `date` on each photo. Tiny handwritten notes between photos: `memories.wallNotes`. Timeline: `memories.timeline` (`{ date: "...", text: "..." }`, add as many as you like).
Choose which gallery views to offer: `memories.modes: ["wall","stack","board","swipe"]` (delete names to hide a view).

## 5. Birthday scene
`birth` section: title, message, `banner` (letters on the flags), `candles` (1–7), `wishes` (random on "Make a Wish").

## 6. Open-When letters (add more!)
`openWhen.letters` — each envelope gets its own design automatically:
```js
{ icon: "🌧️", label: "Open when it's raining", text: "ข้อความของเธอ...\nบรรทัดใหม่" },
```

## 7. Love reasons · draggable notes · memory jar · universe
- `reasons.list` — one quoted sentence per flip card (cards are created automatically).
- `notes.list` — small draggable notes. Desktop: drag with the mouse. Phone/tablet: tap a note to read it, tap the board to move it, or press **Shuffle**.
- `jar.notes` — the folded notes that float out of the Memory Jar.
- `universe.stars` — each star = `{ title, text }` (up to 12).

## 8. Photo Booth
`booth.collections`: `frame` is `"strip"`, `"grid"` or `"polaroid"`; `shots` are photo numbers from `memories.photos` (1 = first photo) or file paths.

## 9. Gift · scratch card · bucket list · letter · finale
`gift`, `scratch.secret`, `bucket.items`, `letter.text` (typing speed: `typingSpeed`; tap the paper to skip typing), `finale`.

## 10. Music
Put MP3 files in `assets/music/`.
- One song: set `music.src`, `title`, `artist`.
- Several songs: fill `music.playlist: [{ src:"assets/music/a.mp3", title:"…", artist:"…" }, …]` — previous/next buttons appear automatically.
- `volume` (0–1) sets the starting volume. `startAfterUnlock: false` means she must press ▶ herself.

## 11. Turn features on/off · reorder pages
`features: { universe: false, ... }` hides a page or effect (`floatingHearts`, `petals`, `butterflies`, `confetti`, `sfx`, `progressBar`, `music` …).
`flow: [...]` is the page order — reorder or delete names.

## 12. Animation intensity
`animation: { intensity: "auto" }` — choose `"high"`, `"normal"`, `"low"` or `"off"`. `"auto"` lowers particles on weak phones. `parallax: false` removes the gentle background drift on scroll. Speeds live at the top of `css/animations.css` (`--float-speed`, `--flip-speed`, `--reveal`).

## 13. Colors and fonts — one place
`css/theme.css` → the first block (`--pink … --text`, `--font-body`, `--font-hand`, `--font-script`).
Lavender example: `--pink:#D1C4E9; --soft:#EDE7F6; --rose:#9575CD; --deep:#673AB7;`

## Files to replace with your own
- `assets/images/memories/photo1.svg … photo6.svg` (pink sample placeholders) and `gift.svg`
- `assets/music/our-song.mp3` (a soft sample lullaby)

## Troubleshooting
- **Blank page / nothing opens:** a quote or comma in `config.js` is broken. Press F12 → Console shows the line. Undo your last edit.
- **Photo shows an emoji box:** wrong file name/path or extension (`.JPG` ≠ `.jpg` on some servers).
- **No sound:** check the MP3 name matches `music.src`; press ▶ once.
- **Nothing changed:** hard-refresh (Ctrl/Cmd + Shift + R).
