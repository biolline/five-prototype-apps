# Five Prototype Apps

A deployable static web monorepo containing five usable app prototypes chosen from the recommended shortlist.

## Apps

1. **AI Prompt Library** — save, tag, search, copy, and delete prompts.
2. **Habit Streak Tracker** — create habits, mark today done, and track streaks.
3. **Flashcard Study App** — create decks/cards, flip cards, and track known/missed answers.
4. **QR Code Generator** — generate QR codes for text/URLs, Wi-Fi, email, and phone.
5. **Personal Expense Tracker** — log income/expenses, filter by category, and monitor budget use.

## Run locally

```bash
python3 -m http.server 5173
```

Open <http://localhost:5173>.

## Deploy immediately

This repo has no build step and no package install. Deploy the repository root to:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Any static web host

## Notes

- Data persists in browser `localStorage`.
- All apps are plain HTML/CSS/JavaScript.
- QR generation uses the public `api.qrserver.com` image endpoint, so QR preview/download requires internet access.
