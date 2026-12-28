# Surprise Her

A cozy, scrapbook-style interactive surprise website built with vanilla HTML, CSS, JavaScript, Lucide icons, and `ntfy.sh` notifications.

## Features
- **Special Delivery Intro**: Custom scrapbook envelope with stickers and washi tape.
- **Randomized Multi-Page Journey**: Every visit unlocks a fresh 3-part interactive bundle (one page at a time, with Back/Next gating) plus a **Send a Little Note** page at the end.
- **Interactive Pages**:
  - Virtual Hugs with pulsing animation & 22 random illustrated Flower Bouquets
  - Jar of Cute Reminders (non-repeating notes)
  - Long-Distance Date Vouchers (flip-open cards)
  - Mood Check-In
  - Pop the Cute Bubbles
  - Mystery Gift Box & Spin the Date Wheel
  - Playful Question
- **Downloadable PNG Keepsakes**: Save bouquet cards, Love Jar notes, and unwrapped gifts as PNGs.
- **Live Phone Alerts**: Sends hug counts, bouquet counts, unlocked rewards, and notes via `/api/notify` (`server.py` locally or `api/notify.js` on Vercel).

## Customize
Edit `config.js` to change nicknames, Love Jar notes, or vouchers.

## Run Locally
```bash
python server.py
```
Then open `http://localhost:8095`.

## Deploy
Import this repository on Vercel. `api/notify.js` will automatically handle `/api/notify` alerts.

## License
MIT License. See [LICENSE](LICENSE).
