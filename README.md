# Buzzword Bingo

A small, free game for teams and friends who want a few minutes of fun together, in person, remote or hybrid.

**Play:** https://buzzword-bingo.app

- **Bingo:** a 5×5 card of phrases you will hear in a meeting, an all-hands, a team party or a call. Play alone, or open a live room and share an invite link. Everyone sees the marks and the BINGO in real time.
- **Advent calendar:** one short game behind each door from 1 December: chat bingo, listening bingo, emoji riddles. Plus "Nice or naughty?" as a daily side game. Play solo or as a team with a shared scoreboard.
- **17 languages, written for each culture.** The phrases are local buzzwords, not translations. Czech players get Czech office clichés and Tunisians get Tounsi in Latin letters, the way people actually text.
- **No sign-up, no email, no cookies.** Players get an anonymous ID. Analytics are cookieless.
- Works on phones first (Android and iPhone, portrait and landscape), installs as an app, and fits a laptop screen.

---

## Architecture

The site is static. There is no server to run and it costs nothing. Everything that needs to run on a schedule or think runs in GitHub Actions.

**Runtime: what a player touches**

```mermaid
flowchart LR
  Pages["GitHub Pages<br/>static site + service worker"] -->|serves| P["📱 Players<br/>phone · desktop · installed app"]
  P <-->|anonymous auth<br/>live sync| DB[("Firebase Realtime Database<br/>rooms · teams · scores<br/>time-locked doors · reports")]
  FCM["Firebase Cloud Messaging"] -->|daily door reminder| P
  P -.->|cookieless page views| Goat["GoatCounter"]
```

**Automation: agents and scheduled jobs (GitHub Actions)**

```mermaid
flowchart LR
  subgraph AI["🤖 Gemini agents"]
    Lang["Content writer<br/>add-language · add-topic"]
    Triage["Feedback triage<br/>triage-reports · every 3 h"]
  end
  subgraph Jobs["⏰ Automated jobs"]
    Remind["send-reminders"]
    Clean["cleanup-rooms"]
    Stats["game-stats"]
    Publish["publish calendars"]
  end

  Me["👤 Maintainer"] -->|run workflow| Lang
  Lang -->|draft| Check["Validator"] -->|pull request| Review["👤 Human review<br/>native speakers"]
  Player["📱 Player taps<br/>Report a problem"] -->|anonymous feedback| DB[("Realtime Database")]
  DB -->|new feedback| Triage -->|new issue or comment<br/>on the matching one| Issues["Private GitHub issues"]
  Remind --> FCM["Cloud Messaging"]
  Clean --> DB
  Publish --> DB
  Stats --> Issues
```

### How the pieces fit

| Part | What it does |
|---|---|
| **GitHub Pages** | Serves the static site on a custom domain. No build step: the repo root is the site. |
| **Service worker** (`sw.js`) | Revalidates files on every load and retries a failed download, so a single 503 never leaves a blank screen. Also shows push notifications. |
| **Firebase Anonymous Auth** | Gives each player an anonymous ID with no account and no email. The ID belongs to one browser (see Limitations). |
| **Realtime Database** | Live rooms, team scoreboards, Advent doors and player reports. The security rules (`database.rules.json`) do the backend work: who may write what, and **a door can only be read from midnight on its date in the calendar's timezone**, so nobody can peek ahead. |
| **Seeded randomness** | Every player in a room derives the same card from the room seed, so only marks travel over the network. |
| **Firebase Cloud Messaging** | Opt-in daily reminder ("Door 5 is open"). The scheduled job sends it, so no server is needed. |
| **Private content repo** | The real calendar content stays private and is published to the database, so the public repo has no spoilers. The public repo only holds a practice calendar. |
| **GoatCounter** | Cookieless page views and a few named events (door played, room created). Testers are excluded. |
| **Custom domain** | `buzzword-bingo.app`, verified in GitHub Pages settings with a DNS TXT record, so no other GitHub account can serve a page on the domain or its subdomains. The Firebase browser key is restricted to the domain and the APIs the app uses. |

### Privacy by design

- No accounts, emails or cookies. The anonymous ID stays in the browser.
- "Report a problem" sends only the text, the page, the language and the browser name (for example "Safari"), with no device details and no user ID. The database rules enforce this.
- Idle rooms are deleted after 24 hours. Team calendars expire two weeks after the season.

---

## How agentic AI built and runs it

AI is used at two levels: as a **coding agent** that built the app with me, and as **agents inside the pipeline** that keep it running.

### 1. Claude as the coding agent

[Claude](https://claude.ai) wrote most of the code from my product decisions. I acted as product owner and reviewer:

- I describe what players need ("my friend didn't know what to do in the first round"). The agent proposes a fix, implements it, and **tests it on the live site in a real browser** at phone and desktop sizes before calling it done.
- Independent features run as **parallel sub-agents** on a cheaper model (custom bingo, FAQ, result screen, landing page). The main agent reviews their work.
- [`AGENTS.md`](AGENTS.md) holds the standing rules every agent follows: phones first, no hard-coded interface text, workplace-safe content, run the validators, test in a browser before calling a change done.
- I keep the decisions that matter: UX direction, what ships, merging pull requests, publishing database rules, and anything that touches keys.

### 2. Gemini agents in GitHub Actions

Three agents run in GitHub Actions. Each ends in a guardrail: a validator, a pull request or a private issue. The code and real outputs are listed in [`docs/agents/`](docs/agents/README.md).

| Agent | Trigger | What it does | Guardrail |
|---|---|---|---|
| **add-language** | Manual: language code + notes | Writes the interface and 10 themes of phrases **for that culture** (not translated), then registers the language | Validator checks keys, counts and duplicates. The result arrives as a PR for human review ([#5](https://github.com/MohamedSahbi/buzzword-bingo/pull/5)). |
| **add-topic** | Manual: theme name + description | Writes a new theme's phrases in every language | Same validator and a PR ([#1](https://github.com/MohamedSahbi/buzzword-bingo/pull/1), [#2](https://github.com/MohamedSahbi/buzzword-bingo/pull/2), [#3](https://github.com/MohamedSahbi/buzzword-bingo/pull/3)) |
| **Feedback triage** (`triage-reports`) | Every 3 hours | Reads what players sent with **Report a problem**, translates it to English, removes personal details, labels it (bug, translation, idea, question, spam; severity) and checks whether an open issue already covers it | Opens a new **private** issue, or adds the report as a comment on the matching issue so there are no duplicates. Then deletes the raw report. |

Plain scheduled jobs without AI: `send-reminders` (hourly in December), `cleanup-rooms` (nightly), `game-stats` (daily summary to a private issue) and `publish` (calendar content to the database).

**What made the agents reliable on a free tier**

- **Model discovery and fallback.** Free daily quotas are tiny and models get retired. The scripts list the available models, try them in order and retry on 429, 503 and timeouts.
- **Small requests in parallel.** The interface and each half of the themes are separate calls, so one failure doesn't lose everything.
- **Resumable runs.** Progress is committed to a branch (`add-topic/<key>`), so a rerun continues where it stopped.
- **Validators before humans.** `check-languages` runs on every PR. Bad output fails fast.
- **Untrusted in, untrusted out.** Each player report gets its own Gemini call, fenced as data. Reports that try to instruct an AI (caught by a code check in English, and flagged by Gemini in any language) go to a "suspicious" issue for a human. The model only returns JSON. That JSON is checked too: labels must come from a fixed list, a "duplicate" must be a real open issue, text is cleaned, @mentions and links are defused, and new issues per run are capped. Generated language files are rejected if they contain markup, links or hidden text-direction characters. The site also escapes all text when it shows it.
- **Native speakers have the last word.** Gemini's first Tunisian draft mixed in Gulf and Levantine forms. A native review fixed the spelling rules and rewrote the themes. AI writes the first draft. People who speak the language decide.

---

## Known limitations

- **One browser = one player.** The anonymous ID lives in the browser. Playing on another browser, another phone, or the installed app and the browser on the same phone counts as a new player: scores, team membership and reminders don't follow. Clearing site data loses them too. Fixing this needs an optional sign-in, which I left out on purpose (no accounts, no email).
- **Free AI models.** The agents use Gemini's free tier, which means Flash models with small daily quotas. They're fine for interface text and major languages, but weaker on dialects and natural local phrasing. That's why every language goes through a PR and native review. A stronger paid model would give a better first draft, but it wouldn't replace the review.
- **Free Firebase plan.** The Spark plan allows about 100 simultaneous connections and has no Cloud Functions. That's enough for teams and friends, not for a viral launch. Upgrading to the pay-as-you-go plan would remove the limit.
- **GitHub schedules run late.** Scheduled workflows can start minutes to hours late, so the reminder job sends in a wide window rather than at an exact time.
- **iPhone Safari** keeps its address bar on screen. Adding the site to the Home Screen gives the full-screen app.

## Costs

| Item | Cost |
|---|---|
| Domain `buzzword-bingo.app` (WordPress.com), optional | about €10 for the first year (261 CZK) |
| GitHub Pages, GitHub Actions (public repo), Firebase Spark, Gemini free tier, GoatCounter | free |
| Claude (coding agent) | my existing Claude Pro subscription |

## Lessons learned

- **Test several models before generating content.** Next time I'd build a small test set reviewed by native speakers and compare a few models (paid and free) side by side, then pick the best one per language. It costs some money, but less than reworking a whole language afterwards.
- **Write product decisions where the agent reads them** (`AGENTS.md`). Decisions made once stay made.
- **Make the agent prove it works.** "Tested in a browser at 375 px" beats "should work".
- **Keep the irreversible steps human:** merges, secrets, database rules, and anything sent to real people.

---

## Repository layout

```
index.html            Bingo: landing, setup, game, live rooms
advent.html           Advent calendar
languages/<code>.js   Interface text + phrases per language (17), registry in index.js
advent/               Practice calendars, "Nice or naughty?" deeds, calendar UI text
*.js                  Shared modules: share, report, FAQ, push, tracking, fullscreen, result card
sw.js                 Service worker
database.rules.json   Realtime Database security rules (publish in the Firebase console)
scripts/              Validators and the Gemini agents (add-language, add-topic), reminders, cleanup
.github/workflows/    Scheduled and manual workflows
docs/                 ADDING_A_LANGUAGE.md, ADDING_A_THEME.md, BACKLOG.md
docs/agents/          How the Gemini agents work, with a read-only copy of the feedback triage agent
AGENTS.md             Rules for AI coding agents
```

## Run your own copy

1. **Firebase:** create a project, enable **Anonymous** sign-in, create a **Realtime Database** (European region for EU players), paste `database.rules.json` into **Rules** and publish. Register a web app and put its config in `firebase-config.js`. The web config is not a secret: the rules protect the data.
2. **Hosting:** enable GitHub Pages on `main` / root (or use Firebase Hosting).
3. **Custom domain (optional).** The game works on the free `https://<your-username>.github.io/<repo>/` address, so skip this step if you don't need your own domain. If you add one, **verify it first**. Before you point your domain at GitHub Pages, verify it: profile **Settings → Pages → Add a domain**, add the `_github-pages-challenge-<your-username>` TXT record GitHub shows to your DNS, then click **Verify**. Without this, if your Pages site is ever unpublished or the CNAME removed while DNS still points at GitHub, someone else could claim your domain or a subdomain and serve their own page on it (subdomain takeover). Then add the `A`/`AAAA` records (or a `CNAME` for `www`), put your domain in the `CNAME` file, and tick **Enforce HTTPS**.
4. **Restrict the Firebase browser key** in Google Cloud Console → Credentials: HTTP referrers = your domain, APIs = Identity Toolkit, Token Service, Firebase Installations, FCM Registration.
5. **Secrets** (Settings → Secrets → Actions), only needed for the workflows:
   - `FIREBASE_SERVICE_ACCOUNT`: service account key for cleanup and reminders. **Never commit it.**
   - `GEMINI_API_KEY`: free key from Google AI Studio, for the add-language and add-topic agents.
6. **Local test:** `python3 -m http.server 8080`, then open http://localhost:8080 (ES modules need HTTP).
7. Before committing language or calendar changes: `node scripts/check-languages.mjs` and `node scripts/check-advent.mjs` must report 0 errors.

### Optional: private content repo

Not needed to run the game. Without it, bingo, live rooms and themes work as usual, and the Advent calendar uses the public practice calendars in `advent/` with every door open. You need it only for a **spoiler-free calendar that unlocks day by day**, and for the **feedback triage** and **game stats** jobs, which should write to private issues because they contain player feedback.

The layout of mine (the content stays private, the structure doesn't have to):

```
calendars/<year>/<code>.js        One calendar per culture, same format as advent/<code>.js here
scripts/check.mjs                 Validates every calendar (phrase counts, lengths, the ★ square)
scripts/publish.mjs               Writes calendars to the database at /advent/<code>/<year>
scripts/triage.mjs                Feedback triage agent (copy in docs/agents/)
scripts/stats.mjs                 Daily play numbers as a comment on a private issue
.github/workflows/publish.yml     On every push to calendars/ or scripts/: check, then publish
.github/workflows/triage-reports.yml   Every 3 hours
.github/workflows/game-stats.yml       Daily in December, weekly the rest of the year
```

How the time lock works: `publish.mjs` writes a public `meta` (dates, door types, release times) and the `doors`. The database rules in this repo let anyone read a door only from 00:00 on its date in the calendar's own `timezone` (e.g. `Europe/Prague`), so nobody can peek ahead, even with the browser's developer tools. The secrecy comes from the rules, not from hiding the repo structure.

Secrets in the private repo: `FIREBASE_SERVICE_ACCOUNT`, `GEMINI_API_KEY`, and optionally `OWNER_UID` (the anonymous ID of your own phone, to get a push notification when new reports arrive).

Add a language or a theme by running the **add-language** or **add-topic** workflow from the Actions tab, or by hand following `docs/`.

## License

See [LICENSE](LICENSE).
