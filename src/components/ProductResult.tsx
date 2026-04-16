import type { ProductResult as ProductResultType, FeedbackMap, FeedbackVote } from '../lib/types'
import ConfidenceBar from './ConfidenceBar'
import { fragTag, flexTag, weightTag } from './Tag'
import RecCard from './RecCard'

interface Props {
  result: ProductResultType
  feedback: FeedbackMap
  onFeedback: (key: string, vote: FeedbackVote) => void
}

const FONT = "'Open Sans', sans-serif"

export default function ProductResult({ result, feedback, onFeedback }: Props) {
  const p = result.inferredProduct

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* ── Product Analysis card ──────────────────────────────────────────── */}
      <div style={{ background: '#fff', border: '1px solid #ddd', borderRadius: 2, overflow: 'hidden' }}>
        <div
          style={{
            background: '#1c1c1c',
            padding: '8px 14px',
            fontSize: 11,
            fontWeight: 700,
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            fontFamily: FONT,
          }}
        >
          Product Analysis
        </div>
        <div style={{ padding: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
            <div>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: '#1c1c1c', fontFamily: FONT }}>
                {p.name}
              </p>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: '#666', fontFamily: FONT }}>
                {p.category}
                {p.estimatedDimensions &&
                  ` · est. ${p.estimatedDimensions.l} × ${p.estimatedDimensions.w} × ${p.estimatedDimensions.h} mm`}
              </p>
              {p.dimensionBasis && (
                <p style={{ margin: '2px 0 0', fontSize: 11, color: '#888', fontStyle: 'italic', fontFamily: FONT }}>
                  {p.dimensionBasis}
                </p>
              )}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'flex-end', flexShrink: 0 }}>
              {fragTag(p.fragility)}
              {flexTag(p.flexibility)}
              {weightTag(p.weight)}
            </div>
          </div>

          <ConfidenceBar score={result.overallConfidence} label="Analysis confidence" />

          {p.notes && (
            <p style={{ margin: '10px 0 0', fontSize: 12, color: '#555', lineHeight: 1.6, fontFamily: FONT }}>
              {p.notes}
            </p>
          )}
        </div>
      </div>

      {/* ── Clarifying questions (low confidence) ─────────────────────────── */}
      {result.needsClarification && result.clarifyingQuestions?.length > 0 && (
        <div
          style={{
            background: '#fffbf0',
            border: '1px solid #f5c87a',
            borderRadius: 2,
            padding: '12px 14px',
          }}
        >
          <p style={{ margin: '0 0 10px', fontWeight: 700, fontSize: 13, color: '#c05c00', fontFamily: FONT }}>
            ⚠ Low confidence — answering these will improve accuracy
          </p>
          {result.clarifyingQuestions.map(q => (
            <div key={q.id} style={{ marginBottom: 10 }}>
              <p style={{ margin: '0 0 6px', fontSize: 13, fontFamily: FONT }}>{q.question}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {q.options?.map(opt => (
                  <button
                    key={opt}
                    style={{
                      background: '#fff',
                      border: '1px solid #d4a600',
                      borderRadius: 2,
                      padding: '4px 12px',
                      fontSize: 12,
                      color: '#1c1c1c',
                      cursor: 'pointer',
                      fontFamily: FONT,
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Recommendations grid ───────────────────────────────────────────── */}
      <div>
        <p
          style={{
            margin: '0 0 10px',
            fontSize: 11,
            color: '#888',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            fontFamily: FONT,
          }}
        >
          Top Packaging Recommendations
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 12,
          }}
        >
          {result.recommendations?.map(rec => {
            const fbKey = `${result.url}__${rec.catalogId}`
            return (
              <RecCard
                key={rec.catalogId}
                rec={rec}
                fbKey={fbKey}
                feedback={feedback}
                onFeedback={onFeedback}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
