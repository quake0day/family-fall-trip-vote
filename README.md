# Family Fall Trip Vote

A bilingual (EN / 中文) Cloudflare Pages app for letting a small group of
families vote on a fall-break destination — **Fri Oct 9 → Mon Oct 12, 2026**
(West Chester, PA origin).

Stack: **Cloudflare Pages + Pages Functions + D1 (SQLite)**.
Frontend: vanilla JS + **Leaflet** (mini maps) + **Chart.js** (climate). No
build step, no npm runtime.

> **Live demo**: https://family-fall-trip-vote.pages.dev/

---

## Features

- **6 destinations**, each with a bilingual write-up:
  Las Vegas + Grand Canyon · Arizona (Scottsdale + Saguaro) · Shenandoah NP ·
  Washington DC · Cruise (Cape Liberty → Bahamas) · Clearwater FL.
- **Per destination**:
  - mini map (origin = West Chester PA → destination, dashed for fly / solid for drive)
  - travel time + flight RT cost / hotel-per-night range / family-of-4 budget
  - 31-day climate line chart (NOAA Oct normals) with the trip dates highlighted
  - activities split for **Adults / 8-year-old / 3 + 4½-year-olds**
- **Trip overview map** + comparison table.
- **Voting flow**: each voter has a personal URL `https://site/?u=CODE` plus a
  password sent privately. Auth = code + password. Bearer token = `code:password`,
  validated server-side on every request. **3 families × 2 voters = 6 picks**.
- **Dodging vote button** 😈 — anyone who hasn't authenticated can see the vote
  buttons but cannot click them. As the cursor approaches, the button slides
  away comically (chase animation); on click/tap it leaps to a random spot and
  shows a taunting toast (4-phrase rotation, EN / 中文).
- **Admin dashboard** — bar-chart tally, per-vote table, voter management
  (add / delete / one-click "copy link" with code + password), CSV export,
  toggle voting open/closed, toggle public results page.
- **Public results page** — locked until admin unlocks. Bar chart + voter list
  with optional comments.

## Auth model

```
voters (PK code) ── 1:1 ── votes (PK voter_code)
```

- Each voter has `(code, family_label, voter_label, password)`.
- **One vote per voter** (DB primary key); a re-submit upserts.
- **Two votes per family** because each family has two voters with two codes.
- Admin uses a separate password (HMAC-signed JWT-ish token, 24h TTL).

## Project layout

```
family-fall-trip-vote/
├─ public/                      # Static assets served by Pages
│  ├─ index.html                # Voting page (page is fully visible to all;
│  │                            #  vote buttons dodge until you authenticate)
│  ├─ admin.html                # Admin dashboard
│  ├─ results.html              # Public results (post-unlock)
│  ├─ css/style.css
│  └─ js/
│     ├─ destinations.js        # 6 destinations, all bilingual data
│     ├─ climate.js             # Daily Oct climate normals
│     ├─ i18n.js                # UI translation table + helper
│     ├─ app.js                 # Voting frontend + Leaflet + Chart.js + dodge
│     ├─ admin.js
│     └─ results.js
├─ functions/api/               # Cloudflare Pages Functions (Workers runtime)
│  ├─ _helpers.js               # JSON, HMAC tokens, voter lookup, code gen
│  ├─ verify.js                 # POST – verify code + password
│  ├─ me.js                     # GET  – session resume
│  ├─ vote.js                   # POST – cast / replace vote
│  ├─ results.js                # GET  – public results (post-unlock)
│  └─ admin/
│     ├─ login.js               # POST – admin password → bearer token
│     ├─ results.js             # GET  – full data dump (voters + votes + settings)
│     ├─ voters.js              # POST add / DELETE remove a voter
│     └─ settings.js            # POST – toggle results_unlocked / voting_open
├─ migrations/
│  ├─ 0001_init.sql             # Schema
│  └─ 0002_seed_codes.sql       # Demo seed — replace placeholders before running
├─ wrangler.toml
├─ package.json
└─ README.md
```

## Deploy

> Requires `gh`-authed Cloudflare account. Wrangler 3.x or 4.x works.

```bash
# 1. Install + log in
npm install
npx wrangler login

# 2. Create D1, copy the printed `database_id` into wrangler.toml
npx wrangler d1 create family_vote_db

# 3. Apply schema + seed (production)
npx wrangler d1 execute family_vote_db --remote --file=migrations/0001_init.sql
npx wrangler d1 execute family_vote_db --remote --file=migrations/0002_seed_codes.sql

# 4. Create the Pages project, then deploy
npx wrangler pages project create family-fall-trip-vote --production-branch=main
npx wrangler pages deploy public --project-name=family-fall-trip-vote --branch=main

# 5. Set the admin password (input is silent / piped)
echo -n 'YOUR_ADMIN_PASSWORD' | \
  npx wrangler pages secret put ADMIN_PASSWORD --project-name=family-fall-trip-vote

# 6. Redeploy once so the secret reaches the runtime
npx wrangler pages deploy public --project-name=family-fall-trip-vote --branch=main
```

> ⚠️ **Edit `migrations/0002_seed_codes.sql` before running it!** The committed
> file uses obviously-placeholder labels and passwords (`maple`, `river`,
> `mooncake`) so the repo can be public. Either replace those with your real
> family/voter/password values, or seed once and immediately rotate via the
> admin UI.

## Local dev

```bash
npm install
npx wrangler d1 create family_vote_db          # update wrangler.toml as above
npx wrangler d1 execute family_vote_db --file=migrations/0001_init.sql        # local
npx wrangler d1 execute family_vote_db --file=migrations/0002_seed_codes.sql  # local

echo 'ADMIN_PASSWORD = "dev-pass"' > .dev.vars  # gitignored
npx wrangler pages dev                          # http://localhost:8788
```

## Day-of-use checklist

1. Sign in to `/admin`, confirm voting is open and results are LOCKED.
2. Replace the placeholder voters with your real families (Voters card →
   delete demo rows, then "Add voter").
3. For each voter, click **Copy link** → DM the link + password to that person
   (the URL prefills their code; they only have to type the password).
4. Watch votes roll in.
5. After the last vote (or for the dramatic reveal): click **Publish public
   results page**.
6. Share `/results` for the big reveal.

## Notes

- **Estimates only.** Flight/hotel ranges are typical Oct 2026 averages booked
  ~5 months ahead. Climate data is interpolated NOAA monthly normals (1991–2020),
  smoothed across 31 days — daily numbers are illustrative, not station-day actuals.
- **No real-time leaderboard during voting** — by design (prevents bandwagon
  voting). Admin can toggle the public results page on/off at any time.
- **The dodge isn't security**, it's a UX gag. The actual gate is server-side:
  every vote-submit and results-read goes through `getVoter(request, env)` which
  re-validates `code:password` against the `voters` table on each call.
- **Why plaintext passwords in the DB?** The threat model is "6 family friends,
  low-stakes vote on a trip". A compromise would let someone change the family
  vote — which is reversible by the admin. Storing hashes here would add a
  bcrypt dep without meaningful uplift. If you fork this for higher-stakes use,
  swap in `crypto.subtle.deriveBits` (PBKDF2) in `_helpers.js`.

## License

Private use. © your family.
