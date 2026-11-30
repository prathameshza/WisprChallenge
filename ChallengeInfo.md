# Build for Bharat — Challenge Info

> Working notes for the **Build for Bharat / India Runs on Voice** voice-first hackathon by **Scaler × Wispr**.
> Participant: Prathamesh Zade — `prathameshzade8@gmail.com` (registered).
> Sources: live participant dashboard + official page <https://hackos.scaler.com/wispr/>
> Status snapshot: **27 Nov 2026** — 0 of 3 Round 1 activities submitted; Round 2 already open.

---

## 1. Hackathon at a glance

| Item | Detail |
| --- | --- |
| Campaign | **Build for Bharat** — "India has a billion voices. Build for them." |
| Official hackathon name | **India Runs on Voice** (Scaler × Wispr) |
| Premise | India runs on voice, but apps demand typing. Build voice-first tools, and build them by talking (using Wispr Flow), not typing. |
| Tagline stats | 22 languages, one voice · ₹30 L in prizes · five theme tracks · free to enter |
| Registrations close | **27 Nov 2026, 11:59 pm IST** |
| Hackathon window | **5 Nov – 13 Dec 2026** |
| Eligibility | Students and working professionals in India, **18+**; no prior AI or voice experience needed |
| Format | Solo or team of **up to 3** |
| Prize pool | **₹30 L** across **15 teams** |
| Languages | Any Indian language (Hindi, English, Tamil, Bengali, etc.); Flow detects and can switch mid-sentence |
| Cost | Free |

---

## 2. Theme & the five tracks

Build a **voice-first tool for India** — voice must be the main way in, made for how India lives and works. Pick one track:

| # | Track | Example | What it unlocks |
| --- | --- | --- | --- |
| 01 | **Civic services** | Voice-based grievance filing | Public services for people who can't fill a form |
| 02 | **Healthcare** | Symptom intake in regional languages | Care for patients who think in their mother tongue |
| 03 | **Education** | Spoken quizzes in a student's own language | Learning for first-generation students |
| 04 | **Small business** | Voice bookkeeping for shopkeepers | Digital tools for India's kirana stores |
| 05 | **Everyday access** | Hands-free apps for older users | Independence for elders and people with disabilities |

> Our chosen idea — **Asha Saathi** (voice-first visit log for ASHA health workers) — sits in the **Healthcare** track.

---

## 3. Rounds & key dates

### ⚠️ Date discrepancy — read this first

The public website and the live participant dashboard disagree by a few days:

| Milestone | Official website | Participant dashboard (27 Nov) |
| --- | --- | --- |
| Round 1 closes | 26 Nov | **29 Nov, 11:59 pm** |
| Round 2 build submission | 29 Nov | **30 Nov, 11:59 pm** |
| Shortlist announced | 2 Dec | 2 Dec |
| Finale | 13 Dec | 13 Dec |

**Treat the dashboard as the source of truth for your account.** Round 1 is now **complete** (all three activities passed) and Round 2 is unlocked. The dashboard shows the build submission closing **30 Nov, 11:59 pm**. The website's 29 Nov figure is from an earlier schedule.

> Round 1 is **not scored** and has no effect on the Round 2 score. Completing it only unlocks Round 2.

### Round 1 — Warm-up (five Nov → late Nov)

Three short activities that open one after another: **Idea → Prompt → Impact**.

- **Every Round 1 builder gets 1 month of Wispr Flow Pro, free.**
- Official opening dates: Idea **5 Nov**, Prompt **13 Nov**, Impact **20 Nov**.
- Your dashboard shows all three due **29 Nov, 11:59 pm**.

### Round 2 — The build (27 → 30 Nov)

**Goal:** build a **working voice-first prototype for India** — one core flow that works end to end, not a full product. The main task in the product must be done **by speaking**: think of something people in India do today by typing, tapping or filling forms, and make it work by voice.

Choose one theme and a real problem within it. You may **extend your Round 1 idea or start a new one** — there is **no common problem statement**.

Themes: public infrastructure and civic services · healthcare access · inclusive education · livelihoods and small business · everyday access for all.

**Deadline:** one submission per team, by **30 Nov, 11:59 pm**. A draft that is never submitted is submitted automatically at the deadline.

#### What you must submit

1. **Code on GitHub** — public repo, and it must start **without any secret keys**.
2. **YouTube demo** — public or unlisted, **up to 3 minutes**, showing the product working. Vimeo / Google Drive links are rejected.
3. **Pitch deck (PDF)** — at most **30 pages / 10 MB**. Only the text is read, not the images.
4. **Live link** — optional small bonus; never a reason to fail. You host it yourself; it must be a public URL showing the same prototype and stay reachable during evaluation.

#### Hard requirements

- **Any tech stack is allowed**, but the app must run with **`docker compose up`**. No specific template is required.
- Add a **`.env.example`** listing every environment variable with placeholder values. **Do not commit real keys.**
- The app must start with `docker compose up` and show its main screen **even without a `.env` file or real keys**. A feature needing a key should simply show **"key not set"**.
- The deck must cover: problem and solution, addressable market, **third-party dependencies (voice providers, models, APIs) with cost or availability risks**, and go-to-market plan.
- Repo stays public until Round 3 ends if shortlisted, otherwise at least until Round 2 results.

#### Submission behaviour

Submit is final once verified. After clicking Submit, links and deck are checked within about a minute. If something fails (repo not public, video private or too long, etc.) it goes back to draft and the submitter gets an email to fix and resubmit before the deadline. Once verified, it cannot be changed.

#### Important: no Wispr API is required

Wispr Flow is a tool for **dictating while you build** — not a runtime API your product must use. The rules allow any speech provider or none: the browser's built-in **Web Speech API (`SpeechRecognition`)** works with no key at all. If you add a provider later, declare it in the deck with cost/availability risk and handle missing keys gracefully. The "starts without secret keys" rule is designed exactly for this.

### Round 3 — Finale (13 Dec)

Shortlisted teams build and demo **in person**, in front of Wispr leadership, AI founders and investors. **13 Dec, on campus.**

---

## 4. Round 1 — what it needs

Round 1 has **three activities**, completed in order. Each unlocks the next. All three are due **29 Nov, 11:59 pm** on your dashboard.

### Activity 01 — Idea ✅ *(open now)*

Describe a **voice-first product idea for people in India**. The dashboard asks for four things:

1. **The problem** — one specific problem people in India face (e.g. paying an electricity bill or booking a clinic visit).
2. **Who has it, where and how often** — the people, the setting, and how often it hurts.
3. **The voice-first product** — what people say to it and what it does, step by step.
4. **Why voice comes first** — why speaking is the main way people would use it, not a feature added on top.

Constraints from the dashboard:

- **50–500 words**
- **Text only, no uploads** — paste into the form; the `.txt` files here are local drafts.
- One response per team: anyone on the team can edit and save the draft, but **only the lead (you) can submit**. If a teammate saves while you have it open, you'll be asked to reload so nobody's work is overwritten.
- The page also offers a **Watch the tips video** link before the text box.
- Tip: speak the answer into **Wispr Flow** to have it typed for you.

**How the AI quality check works:** on submit, an AI reads the idea.

- It rejects empty, joke, gibberish or copied-from-the-question text.
- It weights **whether voice is essential** to using the product most heavily, then **how specific the problem is**.
- It enforces the **50–500 word** limit.
- If changes are needed, you get feedback, then edit and resubmit. Passing completes Activity 1 and unlocks Activity 2 (13 Nov per the official schedule).

> Our draft in `Round1/activity1_idea.txt` uses the four labels above verbatim and is **436 words**.

**How our draft maps to the AI check:**

| Check | How the draft addresses it |
| --- | --- |
| Real, specific, not empty/joke/gibberish/copy of the question | One concrete task: recording an ASHA home visit into a register and app, with named example inputs. |
| Voice is essential (most heavily weighted) | "Why voice comes first" argues typing is often not workable at the doorstep — voice is the interface, not an added feature. |
| How specific the problem is | Names the people (1.2M ASHA workers), place (rural doorsteps), frequency (20–30 visits/day), conditions (sun, one-handed, weak signal). |
| Step-by-step product behaviour | Five numbered steps: speak → transcript + field extraction + follow-ups → read-back/confirm → timeline + referral badge + offline sync → supervisor view. |
| 50–500 words | 436 words. |
| Feedback / resubmit | If the check asks for changes, edit `activity1_idea.txt`, paste again and resubmit; only the lead can submit. |

### Activity 02 — Prompt 🔒 *(unlocks after Activity 1 is submitted)*

Turn your Activity 1 idea into a **prompt an AI app builder could use to create a working prototype**. Make it concrete enough for a tool like Bolt / Lovable / v0 / Cursor to build a demo: user flow, screens, voice behaviour, data/AI behaviour, and a fallback so the demo always works.

### Activity 03 — Impact 🔒 *(unlocks after Activity 2 is submitted)*

Describe **who benefits**, **what changes for them**, and **how you would know** (success signals / metrics).

> Judging criteria for each round are shared in that round's details when it goes live (per the official FAQ).

---

## 5. Rules, eligibility & team mechanics

- **Eligibility:** students and working professionals in India, aged 18+; no prior AI/voice experience required.
- **Team:** solo or up to 3. After registering, choose *Register as a team* on the dashboard and invite teammates by email; each accepts with the email they registered with.
- **One response per team** in Round 1.
- **Team locks on first submission** — including the Round 1 idea. Members can only be added/removed **until** that first submit. Finalise the team before submitting.
- Current team: **Prathamesh's team** — Owner · **2 joined**.
- **Free to enter.**
- No file uploads in Round 1 — text only.
- All three Round 1 activities must pass before Round 2 unlocks; Round 1 itself is **not scored**.
- Round 2: **one submission per team**, by **30 Nov, 11:59 pm**. Who submits for the team is up to the team.
- Repo must be public; the YouTube demo must be public or unlisted and ≤3 minutes; the deck PDF ≤30 pages / 10 MB.

---

## 6. Rewards

**₹30 L in prizes**, shared by the top **15 teams**. The stated goal: build something India actually uses.

| Place | Prize | Extras |
| --- | --- | --- |
| 1st | ₹7 L | 12 months Flow Pro per member · highest total score |
| 2nd | ₹5 L | 12 months Flow Pro per member |
| 3rd | ₹3 L | 12 months Flow Pro per member |
| Pitch at finale | — | Pitch to leading investors and AI leaders · 12 months Flow Pro per member |
| 4th–15th | ₹1.25 L per team (12 teams) | 12 months Flow Pro per member |
| International trip | — | Sponsored trip to Singapore |
| Interview access | — | Interview for a role at Wispr |

---

## 7. Tools & language (official FAQ)

- **Build in any language** — Hindi, English, Tamil, Bengali, or whatever your users speak. Flow detects the language you're speaking, so you can switch mid-sentence.
- **Any editor or AI tool is allowed** — ChatGPT, Claude, Cursor, your own terminal, etc. Flow types wherever your cursor is, so it works with all of them.
- **Judging criteria** are published with each round when it goes live.

---

## 8. Help & links

- Official challenge page: <https://hackos.scaler.com/wispr/>
- Discord: <https://discord.gg/ppB3sFzDBV>
- Email: <wispr.support@scaler.com> (they reply within a day)
- Wispr Flow downloads: <https://wisprflow.ai/downloads>
- Dashboard: <https://hackos.scaler.com/wispr/dashboard.html>

---

## 9. Local workspace structure

```
Wispr_Scaler/                 # git repo → github.com/prathameshza/WisprChallenge
├── .gitignore                # ignores node_modules only
├── .env.example              # submission placeholder env vars (no real keys)
├── docker-compose.yml        # starts the app at http://localhost:3000 from repo root
├── ChallengeInfo.md          # This file — verified brief, rules, dates, rewards, status
├── build-docs.ps1            # rebuild Vite app and sync Round2/docs -> docs/ for Pages
├── docs/                     # GitHub Pages source (repo root) — synced copy of Round2/docs
├── Round1/
│   ├── activity1_idea.txt    # Activity 01 — 50–500 word idea (ready to paste)
│   ├── activity2_prompt.txt  # Activity 02 — AI app-builder prompt (ready when unlocked)
│   └── activity3_impact.txt  # Activity 03 — beneficiaries, change, metrics (ready when unlocked)
└── Round2/                   # Vite app, tracked in this same WisprChallenge repo
    ├── Dockerfile            # multi-stage Vite build + nginx serve
    ├── docker-compose.yml    # docker compose up --build (port 3000)
    ├── nginx.conf            # SPA fallback
    ├── .dockerignore
    ├── docs/                 # Vite build output (synced to root docs/ by build-docs.ps1)
    ├── .env.example          # placeholders only, no real keys
    ├── public/               # static assets + .nojekyll
    ├── src/                  # App.tsx, parser.ts, speech.ts, types.ts, index.css
    ├── index.html
    ├── package.json
    ├── README.md             # setup + Docker/Pages notes
    └── vite.config.ts        # base './', outDir 'docs'
```

### File contents at a glance

| File | Purpose | Word count | Status |
| --- | --- | --- | --- |
| `Round1/activity1_idea.txt` | **Asha Saathi** — voice-first visit log for India's ASHA health workers (Healthcare track). Four labelled sections matching the form and AI rubric. | 436 (within 50–500) | Drafted — submit first |
| `Round1/activity2_prompt.txt` | Build prompt for a mobile-web voice documentation prototype: flow, Hindi/Bhojpuri handling, offline sync, deterministic demo fallback. | — | Drafted — paste after Activity 1 |
| `Round1/activity3_impact.txt` | Beneficiaries, what changes, metrics, and a 4-week pilot plan. | — | Drafted — paste after Activity 2 |

### Round 2 workspace

`Round2/` implements **Asha Saathi** (Round 1 idea, Healthcare track) as a Vite + React + TS app tracked in this same `WisprChallenge` GitHub repo.

- `npm run build` → type-checks and emits the site into `Round2/docs/`, which is **committed** and used as the GitHub Pages source. `base: './'` keeps asset URLs relative; `public/.nojekyll` is included.
- End-to-end flow: speak a visit in **English or हिंदी** (the demo's only two language options) → live transcript → rule-based Hindi/romanized/English parser → structured fields + danger flags → spoken follow-up → read-back → save to localStorage → timeline with urgent badges and offline-sync state. Sample and typed fallbacks keep the demo working where Web Speech is unavailable.
- **Two recording modes**: **Short clip** (one voice note per doorstep or an **uploaded short audio clip**, transcribed and added to a round, then *Finish & generate report*) and **Long session** (one continuous live recording, an **uploaded audio file**, a **typed long transcript**, or the one-click **▶ Demo Hindi long session** button). Both produce the same daily report: total visits, urgent referrals, symptom counts and a visit log, with copy / download `.txt` / print-to-PDF. This matches the real ASHA workflow of 20–30 doorstep visits followed by an end-of-day report to the ANM.
- **Uploaded audio transcription** is keyless: Transformers.js + Whisper-tiny runs locally in the browser (model downloads once from the Hugging Face CDN). If the CDN is unavailable, a pasted transcript fallback still generates the report. This is the only third-party dependency to declare in the deck: no key or cost, but it needs network access on first use.
- **Report fidelity fix:** the report now prints the **full raw transcript** for every visit. Speech that is not a health visit (e.g. a greeting) is marked `kind: other`, is not counted as a visit, is not given a fabricated patient name, and is kept verbatim under **Other audio** so nothing recorded is lost.
- **Segmentation fix:** Chrome's continuous recognition re-emits the same growing result repeatedly. Segments are now committed once per **final result index** and growing/duplicate prefixes are collapsed, preventing a single utterance from producing ~100 report rows. Visit classification requires multiple independent health signals, so a lone "खासी" in conversation is not a visit.
- **Dialogue support:** speaker-labelled transcripts (e.g. `आशा कार्यकर्ता:` / `गर्भवती महिला (रीना):`) are parsed as **one visit** instead of many fragments. Extraction covers patient, symptoms (थकान), pregnancy, vaccine, medicines, red flags to watch (सूजन/चक्कर) and next appointment. The **▶ Demo Hindi long session** button uses this exact realistic conversation.
- **Timeline edit/delete:** each visit has inline **Edit** (all fields including raw transcript) and **Delete** (with confirmation); changes update localStorage and regenerate the current report.
- **Submission assets:** root `docker-compose.yml` (port 3000) and `.env.example` satisfy the Round 2 rules; `Round2/pitch-deck.pdf` is a 6-page, text-only deck (18 KB) generated by `Round2/make_deck.py`; `Round2/demo/Asha-Sathi-Demo.mp4` is a 97.5-second narrated demo (full flow: dashboard → demo report → timeline → edit → delete), ready for YouTube upload as public/unlisted.
- **UI restyled** to match the real ASHA Sathi app (pink theme, official logo from the Play Store listing, home dashboard with coloured stat tiles, search, beneficiary cards, donut charts, a "Speak → Review → Report" strip and a bottom nav: Home / Record / Visits / Report). Reference: <https://play.google.com/store/apps/details?id=com.velodynamics.ashasathi>. All UI labels are English; recording/report functionality is unchanged.
- **English-only interface**: no language switch at all. All labels, buttons, stat tiles, nav and spoken follow-ups are English; Hindi appears only as recorded/transcribed content (sample and demo transcripts). Speech recognition is fixed to `en-IN`.
- Voice input is **browser Web Speech API** — no key, no provider dependency. Wispr's API is not required and is unavailable; Wispr Flow is only a building/dictation tool.
- `docker compose up --build` from the repo root serves the app at `http://localhost:3000` via multi-stage `Dockerfile` + `nginx:alpine`. Both root `docker-compose.yml` and `Round2/docker-compose.yml` are provided; compose syntax validated locally, full image build not run here (Docker daemon unavailable).
- `.env.example` has placeholders only. The app starts with **no `.env` and no keys** and shows its main screen.
- Optional live link: GitHub Pages from `main / docs` → `https://<username>.github.io/<repo>/`. The repo + Docker Compose remain the mandatory submission.

---

## 10. Submission checklist

1. [x] Confirm teammates in **Prathamesh's team** — team locked after first Round 1 submit.
2. [x] Activity 01 — Idea submitted.
3. [x] Activity 02 — Prompt passed.
4. [x] Activity 03 — Impact passed. **Round 1 complete (not scored).**
5. [x] Idea chosen: **Asha Saathi / Healthcare** (the Round 1 idea).
6. [x] Implemented one end-to-end voice-first flow in `Round2/`.
7. [ ] Verify `npm run build` and `docker compose up --build` locally (must work with no `.env`, no keys). Build passes; Compose syntax validated.
8. [ ] Push the repo publicly with `.env.example` (never real keys).
9. [ ] Record a ≤3-minute public/unlisted YouTube demo.
10. [ ] Write the pitch-deck PDF (≤30 pages, ≤10 MB; problem, users, market, dependencies + risks, go-to-market).
11. [ ] Optional: enable GitHub Pages on `main / docs` for the public live link.
12. [ ] Submit once before **30 Nov, 11:59 pm** — a draft is auto-submitted at the deadline.
