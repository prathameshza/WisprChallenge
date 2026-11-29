type Recognition = {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }> }) => void) | null
  onerror: ((event: { error?: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type RecognitionConstructor = new () => Recognition

function getRecognitionConstructor(): RecognitionConstructor | null {
  if (typeof window === 'undefined') return null
  const scope = window as unknown as {
    SpeechRecognition?: RecognitionConstructor
    webkitSpeechRecognition?: RecognitionConstructor
  }
  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition ?? null
}

export function speechSupported(): boolean {
  return getRecognitionConstructor() !== null
}

export function listen(
  lang: string,
  onTranscript: (text: string, finals: Array<{ index: number; text: string }>) => void,
  onEnd: () => void,
  onError: (message: string) => void,
  continuous = false,
): { stop: () => void } | null {
  const RecognitionCtor = getRecognitionConstructor()
  if (!RecognitionCtor) return null

  const recognition = new RecognitionCtor()
  recognition.lang = lang
  recognition.continuous = continuous
  recognition.interimResults = true

  recognition.onresult = (event) => {
    let text = ''
    const finals: Array<{ index: number; text: string }> = []
    for (let i = 0; i < event.results.length; i += 1) {
      const piece = event.results[i][0].transcript
      text += piece
      // Chrome keeps re-emitting the same result while it grows. Only report
      // results that are already final, with their stable index, so callers
      // can commit each spoken chunk exactly once.
      if (event.results[i].isFinal && piece.trim()) finals.push({ index: i, text: piece.trim() })
    }
    onTranscript(text.trim(), finals)
  }
  recognition.onerror = (event) => onError(event.error || 'Microphone error')
  recognition.onend = () => onEnd()

  try {
    recognition.start()
  } catch {
    onError('Could not start the microphone')
  }

  return {
    stop: () => {
      try {
        recognition.stop()
      } catch {
        // Already stopped.
      }
    },
  }
}

export function speak(text: string, lang: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = lang
  utterance.rate = 0.95
  window.speechSynthesis.speak(utterance)
}
