import { useState } from 'react'
import Header from './components/Header'
import InputView from './views/InputView'
import ProcessingView from './views/ProcessingView'
import ResultsView from './views/ResultsView'
import { getPackagingRecommendations } from './lib/ai'
import type { Phase, FeedbackMap, FeedbackVote, ProductResult } from './lib/types'

// Static usage counter — wire to auth layer later
const RUNS_REMAINING = 3

export default function App() {
  // ── Input state ───────────────────────────────────────────────────────────
  const [urls, setUrls] = useState<string[]>([''])
  const [descs, setDescs] = useState<Record<number, string>>({})

  // ── App phase ─────────────────────────────────────────────────────────────
  const [phase, setPhase] = useState<Phase>('input')

  // ── Processing state ──────────────────────────────────────────────────────
  const [completedSteps, setCompletedSteps] = useState<string[]>([])

  // ── Results state ─────────────────────────────────────────────────────────
  const [results, setResults] = useState<ProductResult[] | null>(null)
  const [feedback, setFeedback] = useState<FeedbackMap>({})
  const [error, setError] = useState('')

  // ── URL list helpers ──────────────────────────────────────────────────────
  const setUrl = (i: number, v: string) =>
    setUrls(prev => { const a = [...prev]; a[i] = v; return a })
  const setDesc = (i: number, v: string) =>
    setDescs(prev => ({ ...prev, [i]: v }))
  const addUrl = () => {
    if (urls.length < 10) setUrls(prev => [...prev, ''])
  }
  const removeUrl = (i: number) =>
    setUrls(prev => prev.filter((_, j) => j !== i))

  // ── Feedback helper ───────────────────────────────────────────────────────
  const onFeedback = (key: string, vote: FeedbackVote) =>
    setFeedback(prev => ({ ...prev, [key]: vote }))

  // ── Reset ─────────────────────────────────────────────────────────────────
  const onReset = () => {
    setPhase('input')
    setResults(null)
    setCompletedSteps([])
    setError('')
  }

  // ── Analyse ───────────────────────────────────────────────────────────────
  const analyse = async () => {
    const validUrls = urls.filter(u => u.trim())
    if (!validUrls.length) return

    setPhase('processing')
    setCompletedSteps([])
    setError('')

    try {
      const response = await getPackagingRecommendations(
        validUrls,
        descs,
        step => setCompletedSteps(prev => [...prev, step]),
      )
      setResults(response.products)
      setPhase('results')
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Something went wrong — please try again.'
      setError(msg)
      setPhase('input')
    }
  }

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#efefef' }}>
      <Header />

      <main style={{ flex: 1 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 20px' }}>

          {/* White content card */}
          <div
            style={{
              background: '#fff',
              border: '1px solid #ddd',
              borderRadius: 2,
              marginTop: 20,
              marginBottom: 20,
              overflow: 'hidden',
            }}
          >
            {phase === 'processing' && (
              <ProcessingView completedSteps={completedSteps} />
            )}
            {phase === 'results' && results && (
              <div style={{ padding: '0 24px 24px' }}>
                <ResultsView
                  results={results}
                  feedback={feedback}
                  onFeedback={onFeedback}
                  onReset={onReset}
                />
              </div>
            )}
            {phase === 'input' && (
              <div style={{ padding: '0 24px 24px' }}>
                <InputView
                  urls={urls}
                  descs={descs}
                  setUrl={setUrl}
                  setDesc={setDesc}
                  addUrl={addUrl}
                  removeUrl={removeUrl}
                  onAnalyse={analyse}
                  error={error}
                  runsRemaining={RUNS_REMAINING}
                />
              </div>
            )}
          </div>

        </div>
      </main>

      <footer
        style={{
          background: '#1c1c1c',
          borderTop: '3px solid #F5C200',
          padding: '12px 24px',
          fontSize: 11,
          color: '#888',
          textAlign: 'center',
          fontFamily: "'Open Sans', sans-serif",
        }}
      >
        © Signet Packaging Recommender · POC build · Registered customers only
      </footer>
    </div>
  )
}
