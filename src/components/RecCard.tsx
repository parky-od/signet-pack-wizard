import type { Recommendation, FeedbackMap, FeedbackVote } from '../lib/types'
import ConfidenceBar from './ConfidenceBar'

interface Props {
  rec: Recommendation
  fbKey: string
  feedback: FeedbackMap
  onFeedback: (key: string, vote: FeedbackVote) => void
}

export default function RecCard({ rec, fbKey, feedback, onFeedback }: Props) {
  const isBest = rec.rank === 1
  const vote = feedback[fbKey] ?? null

  return (
    <div
      style={{
        background: '#fff',
        border: isBest ? '2px solid #d4a600' : '1px solid #ddd',
        borderRadius: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Best match banner */}
      {isBest && (
        <div
          style={{
            background: '#F5C200',
            padding: '4px 14px',
            fontSize: 10,
            fontWeight: 700,
            color: '#1c1c1c',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontFamily: "'Open Sans', sans-serif",
          }}
        >
          ★ Best Match
        </div>
      )}

      <div style={{ padding: isBest ? '0 14px 14px' : '14px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        {/* Rank badge + product name */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <span
            style={{
              background: isBest ? '#F5C200' : '#f5f5f5',
              color: '#1c1c1c',
              fontWeight: 700,
              fontSize: 11,
              borderRadius: 3,
              padding: '2px 7px',
              flexShrink: 0,
              fontFamily: "'Open Sans', sans-serif",
            }}
          >
            #{rec.rank}
          </span>
          <div>
            <p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: '#1c1c1c', lineHeight: 1.3, fontFamily: "'Open Sans', sans-serif" }}>
              {rec.productName}
            </p>
            <p
              style={{
                margin: '3px 0 0',
                fontSize: 11,
                color: '#666',
                fontFamily: 'ui-monospace, "Cascadia Code", Consolas, monospace',
                letterSpacing: '0.03em',
              }}
            >
              {rec.dimensions}
            </p>
          </div>
        </div>

        {/* Confidence */}
        <ConfidenceBar score={rec.confidenceScore} label="Match confidence" />

        {/* Eco badge */}
        {rec.ecoHighlight && (
          <span
            style={{
              display: 'inline-block',
              background: '#e0f4ef',
              color: '#0a4030',
              border: '1px solid #90d0be',
              fontSize: 11,
              fontWeight: 600,
              padding: '2px 8px',
              borderRadius: 3,
              fontFamily: "'Open Sans', sans-serif",
              alignSelf: 'flex-start',
            }}
          >
            ♻ {rec.ecoHighlight}
          </span>
        )}

        {/* Reasoning */}
        <p
          style={{
            margin: 0,
            fontSize: 12,
            color: '#555',
            lineHeight: 1.6,
            flex: 1,
            fontFamily: "'Open Sans', sans-serif",
          }}
        >
          {rec.reasoning}
        </p>

        {/* Protectives */}
        {rec.protectives && rec.protectives.length > 0 && (
          <div
            style={{
              background: '#f9f9f9',
              border: '1px solid #eee',
              borderRadius: 2,
              padding: '8px 10px',
            }}
          >
            <p
              style={{
                margin: '0 0 5px',
                fontSize: 11,
                fontWeight: 700,
                color: '#1c1c1c',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                fontFamily: "'Open Sans', sans-serif",
              }}
            >
              Also Recommend
            </p>
            {rec.protectives.map((p, i) => (
              <p
                key={i}
                style={{
                  margin: '2px 0',
                  fontSize: 11,
                  color: '#555',
                  lineHeight: 1.5,
                  fontFamily: "'Open Sans', sans-serif",
                }}
              >
                <span style={{ fontWeight: 700 }}>{p.type}:</span> {p.reason}
              </p>
            ))}
          </div>
        )}

        {/* Actions */}
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 2 }}>
          <button
            style={{
              flex: 1,
              background: '#F5C200',
              border: '1px solid #d4a600',
              borderRadius: 2,
              padding: '7px 10px',
              fontWeight: 700,
              fontSize: 12,
              color: '#1c1c1c',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              cursor: 'pointer',
              fontFamily: "'Open Sans', sans-serif",
            }}
          >
            Add to Cart
          </button>
          <button
            style={{
              background: '#fff',
              border: '1px solid #ddd',
              borderRadius: 2,
              padding: '7px 10px',
              fontSize: 12,
              color: '#444',
              cursor: 'pointer',
              fontFamily: "'Open Sans', sans-serif",
              whiteSpace: 'nowrap',
            }}
          >
            Add to List
          </button>
          <button
            onClick={() => onFeedback(fbKey, vote === 'up' ? null : 'up')}
            title="Good recommendation"
            style={{
              background: vote === 'up' ? '#eaf6ea' : '#fff',
              border: `1px solid ${vote === 'up' ? '#2d7d2d' : '#ddd'}`,
              borderRadius: 2,
              padding: '6px 9px',
              fontSize: 14,
              cursor: 'pointer',
              color: vote === 'up' ? '#1a4d1a' : '#666',
              lineHeight: 1,
            }}
          >
            ↑
          </button>
          <button
            onClick={() => onFeedback(fbKey, vote === 'down' ? null : 'down')}
            title="Poor recommendation"
            style={{
              background: vote === 'down' ? '#fdecea' : '#fff',
              border: `1px solid ${vote === 'down' ? '#cc0000' : '#ddd'}`,
              borderRadius: 2,
              padding: '6px 9px',
              fontSize: 14,
              cursor: 'pointer',
              color: vote === 'down' ? '#8b0000' : '#666',
              lineHeight: 1,
            }}
          >
            ↓
          </button>
        </div>
      </div>
    </div>
  )
}
