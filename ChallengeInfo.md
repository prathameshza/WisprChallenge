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
| Round 2 build submission | 29 Nov | **30 Nov** |
| Shortlist announced | 2 Dec | 2 Dec |
| Finale | 13 Dec | 13 Dec |

**Treat the dashboard as the source of truth for your account** (it is the live countdown you see). The website figures may be from an earlier schedule. Re-check the dashboard countdown before each submission.

### Round 1 — Warm-up (five Nov → late Nov)

Three short activities that open one after another: **Idea → Prompt → Impact**.

- **Every Round 1 builder gets 1 month of Wispr Flow Pro, free.**
- Official opening dates: Idea **5 Nov**, Prompt **13 Nov**, Impact **20 Nov**.
- Your dashboard shows all three due **29 Nov, 11:59 pm**.

### Round 2 — The build (27 Nov → 29/30 Nov)

- **One problem statement for everyone**, rooted in a real Indian need, revealed **27 Nov**.
- Build your answer by voice, solo or in a team of up to 3.
- Includes an **online masterclass with Wispr** (your dashboard marks the 25 Nov masterclass *From idea to prototype* as completed; recording available soon).
- Submit your build by **29 Nov (site) / 30 Nov (dashboard)**. Shortlist announced **2 Dec**.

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
- All three Round 1 activities must pass before Round 2 unlocks.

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
├── .gitignore                # ignores Round2/ (it is a separate project)
├── ChallengeInfo.md          # This file — verified brief, rules, dates, rewards, status
├── Round1/
│   ├── activity1_idea.txt    # Activity 01 — 50–500 word idea (ready to paste)
│   ├── activity2_prompt.txt  # Activity 02 — AI app-builder prompt (ready when unlocked)
│   └── activity3_impact.txt  # Activity 03 — beneficiaries, change, metrics (ready when unlocked)
└── Round2/                   # separate local git repo (own remote TBD)
    ├── docs/                 # GitHub Pages source — generated by `npm run build`
    ├── public/               # static files copied into docs/ (.nojekyll, favicon)
    ├── src/                  # app source (blank placeholder)
    ├── index.html
    ├── package.json
    ├── README.md             # setup + Pages deployment instructions
    └── vite.config.ts        # base './', build.outDir 'docs'
```

### File contents at a glance

| File | Purpose | Word count | Status |
| --- | --- | --- | --- |
| `Round1/activity1_idea.txt` | **Asha Saathi** — voice-first visit log for India's ASHA health workers (Healthcare track). Four labelled sections matching the form and AI rubric. | 436 (within 50–500) | Drafted — submit first |
| `Round1/activity2_prompt.txt` | Build prompt for a mobile-web voice documentation prototype: flow, Hindi/Bhojpuri handling, offline sync, deterministic demo fallback. | — | Drafted — paste after Activity 1 |
| `Round1/activity3_impact.txt` | Beneficiaries, what changes, metrics, and a 4-week pilot plan. | — | Drafted — paste after Activity 2 |

### Round 2 workspace

`Round2/` is a **blank Vite + React + TypeScript** project (create-vite latest: Vite 8 / React 19 / TypeScript 7). It has its own local git repo on `main` with no remote yet.

- `npm run build` → type-checks and emits the site into `Round2/docs/`.
- `vite.config.ts` uses `base: './'` so URLs work under a GitHub Pages subpath; `public/.nojekyll` is copied into `docs/`.
- For a public URL, upload `Round2/` as **its own GitHub repo** and set Pages to **main / docs** → `https://<username>.github.io/<repo>/`.
- After every code change: `npm run build`, commit source **and** regenerated `docs/`, push — Pages updates automatically.
- Implementation is on hold until the Round 2 problem statement is shared.

---

## 10. Submission checklist

1. [ ] Confirm both teammates are in **Prathamesh's team** — the team locks on the first submit.
2. [ ] Copy `Round1/activity1_idea.txt` into the **Idea** box and submit (this locks the team).
3. [ ] Activity 02 unlocks → copy `Round1/activity2_prompt.txt` and submit.
4. [ ] Activity 03 unlocks → copy `Round1/activity3_impact.txt` and submit.
5. [ ] Round 1 complete → Round 2 unlocks → build and submit the prototype before the dashboard's **29/30 Nov** deadline.
6. [ ] Implement the Round 2 build in `Round2/`, run `npm run build`, commit `docs/`, push to a GitHub repo, and enable Pages (main / docs).

The blank `Round2/` scaffold is already in place and awaiting the Round 2 problem statement / implementation instructions.
