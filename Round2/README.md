# Asha Saathi — Round 2 build

A **voice-first visit log for India's frontline (ASHA) health workers**. The worker speaks a home visit in her own language; the app turns it into a structured record, flags danger signs, reads it back, and saves it offline for later sync.

Built with Vite 8 + React 19 + TypeScript 7. **No API keys, no paid voice provider, no backend required.** Live/clip voice uses the browser Web Speech API; uploaded-audio transcription optionally uses Transformers.js + Whisper-tiny locally in the browser (lazy-loaded, no key).

The UI follows the pink **ASHA Sathi** mobile-app visual language (home dashboard, coloured stat tiles, beneficiary cards, donut charts, a 3-step "Speak → Review → Report" strip and a bottom nav: Home / Record / Visits / Report), inspired by the real Asha Sathi app: <https://play.google.com/store/apps/details?id=com.velodynamics.ashasathi>. The **official ASHA Sathi logo** from the Play Store listing is baked onto a clean white icon as `public/asha-sathi-icon.png` and used in the header, hero and favicon. All UI labels remain English.

## The two recording modes

**Short clip** — a short voice note per doorstep:
1. Tap **Record short clip** and speak (e.g. *"Ramlal ke bete ko do din se bukhar hai, beti ka weight nahi badha"*).
2. Live transcript → deterministic parser fills patient, symptoms, duration, pregnancy and vaccine fields.
3. Danger signs (fever ≥ 2 days, not gaining weight, bleeding, breathing trouble) get an **Urgent referral** badge; the app asks one spoken follow-up.
4. **Read back** uses browser speech synthesis; **Add clip to round** stores it in the session.
5. A short clip can also be **uploaded as an audio file** and transcribed locally, then reviewed the same way.
6. **Finish & generate report** saves the round and builds the report.

**Long session** — one continuous recording for the whole round:
- **Live**: start a continuous recording, pause between visits, then stop. Segments are committed **once per final speech result index** and growing/duplicate prefixes are collapsed, so one utterance cannot become dozens of report rows. Segments are then classified as visits or conversation.
- **Upload**: choose an audio file. Transcription runs locally in the browser with Transformers.js + Whisper-tiny (no API key; the model downloads once from the Hugging Face CDN on first use).
- **Type** a long transcript directly in the visible text box and generate the report — no mic, no model download.
- **▶ Demo Hindi long session** runs a realistic speaker-labelled ASHA↔patient conversation and generates the report instantly — useful for a reliable demo video.
- **Dialogue handling**: text with speaker labels (`आशा कार्यकर्ता:` / `रीना:`) is treated as **one visit**, not split into fragments. It extracts the patient from the beneficiary label, symptoms (e.g. थकान), pregnancy, vaccine discussion, medicines (आयरन/कैल्शियम), red flags to watch (सूजन/चक्कर), and the next appointment (बुधवार, 10 बजे, आंगनवाड़ी, MCP card).
- If the model/CDN is unavailable, type the recording's transcript instead — the demo never depends on a key.

**Report** — total visits, urgent referrals, symptom counts and a visit log, with the **full raw transcript printed for every visit**. A chunk is counted as a visit only when several independent signals agree (multiple symptoms, health context, a patient name, duration, medication/doctor action, length); a single stray word like "खासी" in a greeting is **not** a visit. Conversation is not given a made-up patient name and is preserved verbatim under **Other audio**. Copy the report, download it as `.txt`, or print / save as PDF. The print stylesheet resets all screen padding/min-height and uses A4 margins, so the PDF is a single page with no blank second sheet. **Visits & overview** shows the timeline, supervisor stats and offline-sync state. Each timeline entry has **Edit** and **Delete** controls: editing opens an inline form for patient, symptoms, duration, pregnancy, vaccine, medicines, next visit, red flags and the full transcript; delete asks for confirmation. Saving or deleting regenerates the current report so it stays in sync.

Voice input uses the browser **Web Speech API** (`SpeechRecognition`, free, no key). The **user interface is English-only by design** — there is no language switch. Hindi still works as *content* (the sample transcripts and demo conversation are Hindi), but all labels, buttons and spoken follow-up prompts are English. If the browser lacks Web Speech, a sample button and typed fallback keep the demo working.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server |
| `npm run build` | Type-check and build into `docs/` |
| `npm run preview` | Preview the built `docs/` output |
| `npm run lint` | Lint with oxlint |
| `docker compose up --build` | Build and serve at `http://localhost:3000` |

## Build output & GitHub Pages

`npm run build` writes the production site to **`Round2/docs/`** with relative asset URLs (`base: './'`) and a `.nojekyll` file. This app is now a subfolder of the `WisprChallenge` repo, so GitHub Pages must serve the **repo-root** `docs/`:

1. From the repo root run `./build-docs.ps1` — it builds the Vite app and copies `Round2/docs/` to `docs/`.
2. **Settings → Pages → Deploy from a branch → main / docs**.
3. Public URL: `https://prathameshza.github.io/WisprChallenge/`.

Commit both `Round2/docs/` and the synced root `docs/` after every code change — Pages serves what is in git.

## Docker Compose (mandatory for Round 2)

`Dockerfile` is multi-stage: `node:24-alpine` runs `npm run build`, `nginx:alpine` serves `/app/docs`. `nginx.conf` adds an SPA fallback. The app starts with **no `.env` and no keys**. `.env.example` lists placeholders only; never commit real keys. Missing-key features should show "key not set" if a provider is added later.

## Structure

```
Round2/
├── docs/             # build output + GitHub Pages source (committed)
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── .dockerignore
├── .env.example
├── public/           # favicon.svg, icons.svg, .nojekyll
├── src/
│   ├── App.tsx       # UI + state machine
│   ├── parser.ts     # Hindi/Bhojpuri + romanized rule-based extraction
│   ├── speech.ts     # Web Speech API wrapper + speech synthesis
│   ├── types.ts
│   └── index.css
├── index.html
├── package.json
└── vite.config.ts    # base './', outDir 'docs'
```
