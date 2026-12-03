# All handstands

A calm catalog of handstand positions. Every row comes from `data/handstand-variations.csv`. Names stay as written in that file.

English and Russian. The header switch is labeled **English** and **Русский**. It translates the interface and the controlled labels (Type, Sub-type, Difficulty, From, and their values).

**Sign in** starts a demo session in this browser. There is no account and no password. **Sign out** returns to the short catalog. Favorites and notes stay on this device and come back the next time you sign in.

Signed-out cards and pages show the name, the group tags, and the difficulty. Video, location, date, favorites, and notes stay on the signed-in position page.

## Run

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually http://127.0.0.1:5173.

Cloudflare builds this repo with `npx wrangler deploy`. That command runs the Vite build, then publishes `dist` as the site. Client-side routes such as `/p/regular-handstand` fall back to the app.
