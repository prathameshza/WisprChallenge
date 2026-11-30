"""Generate a text-only pitch deck PDF for Build for Bharat Round 2.
Uses PyMuPDF only. Run: python make_deck.py
"""
import textwrap
import pymupdf

OUT = r"C:\Users\Vedant\MySpace\Kaggle\Wispr_Scaler\Round2\pitch-deck.pdf"
OUT_TXT = r"C:\Users\Vedant\MySpace\Kaggle\Wispr_Scaler\Round2\pitch-deck.txt"

SLIDES = [
    (
        "Asha Sathi: Voice-First Visit Log for India's ASHA Workers",
        [
            "Build for Bharat - Round 2 submission | Theme: Healthcare access",
            "Team: Prathamesh's team (Prathamesh Zade, 2 joined)",
            "One working, end-to-end core flow: speak a home visit, get a structured record and a one-page daily report.",
            "Prototype only; the full product is planned for the finale.",
        ],
    ),
    (
        "1. Problem and Solution",
        [
            "## Who has the problem",
            "India has about 1.2 million ASHA workers. Each covers roughly 1,000 households and visits 20-30 homes a day.",
            "After every visit she must record symptoms, pregnancy status, medicines and referrals in paper registers and a phone app.",
            "The app requires typing in English or formal Hindi, several taps per field and a stable connection.",
            "Most workers are women with limited digital literacy, working outdoors, often one-handed, on low-cost phones.",
            "Result: skipped or late entries, records written from memory at night, missed danger signs, hours lost to administration.",
            "## The voice-first solution",
            "Asha Sathi makes speaking the main way in. The worker presses one button and describes the visit in her own words.",
            "The app transcribes, extracts structured fields, flags danger signs, asks a spoken follow-up, reads the record back and saves it offline.",
            "At the end of the round it generates a daily report with urgent referrals, symptom counts and full transcripts.",
            "Short clips, a continuous live session, an uploaded audio file or a typed transcript all feed the same flow.",
        ],
    ),
    (
        "2. Who It Is For and How Many",
        [
            "## Primary users",
            "ASHA workers in rural India: approximately 1.2 million nationwide.",
            "## Secondary users",
            "ANMs and supervisors who review visit records and referrals; program administrators who need accurate field data.",
            "## Beneficiaries",
            "Pregnant women, newborns, children and families who depend on the public health system - hundreds of millions of people.",
            "## Addressable market",
            "If 30% of ASHA workers used a voice-first log regularly, that is roughly 360,000 daily users with 20-30 visits each.",
            "The same voice-first pattern extends to civic services, education and small business after healthcare validation.",
        ],
    ),
    (
        "3. Dependencies, Costs and Risks",
        [
            "## Speech input (primary)",
            "Browser Web Speech API (SpeechRecognition): built into Chrome, free, no API key, no vendor dependency.",
            "Risk: not available in every browser. Mitigation: uploaded audio, typed transcript and sample demo keep the product usable.",
            "## Uploaded audio transcription (optional)",
            "Transformers.js with Whisper-tiny runs locally in the browser; the model downloads once from the Hugging Face CDN.",
            "Risk: first use needs network and a one-time model download; model quality varies by accent. Mitigation: typed transcript fallback, English interface, deterministic rule-based extraction.",
            "## Application stack",
            "Vite 8, React 19, TypeScript 7, nginx in Docker. No backend and no paid services.",
            "Compliance: the app starts with docker compose up and no .env file or secret keys; .env.example lists placeholders only.",
            "Data stays on the device in localStorage; the report is generated on-device and exported by the user.",
        ],
    ),
    (
        "4. Launch Plan",
        [
            "## Pilot",
            "Run a 4-week pilot with 50 ASHA workers in one block, with a matched comparison group.",
            "Measure time per visit, same-day record completeness, referral follow-through and worker retention.",
            "## Iterate with supervisors",
            "Weekly ANM review sessions to validate danger-flag accuracy and report usefulness; refine the parser from real dialect variants.",
            "## Scale",
            "Partner with state health missions and ASHA training programs; package as an offline-first progressive web app.",
            "Start in Hindi-speaking states, then add other Indian languages using the same voice-first flow.",
            "## Success signals",
            "50% reduction in logging time, 20-point rise in same-day completeness, and high weekly active use after four weeks.",
        ],
    ),
    (
        "5. Product Consistency and Demo",
        [
            "The GitHub repo, Docker setup, demo video and this deck describe the same product: Asha Sathi.",
            "Core flow shown in the video: Home dashboard -> Long session -> Demo Hindi conversation -> Generated report -> Edit or delete a visit.",
            "Voice is essential, not decorative: end users give the main input by speaking; typing exists only as an accessibility fallback.",
            "Live link is optional; the public GitHub repo at github.com/prathameshza/WisprChallenge is the source of truth.",
        ],
    ),
]


def build() -> None:
    doc = pymupdf.open()
    text_lines = []
    for title, body in SLIDES:
        page = doc.new_page(width=595, height=842)
        text_lines.append(title)
        y = 55
        page.insert_text((48, y), title, fontname="hebo", fontsize=16)
        y += 32
        for raw in body:
            if raw.startswith("## "):
                text_lines.append(raw[3:])
                page.insert_text((48, y), raw[3:], fontname="hebo", fontsize=12)
                y += 22
            else:
                for wrapped in textwrap.wrap(raw, width=95):
                    text_lines.append(wrapped)
                    page.insert_text((48, y), wrapped, fontname="helv", fontsize=10.5)
                    y += 15
            if y > 790:
                page = doc.new_page(width=595, height=842)
                y = 55
    doc.save(OUT)
    doc.close()
    with open(OUT_TXT, "w", encoding="utf-8") as handle:
        handle.write("\n".join(text_lines) + "\n")
    print(OUT)


if __name__ == "__main__":
    build()
