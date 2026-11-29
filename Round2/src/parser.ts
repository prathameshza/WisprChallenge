export type ParsedVisit = {
  kind: 'visit' | 'other'
  patient: string
  symptoms: string[]
  duration: string
  pregnancy: string
  vaccine: string
  medicines: string
  nextVisit: string
  redFlags: string[]
  danger: boolean
  dangerNotes: string[]
  followUp: string | null
  raw: string
}

type SymptomRule = {
  id: string
  label: string
  pattern: RegExp
}

const SYMPTOMS: SymptomRule[] = [
  { id: 'fever', label: 'Fever', pattern: /bukhar|bu-khar|बुखार|ज्वर|fever|temperature/i },
  { id: 'cough', label: 'Cough', pattern: /khasi|खाँसी|खांसी|खासी|कफ|cough/i },
  { id: 'weight', label: 'Not gaining weight', pattern: /weight\s*nahi\s*badha|weight\s*not\s*gain|not\s*gaining\s*weight|वजन\s*नहीं\s*बढ़|कमजोर/i },
  { id: 'bleeding', label: 'Bleeding', pattern: /bleeding|रक्तस्राव|खून|khoon/i },
  { id: 'breathing', label: 'Breathing trouble', pattern: /sans\s*(mein|ki)?\s*takleef|सांस|breath|dyspnoea/i },
  { id: 'stomach', label: 'Stomach pain', pattern: /pet\s*dard|पेट\s*दर्द|stomach\s*pain/i },
  { id: 'cold', label: 'Cold', pattern: /जुकाम|जुखाम|zukam|रुघा|common\s*cold/i },
  { id: 'fatigue', label: 'Fatigue', pattern: /थकान|थका|थक|Tired|fatigue|weakness/i },
]

// Anything that signals this audio is actually about a health visit.
const HEALTH_CONTEXT = /(?:fever|bukhar|बुखार|ज्वर|khasi|खाँसी|खांसी|खासी|कफ|cough|weight|वजन|bleeding|रक्तस्राव|खून|khoon|breath|सांस|stomach|pet\s*dard|पेट|pregnan|गर्भवती|vaccine|टीका|doctor|डॉक्टर|clinic|क्लिनिक|hospital|अस्पताल|medicine|दवा|औषधि|patient|मरीज़|child|बच्चा|बेटा|बेटी|checkup|check-up|दर्द|पीड़ा|pain|बीमार|sick|जुकाम|जुखाम|थकान|सूजन|चक्कर|लक्षण|सिम्प्टम)/i

const HEALTH_ACTION = /(?:दवा|औषधि|medicine|डॉक्टर|doctor|क्लिनिक|clinic|अस्पताल|hospital|टीका|वैक्सीन|vaccine|गर्भवती|pregnant|बच्चा|child|बेटा|बेटी|लेते\s*रहना|गोलियाँ|tablet)/i

const NUMBER_WORDS: Record<string, string> = {
  ek: '1', एक: '1',
  do: '2', दो: '2',
  teen: '3', तीन: '3',
  char: '4', चार: '4',
  paanch: '5', पाँच: '5',
}

const DURATION_PATTERN = /(\d+|ek|do|teen|char|paanch|एक|दो|तीन|चार|पाँच)\s*(din|दिन|day|days|hafte|week|महीने|mahine|month)/i

function findDuration(text: string): { label: string; days: number } | null {
  const match = text.match(DURATION_PATTERN)
  if (!match) return null
  const rawNumber = match[1].toLowerCase()
  const value = NUMBER_WORDS[rawNumber] ?? rawNumber
  const unit = match[2].toLowerCase()
  const days = unit.includes('hafte') || unit.includes('week') ? Number(value) * 7
    : unit.includes('mahine') || unit.includes('month') ? Number(value) * 30
      : Number(value)
  return { label: match[0], days }
}

// A dialogue with speaker labels is one visit/conversation, not many fragments.
export function isConversation(text: string): boolean {
  return /^[^\n:]{2,40}:/m.test(text)
}

function findConversationPatient(text: string): string {
  const labelled = text.match(/(?:गर्भवती\s*(?:महिला)?|मरीज़|मरीज|patient|बच्चा)\s*\(([^)]+)\)/i)
  if (labelled) return labelled[1]
  const beneficiaryLine = text.split('\n').find((line) => /^(?:गर्भवती|मरीज़|मरीज|patient|बच्चा|रीना)/i.test(line) && line.includes(':'))
  if (beneficiaryLine) return beneficiaryLine.split(':')[0].trim().split(/\s+/).pop() ?? 'Unspecified'
  return 'Unspecified'
}

function findPatient(text: string): string {
  if (isConversation(text)) return findConversationPatient(text)
  const relation = text.match(/^([^\s,]+(?:\s+[^\s,]+){0,2})\s+(?:ke|ki|ka|के|की|का)\s+(?:bete|beti|beta|बेटे|बेटी)/i)
  if (relation) return relation[1].split(/\s+/).pop() ?? relation[1]
  const englishRelation = text.match(/^([A-Za-z]+)(?:'s)?\s+(?:son|daughter|child)\b/i)
  if (englishRelation) return englishRelation[1]
  const named = text.match(/^(?:मरीज़|मरीज|patient|child|बच्चा)\s*:?\s*([^\s,]+)/i)
  if (named) return named[1]
  return 'Unspecified'
}

function findMedicines(text: string): string {
  if (!/(?:आयरन|iron|कैल्शियम|calcium|गोलियाँ|गोलि|दवा|औषधि|medicine|tablet)/i.test(text)) return 'Not mentioned'
  if (/आयरन/i.test(text) && /कैल्शियम/i.test(text)) return 'Iron & calcium tablets, daily after food'
  if (/दवा|औषधि|medicine/i.test(text)) return 'Medicines discussed'
  return 'Tablets discussed'
}

function findNextVisit(text: string): string {
  const day = text.match(/(सोमवार|मंगलवार|बुधवार|गुरुवार|शुक्रवार|शनिवार|रविवार|monday|tuesday|wednesday|thursday|friday)/i)?.[0] ?? ''
  const time = text.match(/(\d+)\s*बजे/)?.[0] ?? ''
  const place = /आंगनवाड़ी|anganwadi/i.test(text) ? 'Anganwadi' : /क्लिनिक|clinic/i.test(text) ? 'Clinic' : ''
  const card = /MCP|जच्चा|कार्ड/i.test(text) ? ' · bring MCP card' : ''
  const parts = [day, time, place].filter(Boolean)
  return parts.length > 0 ? `${parts.join(', ')}${card}` : 'Not mentioned'
}

function findRedFlags(text: string): string[] {
  const flags: string[] = []
  if (/सूजन|सुझन|swelling|edema/i.test(text)) flags.push('Swelling of feet or face')
  if (/चक्कर|chakkar|dizziness|giddiness/i.test(text)) flags.push('Dizziness')
  if (/रक्तस्राव|bleeding|खून/i.test(text)) flags.push('Bleeding')
  return flags
}

export function parseVisit(rawText: string): ParsedVisit {
  const raw = rawText.trim()
  const lower = raw.toLowerCase()
  const conversation = isConversation(raw)

  const symptoms = SYMPTOMS.filter((rule) => rule.pattern.test(raw) || rule.pattern.test(lower))
    .map((rule) => rule.label)

  const duration = findDuration(raw)
  const patient = findPatient(raw)

  let score = 0
  if (symptoms.length > 0) score += 1
  if (symptoms.length >= 2) score += 1
  if (HEALTH_CONTEXT.test(raw)) score += 1
  if (patient !== 'Unspecified') score += 1
  if (duration) score += 1
  if (HEALTH_ACTION.test(raw)) score += 1
  if (raw.length >= 30) score += 1
  const kind: 'visit' | 'other' = conversation || score >= 3 ? 'visit' : 'other'

  const dangerNotes: string[] = []
  if (symptoms.includes('Fever') && duration && duration.days >= 2) {
    dangerNotes.push(`Fever for ${duration.label}`)
  }
  if (symptoms.includes('Not gaining weight')) dangerNotes.push('Not gaining weight')
  if (symptoms.includes('Bleeding')) dangerNotes.push('Bleeding')
  if (symptoms.includes('Breathing trouble')) dangerNotes.push('Breathing trouble')

  const pregnant = /garbhavati|pregnant|गर्भवती|pet\s*mein|पेट\s*में/i.test(raw)
  const vaccineMissed = /vaccine\s*nahi|टीका\s*नहीं|missed\s*vaccine/i.test(raw)
  const vaccineDiscussed = /teeka|vaccine|टीका|टीकाकरण|vaccination/i.test(raw)
  const redFlags = findRedFlags(raw)

  let followUp: string | null = null
  if (kind === 'visit' && !conversation) {
    if (!symptoms.includes('Cough')) followUp = 'Any cough?'
    else if (!symptoms.includes('Not gaining weight')) followUp = 'Is the child gaining weight?'
    else if (!symptoms.includes('Breathing trouble')) followUp = 'Any trouble breathing?'
  }

  return {
    kind,
    patient,
    symptoms: symptoms.length > 0 ? symptoms : kind === 'visit' ? ['General check-up'] : [],
    duration: duration ? duration.label : 'Not stated',
    pregnancy: pregnant ? 'Pregnant' : 'Not mentioned',
    vaccine: vaccineMissed ? 'Missed' : vaccineDiscussed ? 'Discussed' : 'Not mentioned',
    medicines: findMedicines(raw),
    nextVisit: findNextVisit(raw),
    redFlags,
    danger: dangerNotes.length > 0,
    dangerNotes,
    followUp,
    raw,
  }
}
