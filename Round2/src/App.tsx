import { useEffect, useRef, useState } from 'react'
import { isConversation, parseVisit, type ParsedVisit } from './parser'
import { listen, speak, speechSupported } from './speech'
import type { Visit } from './types'

const SAMPLE = 'Ramlal ke bete ko do din se bukhar hai, beti ka weight nahi badha.'
const DEMO_HINDI = `आशा कार्यकर्ता: नमस्ते दीदी! कैसी हो आप? आज घर पर सब ठीक है न?
गर्भवती महिला (रीना): नमस्ते दीदी। आइए, बैठिए। मैं ठीक हूँ, बस आजकल पैरों में थोड़ी थकान रहती है।
आशा कार्यकर्ता: यह इस समय में थोड़ा सामान्य है। यह बताओ, आयरन और कैल्शियम की गोलियाँ रोज़ समय पर खा रही हो न?
रीना: जी दीदी, रोज़ खाना खाने के बाद लेती हूँ।
आशा कार्यकर्ता: बहुत बढ़िया! खाने में हरी सब्ज़ियाँ, दाल और गुड़-चना ज़रूर शामिल करना। और हाँ, अगर कभी पैरों या चेहरे पर ज़्यादा सूजन दिखे, या चक्कर आए, तो मुझे तुरंत बताना।
रीना: जी दीदी, ज़रूर बताऊँगी।
आशा कार्यकर्ता: बुधवार को आंगनवाड़ी में टीकाकरण और जाँच का दिन है। अपना जच्चा-बच्चा कार्ड (MCP Card) लेकर सुबह 10 बजे ज़रूर आ जाना, मैं वहीं मिलूँगी। अब मैं चलती हूँ, अपना ध्यान रखना!
रीना: ठीक है दीदी, नमस्ते।`
// The interface and speech input are English-only by design.
const APP_LANGUAGE = 'en-IN'
const LOGO = `${import.meta.env.BASE_URL}asha-sathi-icon.png`

// Visits saved by older versions of the app may not have the newer fields.
function normalizeVisit(value: Partial<Visit>): Visit {
  return {
    kind: value.kind === 'other' ? 'other' : 'visit',
    id: value.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    raw: value.raw ?? '',
    patient: value.patient ?? 'Unspecified',
    symptoms: Array.isArray(value.symptoms) ? value.symptoms : [],
    duration: value.duration ?? 'Not stated',
    pregnancy: value.pregnancy ?? 'Not mentioned',
    vaccine: value.vaccine ?? 'Not mentioned',
    medicines: value.medicines ?? 'Not mentioned',
    nextVisit: value.nextVisit ?? 'Not mentioned',
    redFlags: Array.isArray(value.redFlags) ? value.redFlags : [],
    danger: Boolean(value.danger),
    dangerNotes: Array.isArray(value.dangerNotes) ? value.dangerNotes : [],
    createdAt: typeof value.createdAt === 'number' ? value.createdAt : Date.now(),
    synced: Boolean(value.synced),
  }
}

function loadVisits(): Visit[] {
  try {
    const stored = localStorage.getItem('asha-saathi-visits')
    if (!stored) return []
    const parsed: unknown = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed.map((item) => normalizeVisit(item as Partial<Visit>)) : []
  } catch {
    return []
  }
}

function splitIntoVisits(text: string): string[] {
  const parts = text
    .split(/[।.!?\n]+|\bnext (?:visit|patient)\b|\bagla\b/i)
    .map((part) => part.trim())
    .filter((part) => part.length > 10)

  // Speech engines re-emit growing prefixes; keep only the longest version.
  const kept: string[] = []
  for (const part of parts) {
    if (kept.some((item) => item === part || (item.startsWith(part) && part.length > 10))) continue
    for (let i = kept.length - 1; i >= 0; i -= 1) {
      if (part.startsWith(kept[i]) && kept[i].length > 10) kept.splice(i, 1)
    }
    kept.push(part)
  }
  return kept.length > 0 ? kept : (text.trim() ? [text.trim()] : [])
}

function buildReport(items: Visit[]): string {
  const visits = items.filter((item) => item.kind === 'visit')
  const others = items.filter((item) => item.kind === 'other')
  const lines: string[] = [
    'ASHA SAATHI — DAILY VISIT REPORT',
    `Generated: ${new Date().toLocaleString()}`,
    `Visits recorded: ${visits.length}`,
    `Urgent referrals: ${visits.filter((visit) => visit.danger).length}`,
    `Other audio captured: ${others.length}`,
    '',
  ]

  const urgent = visits.filter((visit) => visit.danger)
  if (urgent.length > 0) {
    lines.push('URGENT REFERRALS')
    urgent.forEach((visit) => lines.push(`- ${visit.patient}: ${visit.dangerNotes.join(', ')}`))
    lines.push('')
  }

  const symptomCounts = new Map<string, number>()
  visits.forEach((visit) => visit.symptoms.forEach((symptom) => {
    symptomCounts.set(symptom, (symptomCounts.get(symptom) ?? 0) + 1)
  }))
  lines.push('SYMPTOM SUMMARY')
  if (symptomCounts.size === 0) lines.push('- No symptoms identified')
  Array.from(symptomCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .forEach(([symptom, count]) => lines.push(`- ${symptom}: ${count}`))
  lines.push('')

  lines.push('VISIT LOG (full transcript for each visit)')
  if (visits.length === 0) lines.push('- No visits identified')
  visits.forEach((visit, index) => {
    lines.push(
      `${index + 1}. ${visit.patient} — ${visit.symptoms.join(', ') || 'Not classified'} — ${visit.duration} — `
      + `Pregnancy: ${visit.pregnancy} — Vaccine: ${visit.vaccine}${visit.danger ? ' [URGENT]' : ''}`,
    )
    lines.push(`   Medicines: ${visit.medicines}`)
    lines.push(`   Next visit: ${visit.nextVisit}`)
    if (visit.redFlags.length > 0) lines.push(`   Red flags to watch: ${visit.redFlags.join(', ')}`)
    lines.push(`   Transcript: "${visit.raw}"`)
  })
  lines.push('')

  if (others.length > 0) {
    lines.push('OTHER AUDIO (kept in full — not counted as visits)')
    others.forEach((item, index) => lines.push(`${index + 1}. "${item.raw}"`))
    lines.push('')
  }

  lines.push('Generated on device from voice-recorded visits. No personal health data leaves this phone.')
  return lines.join('\n')
}

export default function App() {
  const [tab, setTab] = useState<'home' | 'log' | 'visits' | 'report'>('home')
  const [search, setSearch] = useState('')
  const [mode, setMode] = useState<'clip' | 'long'>('clip')
  const [transcript, setTranscript] = useState('')
  const [listening, setListening] = useState(false)
  const [parsed, setParsed] = useState<ParsedVisit | null>(null)
  const [typed, setTyped] = useState('')
  const [visits, setVisits] = useState<Visit[]>(loadVisits)
  const [sessionVisits, setSessionVisits] = useState<Visit[]>([])
  const [report, setReport] = useState<string | null>(null)
  const [synced, setSynced] = useState(false)
  const [notice, setNotice] = useState('')
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [transcribing, setTranscribing] = useState(false)
  const [clipFile, setClipFile] = useState<File | null>(null)
  const [clipTranscribing, setClipTranscribing] = useState(false)
  const [uploadText, setUploadText] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Visit | null>(null)
  const [symptomText, setSymptomText] = useState('')
  const [redFlagText, setRedFlagText] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const recognizer = useRef<{ stop: () => void } | null>(null)
  const transcriptRef = useRef('')
  const answerModeRef = useRef(false)
  const longSegmentsRef = useRef<string[]>([])
  const lastFinalIndexRef = useRef(-1)

  useEffect(() => {
    localStorage.setItem('asha-saathi-visits', JSON.stringify(visits))
  }, [visits])


  function setTranscriptValue(value: string) {
    transcriptRef.current = value
    setTranscript(value)
  }

  function clearReview() {
    setParsed(null)
    setTranscriptValue('')
  }

  function review(value: string, answeredFollowUp: boolean) {
    setTranscriptValue(value)
    const result = parseVisit(value)
    setParsed(answeredFollowUp ? { ...result, followUp: null } : result)
    if (result.kind === 'other') {
      setNotice('This audio does not look like a visit note. Its full transcript will be kept in the report as unclassified audio.')
    }
  }

  function makeVisit(record: ParsedVisit): Visit {
    return {
      kind: record.kind,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      raw: record.raw,
      patient: record.patient,
      symptoms: record.symptoms,
      duration: record.duration,
      pregnancy: record.pregnancy,
      vaccine: record.vaccine,
      medicines: record.medicines,
      nextVisit: record.nextVisit,
      redFlags: record.redFlags,
      danger: record.danger,
      dangerNotes: record.dangerNotes,
      createdAt: Date.now(),
      synced: false,
    }
  }

  function completeSession(items: Visit[]) {
    if (items.length === 0) return
    const visitCount = items.filter((item) => item.kind === 'visit').length
    setVisits((current) => [...items.filter((item) => item.kind === 'visit'), ...current])
    setSynced(false)
    setReport(buildReport(items))
    setSessionVisits([])
    clearReview()
    setTab('report')
    setNotice(`${visitCount} visit${visitCount === 1 ? '' : 's'} identified. Full transcript preserved in the report.`)
  }

  function processLongTranscript(text: string) {
    // A speaker-labelled dialogue is one visit, not a list of fragments.
    const segments = isConversation(text) ? [text.trim()] : splitIntoVisits(text)
    if (segments.length === 0) {
      setNotice('No speech found in that recording.')
      return
    }
    const items = segments.map((segment) => makeVisit(parseVisit(segment)))
    completeSession([...sessionVisits, ...items])
  }

  function startVoice(answerMode: boolean, continuous = false) {
    if (listening) return
    setNotice('')
    answerModeRef.current = answerMode
    if (continuous) {
      longSegmentsRef.current = []
      lastFinalIndexRef.current = -1
    }
    const base = answerMode ? transcriptRef.current + ' ' : ''
    setListening(true)

    const controller = listen(
      APP_LANGUAGE,
      (text, finals) => {
        setTranscriptValue(base + text)
        if (continuous && !answerModeRef.current) {
          for (const final of finals) {
            if (final.index > lastFinalIndexRef.current) {
              longSegmentsRef.current.push(final.text)
              lastFinalIndexRef.current = final.index
            }
          }
        }
      },
      () => {
        setListening(false)
        recognizer.current = null
        if (continuous && !answerModeRef.current) {
          const segments = longSegmentsRef.current
          processLongTranscript(segments.length > 0 ? segments.join('. ') : transcriptRef.current)
        } else {
          review(transcriptRef.current, answerModeRef.current)
        }
      },
      (message) => {
        setListening(false)
        recognizer.current = null
        setNotice(`Microphone: ${message}. Use the sample or text fallback below.`)
      },
      continuous,
    )

    if (!controller) {
      setListening(false)
      setNotice('Speech recognition is not supported in this browser. Use the sample, upload, or text fallback.')
      return
    }
    recognizer.current = controller
  }

  function stopVoice() {
    recognizer.current?.stop()
    setListening(false)
  }

  function useSample() {
    review(SAMPLE, false)
    setNotice('Short clip loaded. Add it to the session, or finish to generate a report.')
  }

  function useTyped() {
    if (!typed.trim()) return
    review(typed, false)
    setTyped('')
  }

  function readBack() {
    if (!parsed) return
    const summary = `${parsed.patient}. Symptoms: ${parsed.symptoms.join(', ')}. Duration: ${parsed.duration}.${parsed.danger ? ' Urgent referral needed.' : ''}`
    speak(summary, APP_LANGUAGE)
  }

  function askFollowUp() {
    if (!parsed?.followUp) return
    speak(parsed.followUp, APP_LANGUAGE)
    startVoice(true)
  }

  function addToSession() {
    if (!parsed) return
    const count = sessionVisits.length + 1
    setSessionVisits((current) => [makeVisit(parsed), ...current])
    clearReview()
    setNotice(`Clip ${count} added. Record the next short clip, or finish to generate a report.`)
    speak('Clip added.', APP_LANGUAGE)
  }

  async function transcribeAudio(file: File): Promise<string> {
    const { pipeline } = await import('@huggingface/transformers')
    const transcriber = await pipeline('automatic-speech-recognition', 'onnx-community/whisper-tiny') as unknown as (
      audio: string,
      options: { language: string },
    ) => Promise<unknown>
    const url = URL.createObjectURL(file)
    const output = await transcriber(url, { language: 'english' })
    URL.revokeObjectURL(url)
    return typeof output === 'string' ? output : String((output as { text?: string }).text ?? '')
  }

  async function transcribeClip() {
    if (!clipFile) return
    setClipTranscribing(true)
    setNotice('Loading the local speech model (one-time download)…')
    try {
      const text = await transcribeAudio(clipFile)
      review(text, false)
      setNotice('Short clip transcribed. Review it, then add it to the round.')
    } catch {
      setNotice('Local transcription is unavailable here. Type the short clip below instead.')
    } finally {
      setClipTranscribing(false)
    }
  }

  async function transcribeUpload() {
    if (!audioFile) return
    setTranscribing(true)
    setNotice('Loading the local speech model (one-time download)…')
    try {
      const text = await transcribeAudio(audioFile)
      setUploadText(text)
      if (text.trim()) processLongTranscript(text)
      else setNotice('No speech found. Type the transcript below instead.')
    } catch {
      setNotice('Local transcription is unavailable here. Type the recording’s transcript below instead.')
    } finally {
      setTranscribing(false)
    }
  }

  function runDemo() {
    setUploadText(DEMO_HINDI)
    processLongTranscript(DEMO_HINDI)
  }

  function startNewSession() {
    setSessionVisits([])
    setReport(null)
    setTab('log')
    setNotice('Ready for a new round.')
  }

  async function copyReport() {
    if (!report) return
    try {
      await navigator.clipboard.writeText(report)
      setNotice('Report copied to clipboard.')
    } catch {
      setNotice('Clipboard unavailable — use Download or Print instead.')
    }
  }

  function downloadReport() {
    if (!report) return
    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `asha-saathi-report-${new Date().toISOString().slice(0, 10)}.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  function startEdit(visit: Visit) {
    setEditingId(visit.id)
    setDraft({ ...visit })
    setSymptomText(visit.symptoms.join(', '))
    setRedFlagText(visit.redFlags.join(', '))
    setConfirmDeleteId(null)
  }

  function cancelEdit() {
    setEditingId(null)
    setDraft(null)
  }

  function saveEdit() {
    if (!draft || !editingId) return
    const updated: Visit = {
      ...draft,
      symptoms: symptomText.split(',').map((item) => item.trim()).filter(Boolean),
      redFlags: redFlagText.split(',').map((item) => item.trim()).filter(Boolean),
    }
    const next = visits.map((visit) => (visit.id === editingId ? updated : visit))
    setVisits(next)
    if (report) setReport(buildReport(next))
    cancelEdit()
    setNotice('Visit updated.' + (report ? ' Report regenerated.' : ''))
  }

  function deleteVisit(id: string) {
    const next = visits.filter((visit) => visit.id !== id)
    setVisits(next)
    if (report) setReport(buildReport(next))
    setConfirmDeleteId(null)
    if (editingId === id) cancelEdit()
    setNotice('Visit deleted.' + (report ? ' Report regenerated.' : ''))
  }

  function syncNow() {
    if (visits.length === 0) return
    setVisits((current) => current.map((visit) => ({ ...visit, synced: true })))
    setSynced(true)
    setNotice('All queued visits marked as synced (demo).')
  }

  const urgent = visits.filter((visit) => visit.danger).length
  const pending = visits.filter((visit) => !visit.synced).length
  const supported = speechSupported()
  const filteredVisits = visits.filter((visit) => (
    `${visit.patient} ${visit.symptoms.join(' ')} ${visit.raw}`.toLowerCase().includes(search.toLowerCase())
  ))
  const highRisk = visits.filter((visit) => visit.danger || visit.redFlags.length > 0).length
  const respiratory = visits.filter((visit) => visit.symptoms.some((symptom) => ['Cough', 'Cold', 'Breathing trouble'].includes(symptom))).length
  const respiratoryPct = visits.length > 0 ? Math.round((respiratory / visits.length) * 100) : 0
  const urgentPct = visits.length > 0 ? Math.round((urgent / visits.length) * 100) : 0

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <img className="brand-logo" src={LOGO} alt="ASHA Sathi" />
          <div className="brand-copy">
            <strong>ASHA Sathi</strong>
            <span>Voice-first visit log · Healthcare</span>
          </div>
        </div>
        <div className="topbar-right">
          <span className={`sync-pill ${synced ? 'ok' : ''}`}>{synced ? 'Synced' : 'Offline queue'}</span>
          <span className="avatar" aria-hidden="true">AS</span>
        </div>
      </header>

      {notice && <div className="notice" role="status">{notice}</div>}

      {tab === 'home' ? (
        <main className="home-layout">
          <section className="hero-card">
            <img className="hero-logo" src={LOGO} alt="ASHA Sathi" />
            <div className="hero-copy">
              <span className="eyebrow">Essential facility based care</span>
              <h1>Welcome, ASHA worker</h1>
              <p>Doorstep visits, now by voice. Speak naturally — the record is ready.</p>
              <div className="hero-actions">
                <button className="pink-button" onClick={() => setTab('log')}>Start a visit →</button>
                <button className="hero-demo" onClick={runDemo}>See demo report</button>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true"><span>💗</span><span>🌸</span></div>
          </section>

          <section className="search-row">
            <span aria-hidden="true">⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search beneficiary, symptoms or transcript…"
            />
          </section>

          <section className="stat-grid">
            <div className="stat-tile blue"><strong>{visits.length}</strong><span>Total visits</span></div>
            <div className="stat-tile teal"><strong>{visits.length - pending}</strong><span>Synced</span></div>
            <div className="stat-tile pink"><strong>{urgent}</strong><span>Urgent referrals</span></div>
            <div className="stat-tile brown"><strong>{highRisk}</strong><span>High risk</span></div>
            <div className="stat-tile orange"><strong>{pending}</strong><span>Pending sync</span></div>
            <div className="stat-tile purple"><strong>{sessionVisits.length}</strong><span>In this round</span></div>
          </section>

          <section className="quick-grid">
            <button className="quick-card" onClick={() => { setMode('clip'); setTab('log') }}>
              <span className="quick-icon">🎙</span><strong>Short clip</strong><small>One short voice note, one visit</small>
            </button>
            <button className="quick-card" onClick={() => { setMode('long'); setTab('log') }}>
              <span className="quick-icon">🎧</span><strong>Long session</strong><small>The whole round, one recording</small>
            </button>
            <button className="quick-card" onClick={() => setTab('report')}>
              <span className="quick-icon">📄</span><strong>Report</strong><small>{report ? 'Ready ✓' : 'Not generated'}</small>
            </button>
          </section>

          <section className="steps-grid">
            <div><span className="step-no">1</span><strong>Speak</strong><small>Record a short clip or a whole round — no typing.</small></div>
            <div><span className="step-no">2</span><strong>Review</strong><small>Check the structured record, medicines and red flags.</small></div>
            <div><span className="step-no">3</span><strong>Report</strong><small>Export a one-page PDF or a .txt visit log.</small></div>
          </section>

          <section className="panel home-panel">
            <div className="panel-head">
              <div><div className="eyebrow">Family folder</div><h2>Recent visits</h2></div>
              <button className="link-button" onClick={() => setTab('visits')}>View all →</button>
            </div>
            {filteredVisits.length === 0 ? (
              <p className="muted">No visits yet. Record one to add your first visit.</p>
            ) : (
              <div className="beneficiary-grid">
                {filteredVisits.map((visit) => (
                  <button className="beneficiary-card" key={visit.id} onClick={() => setTab('visits')}>
                    <span className="beneficiary-avatar" aria-hidden="true">👩</span>
                    <strong>{visit.patient}</strong>
                    <span className="muted">{visit.symptoms.join(', ') || 'Unclassified audio'}</span>
                    {visit.danger ? <span className="badge danger-badge">Urgent</span> : <span className="badge">Saved</span>}
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="chart-grid">
            <div className="chart-card">
              <div className="donut" style={{ background: `conic-gradient(#e91e63 ${respiratoryPct}%, #f6d9e4 0)` }}><span>{respiratoryPct}%</span></div>
              <div><strong>Respiratory</strong><span className="muted">{respiratory} of {visits.length} visits</span></div>
            </div>
            <div className="chart-card">
              <div className="donut" style={{ background: `conic-gradient(#7b1fa2 ${urgentPct}%, #f6d9e4 0)` }}><span>{urgentPct}%</span></div>
              <div><strong>Urgent referrals</strong><span className="muted">{urgent} of {visits.length} visits</span></div>
            </div>
          </section>
        </main>
      ) : tab === 'log' ? (
        <main className="log-layout">
          <section className="panel record-panel">
            <div className="eyebrow">Step 1 · Record</div>
            <h2>{mode === 'clip' ? 'One short clip. One visit.' : 'One long session. The whole round.'}</h2>
            <p className="muted">
              {mode === 'clip'
                ? 'She records a short voice note at each doorstep. The app turns it into the right record.'
                : 'She records the whole round in one go — live, or by uploading an audio file. The app splits it into visits and builds the report.'}
            </p>

            <div className="mode-switch" role="group" aria-label="Recording mode">
              <button className={mode === 'clip' ? 'active' : ''} onClick={() => setMode('clip')}>Short clip</button>
              <button className={mode === 'long' ? 'active' : ''} onClick={() => setMode('long')}>Long session</button>
            </div>

            {mode === 'clip' ? (
              <>
                <button
                  className={`mic-button ${listening ? 'listening' : ''}`}
                  onClick={() => (listening ? stopVoice() : startVoice(false))}
                >
                  <span className="mic-icon" aria-hidden="true">{listening ? '■' : '🎙'}</span>
                  {listening ? 'Stop & review' : 'Record short clip'}
                </button>
                {!supported && <p className="hint warn">This browser has no Web Speech API. Use the sample or text fallback so the demo still works.</p>}
                {(transcript || listening) && (
                  <div className="transcript">
                    <span className="label">Live transcript</span>
                    <p>{transcript || 'Listening…'}</p>
                  </div>
                )}
                <div className="fallback">
                  <button className="link-button" onClick={useSample}>Try a sample clip</button>
                  <details>
                    <summary>Can’t use the mic? Type the visit</summary>
                    <div className="typed-row">
                      <input
                        value={typed}
                        onChange={(event) => setTyped(event.target.value)}
                        onKeyDown={(event) => { if (event.key === 'Enter') useTyped() }}
                        placeholder="Ramlal ke bete ko do din se bukhar hai…"
                      />
                      <button onClick={useTyped}>Use text</button>
                    </div>
                  </details>
                </div>

                <div className="upload-block">
                  <span className="label">Or upload a short clip</span>
                  <input type="file" accept="audio/*" onChange={(event) => setClipFile(event.target.files?.[0] ?? null)} />
                  {clipFile && <p className="hint">{clipFile.name}</p>}
                  <button className="upload-button" onClick={transcribeClip} disabled={!clipFile || clipTranscribing}>
                    {clipTranscribing ? 'Transcribing… (model may download once)' : 'Transcribe clip'}
                  </button>
                </div>

                <div className="session-bar">
                  <strong>{sessionVisits.length} clip{sessionVisits.length === 1 ? '' : 's'} in this round</strong>
                  {sessionVisits.length > 0 && (
                    <ul className="session-list">
                      {sessionVisits.map((visit) => (
                        <li key={visit.id}>
                          <span>{visit.patient}</span>
                          <span className="muted">{visit.symptoms.join(', ') || 'Unclassified audio'}</span>
                          {visit.danger && <span className="badge danger-badge">Urgent</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="session-actions">
                    <button className="secondary small" onClick={() => setSessionVisits([])} disabled={sessionVisits.length === 0}>Clear</button>
                    <button className="primary small" onClick={() => completeSession(sessionVisits)} disabled={sessionVisits.length === 0}>Finish &amp; generate report</button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <button
                  className={`mic-button ${listening ? 'listening' : ''}`}
                  onClick={() => (listening ? stopVoice() : startVoice(false, true))}
                >
                  <span className="mic-icon" aria-hidden="true">{listening ? '■' : '🎙'}</span>
                  {listening ? 'Stop & process session' : 'Start long session'}
                </button>
                {listening && <p className="hint">Keep speaking. Pause between visits. Stop when the round is done.</p>}
                <button className="demo-button" onClick={runDemo}>▶ Demo Hindi long session</button>
                <p className="hint">Runs a ready sample ASHA conversation — one patient, medicines, red flags and a follow-up — no mic, no upload, no keys.</p>
                {!supported && <p className="hint warn">Live speech recognition is unavailable in this browser — use the demo, upload, or type option below.</p>}
                {(transcript || listening) && (
                  <div className="transcript">
                    <span className="label">Live transcript</span>
                    <p>{transcript || 'Listening…'}</p>
                  </div>
                )}

                <div className="upload-block">
                  <span className="label">Or upload a recording</span>
                  <input type="file" accept="audio/*" onChange={(event) => setAudioFile(event.target.files?.[0] ?? null)} />
                  {audioFile && <p className="hint">{audioFile.name}</p>}
                  <button className="upload-button" onClick={transcribeUpload} disabled={!audioFile || transcribing}>
                    {transcribing ? 'Transcribing… (model may download once)' : 'Transcribe & generate report'}
                  </button>
                  <div className="typed-block">
                    <span className="label">Or type a long transcript</span>
                    <textarea
                      value={uploadText}
                      onChange={(event) => setUploadText(event.target.value)}
                      placeholder="Type or paste the whole round. Separate visits with a full stop."
                      rows={5}
                    />
                    <button className="upload-button" onClick={() => processLongTranscript(uploadText)} disabled={!uploadText.trim()}>
                      Generate report from typed transcript
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>

          {mode === 'clip' && parsed && (
            <section className="panel review-panel">
              <div className="eyebrow">Step 2 · Review</div>
              <h2>Check the clip</h2>
              {parsed.kind === 'other' && <div className="notice">Not identified as a visit — full transcript will be kept in the report.</div>}

              <div className="field-grid">
                <div><span className="label">Patient</span><strong>{parsed.patient}</strong></div>
                <div><span className="label">Symptoms</span><strong>{parsed.symptoms.join(', ') || '—'}</strong></div>
                <div><span className="label">Duration</span><strong>{parsed.duration}</strong></div>
                <div><span className="label">Pregnancy</span><strong>{parsed.pregnancy}</strong></div>
                <div><span className="label">Vaccine</span><strong>{parsed.vaccine}</strong></div>
                <div><span className="label">Medicines</span><strong>{parsed.medicines}</strong></div>
                <div><span className="label">Next visit</span><strong>{parsed.nextVisit}</strong></div>
                {parsed.redFlags.length > 0 && (
                  <div><span className="label">Red flags to watch</span><strong>{parsed.redFlags.join(', ')}</strong></div>
                )}
              </div>

              {parsed.danger && <div className="danger">⚠ Urgent referral: {parsed.dangerNotes.join(', ')}</div>}

              {parsed.followUp && (
                <div className="followup">
                  <span className="label">Ask one more thing</span>
                  <p>{parsed.followUp}</p>
                  <button onClick={askFollowUp}>Ask &amp; answer by voice</button>
                </div>
              )}

              <div className="actions">
                <button className="secondary" onClick={readBack}>Read back</button>
                <button className="primary" onClick={addToSession}>Add clip to round</button>
              </div>
              <p className="raw">“{parsed.raw}”</p>
            </section>
          )}
        </main>
      ) : tab === 'report' ? (
        <main className="report-layout">
          <section className="panel report-panel">
            <div className="eyebrow">End of round</div>
            <h2>Daily visit report</h2>
            {report ? (
              <>
                <div className="report-actions">
                  <button onClick={copyReport}>Copy</button>
                  <button onClick={downloadReport}>Download .txt</button>
                  <button onClick={() => window.print()}>Print / Save as PDF</button>
                </div>
                <pre className="report-text">{report}</pre>
                <button className="link-button" onClick={startNewSession}>Start a new round</button>
              </>
            ) : (
              <>
                <p className="muted">No report yet. Record short clips and choose <strong>Finish &amp; generate report</strong>, or record / upload a long session.</p>
                <button className="primary" onClick={() => setTab('log')}>Go to recording</button>
              </>
            )}
          </section>
        </main>
      ) : (
        <main className="visits-layout">
          <section className="stats">
            <div className="stat"><strong>{visits.length}</strong><span>Visits logged</span></div>
            <div className="stat"><strong>{urgent}</strong><span>Urgent referrals</span></div>
            <div className="stat"><strong>{pending}</strong><span>Pending sync</span></div>
            <button className="sync-button" onClick={syncNow} disabled={pending === 0}>Sync now</button>
          </section>

          <section className="panel">
            <div className="eyebrow">Supervisor view</div>
            <h2>Visit timeline</h2>
            {visits.length === 0 ? (
              <p className="muted">No visits yet. Log one first.</p>
            ) : (
              <ul className="visit-list">
                {visits.map((visit) => (
                  <li key={visit.id}>
                    <div className="visit-head">
                      <strong>{visit.patient}</strong>
                      <span className="visit-time">{new Date(visit.createdAt).toLocaleString()}</span>
                    </div>
                    <p>{visit.symptoms.join(' · ') || 'Unclassified audio'} · {visit.duration}</p>
                    <p className="muted">{visit.pregnancy} · Vaccine: {visit.vaccine}</p>
                    <p className="muted">Medicines: {visit.medicines} · Next: {visit.nextVisit}</p>
                    {visit.redFlags.length > 0 && <p className="muted">Watch for: {visit.redFlags.join(', ')}</p>}
                    {visit.danger && <span className="badge danger-badge">Urgent referral · {visit.dangerNotes.join(', ')}</span>}
                    <span className={`badge ${visit.synced ? 'synced-badge' : ''}`}>{visit.synced ? 'Synced' : 'Queued offline'}</span>
                    <p className="raw">“{visit.raw}”</p>

                    <div className="visit-controls">
                      <button onClick={() => startEdit(visit)}>Edit</button>
                      <button className="danger-link" onClick={() => setConfirmDeleteId(visit.id)}>Delete</button>
                    </div>

                    {confirmDeleteId === visit.id && (
                      <div className="confirm-row">
                        <span>Delete this visit?</span>
                        <button onClick={() => deleteVisit(visit.id)}>Confirm delete</button>
                        <button onClick={() => setConfirmDeleteId(null)}>Cancel</button>
                      </div>
                    )}

                    {editingId === visit.id && draft && (
                      <div className="edit-form">
                        <div className="edit-grid">
                          <label>Patient<input value={draft.patient} onChange={(event) => setDraft({ ...draft, patient: event.target.value })} /></label>
                          <label>Duration<input value={draft.duration} onChange={(event) => setDraft({ ...draft, duration: event.target.value })} /></label>
                          <label>Symptoms (comma separated)<input value={symptomText} onChange={(event) => setSymptomText(event.target.value)} /></label>
                          <label>Pregnancy<input value={draft.pregnancy} onChange={(event) => setDraft({ ...draft, pregnancy: event.target.value })} /></label>
                          <label>Vaccine<input value={draft.vaccine} onChange={(event) => setDraft({ ...draft, vaccine: event.target.value })} /></label>
                          <label>Medicines<input value={draft.medicines} onChange={(event) => setDraft({ ...draft, medicines: event.target.value })} /></label>
                          <label>Next visit<input value={draft.nextVisit} onChange={(event) => setDraft({ ...draft, nextVisit: event.target.value })} /></label>
                          <label>Red flags (comma separated)<input value={redFlagText} onChange={(event) => setRedFlagText(event.target.value)} /></label>
                          <label className="wide">Transcript<textarea rows={4} value={draft.raw} onChange={(event) => setDraft({ ...draft, raw: event.target.value })} /></label>
                        </div>
                        <div className="edit-actions">
                          <button className="primary small" onClick={saveEdit}>Save changes</button>
                          <button className="secondary small" onClick={cancelEdit}>Cancel</button>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>
      )}

      <nav className="bottom-nav" aria-label="Sections">
        <button className={tab === 'home' ? 'active' : ''} onClick={() => setTab('home')}>
          <span className="nav-icon" aria-hidden="true">⌂</span>Home
        </button>
        <button className={tab === 'log' ? 'active' : ''} onClick={() => setTab('log')}>
          <span className="nav-icon" aria-hidden="true">🎙</span>Record
        </button>
        <button className={tab === 'visits' ? 'active' : ''} onClick={() => setTab('visits')}>
          <span className="nav-icon" aria-hidden="true">☰</span>Visits
        </button>
        <button className={tab === 'report' ? 'active' : ''} onClick={() => setTab('report')}>
          <span className="nav-icon" aria-hidden="true">▤</span>Report{report ? ' ✓' : ''}
        </button>
      </nav>
    </div>
  )
}
