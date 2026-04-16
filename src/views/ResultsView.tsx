import { useState } from 'react'
import type { ProductResult, FeedbackMap, FeedbackVote } from '../lib/types'
import ProductResultComponent from '../components/ProductResult'

interface Props {
  results: ProductResult[]
  feedback: FeedbackMap
  onFeedback: (key: string, vote: FeedbackVote) => void
  onReset: () => void
}

const FONT = "'Open Sans', sans-serif"

export default function ResultsView({ results, feedback, onFeedback, onReset }: Props) {
  const [activeIdx, setActiveIdx] = useState(0)
  const cur = results[activeIdx]

  // Derive a short tab label from the inferred product name or URL
  function tabLabel(result: ProductResult, idx: number) {
    const name = result.inferredProduct?.name
    if (name && name.length <= 24) return name
    // Fall back to last URL path segment, max 20 chars
    try {
      const slug = new URL(result.url).pathname.split('/').filter(Boolean).pop() ?? ''
      const readable = slug.replace(/-/g, ' ')
      return readable.length > 0 ? readable.slice(0, 22) : `Product ${idx + 1}`
    } catch {
      return `Product ${idx + 1}`
    }
  }

  return (
    <div style={{ padding: '24px 0' }}>

      {/* ── Header row ──────────────────────────────────────────────────────── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 20,
          gap: 12,
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: 20,
            fontWeight: 700,
            color: '#1c1c1c',
            fontFamily: FONT,
            letterSpacing: '-0.3px',
          }}
        >
          Packaging Recommendations
        </h2>
        <button
          onClick={onReset}
          style={{
            background: '#fff',
            border: '1px solid #ddd',
            borderRadius: 2,
            padding: '7px 14px',
            fontSize: 13,
            color: '#1c1c1c',
            cursor: 'pointer',
            fontFamily: FONT,
            fontWeight: 600,
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          ← New Analysis
        </button>
      </div>

      {/* ── Product tabs (only for multi-URL runs) ──────────────────────────── */}
      {results.length > 1 && (
        <div
          style={{
            display: 'flex',
            borderBottom: '2px solid #F5C200',
            marginBottom: 20,
            overflowX: 'auto',
          }}
        >
          {results.map((r, i) => {
            const active = activeIdx === i
            return (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                style={{
                  background: active ? '#F5C200' : '#fff',
                  border: 'none',
                  borderTop: active ? '2px solid #d4a600' : '2px solid transparent',
                  borderLeft: active ? '2px solid #d4a600' : '1px solid #eee',
                  borderRight: active ? '2px solid #d4a600' : '1px solid #eee',
                  padding: '8px 18px',
                  fontSize: 12,
                  fontWeight: active ? 700 : 500,
                  color: active ? '#1c1c1c' : '#666',
                  cursor: 'pointer',
                  fontFamily: FONT,
                  letterSpacing: active ? '0.01em' : 0,
                  whiteSpace: 'nowrap',
                  marginBottom: -2,
                  transition: 'background 0.15s',
                }}
              >
                {tabLabel(r, i)}
              </button>
            )
          })}
        </div>
      )}

      {/* ── Active product result ───────────────────────────────────────────── */}
      {cur && (
        <ProductResultComponent result={cur} feedback={feedback} onFeedback={onFeedback} />
      )}
    </div>
  )
}
