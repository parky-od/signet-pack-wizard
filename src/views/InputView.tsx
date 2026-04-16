import { useState } from 'react'
import Tag from '../components/Tag'

interface Props {
  urls: string[]
  descs: Record<number, string>
  setUrl: (i: number, v: string) => void
  setDesc: (i: number, v: string) => void
  addUrl: () => void
  removeUrl: (i: number) => void
  onAnalyse: () => void
  error: string
  runsRemaining: number
}

const FONT = "'Open Sans', sans-serif"

const btn = {
  base: {
    border: 'none',
    cursor: 'pointer',
    fontFamily: FONT,
  } as React.CSSProperties,
}

export default function InputView({
  urls,
  descs,
  setUrl,
  setDesc,
  addUrl,
  removeUrl,
  onAnalyse,
  error,
  runsRemaining,
}: Props) {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({})
  const valid = urls.some(u => u.trim())

  function toggleExpand(i: number) {
    setExpanded(prev => ({ ...prev, [i]: !prev[i] }))
  }

  return (
    <div style={{ padding: '24px 0' }}>

      {/* ── Heading ─────────────────────────────────────────────────────────── */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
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
            Packaging Recommender
          </h2>
          <Tag label="Live" color="green" />
        </div>
        <p style={{ margin: 0, fontSize: 14, color: '#555', lineHeight: 1.6, fontFamily: FONT }}>
          Enter up to 10 product page URLs. Our AI will scrape each page, analyse the product,
          and match it to the right packaging from the Signet catalog — including protective
          materials where needed.
        </p>
      </div>

      {/* ── Scraping notice ─────────────────────────────────────────────────── */}
      <div
        style={{
          background: '#f0f7f0',
          border: '1px solid #b8ddb8',
          borderRadius: 2,
          padding: '7px 12px',
          marginBottom: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: 12,
          color: '#1a4d1a',
          fontFamily: FONT,
        }}
      >
        <span style={{ fontWeight: 700, flexShrink: 0 }}>✓</span>
        Live scraping enabled — AI reads actual product page content before recommending.
      </div>

      {/* ── URL rows ────────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 10 }}>
        {urls.map((url, i) => (
          <div
            key={i}
            style={{
              background: '#fff',
              border: '1px solid #ddd',
              borderRadius: 2,
              padding: '10px 12px',
            }}
          >
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span
                style={{
                  fontSize: 12,
                  color: '#999',
                  minWidth: 18,
                  textAlign: 'right',
                  fontFamily: FONT,
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </span>
              <input
                type="url"
                placeholder="https://yourstore.com/products/item-name"
                value={url}
                onChange={e => setUrl(i, e.target.value)}
                style={{
                  flex: 1,
                  fontSize: 14,
                  border: '1px solid #ddd',
                  borderRadius: 2,
                  padding: '6px 10px',
                  fontFamily: FONT,
                  color: '#1c1c1c',
                  outline: 'none',
                }}
              />
              <button
                onClick={() => toggleExpand(i)}
                style={{
                  ...btn.base,
                  fontSize: 11,
                  padding: '4px 10px',
                  background: '#f5f5f5',
                  border: '1px solid #ddd',
                  borderRadius: 2,
                  color: '#555',
                  whiteSpace: 'nowrap',
                }}
              >
                {expanded[i] ? '− desc' : '+ desc'}
              </button>
              {urls.length > 1 && (
                <button
                  onClick={() => removeUrl(i)}
                  style={{
                    ...btn.base,
                    fontSize: 13,
                    padding: '4px 8px',
                    background: 'transparent',
                    border: '1px solid #ddd',
                    borderRadius: 2,
                    color: '#999',
                  }}
                >
                  ✕
                </button>
              )}
            </div>
            {expanded[i] && (
              <textarea
                placeholder="Optional: describe the product — material, approximate size, fragility, weight…"
                value={descs[i] ?? ''}
                onChange={e => setDesc(i, e.target.value)}
                rows={2}
                style={{
                  width: '100%',
                  marginTop: 8,
                  fontSize: 13,
                  resize: 'none',
                  boxSizing: 'border-box',
                  border: '1px solid #ddd',
                  borderRadius: 2,
                  padding: '6px 10px',
                  fontFamily: FONT,
                  color: '#1c1c1c',
                  outline: 'none',
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* ── Add URL button ───────────────────────────────────────────────────── */}
      {urls.length < 10 && (
        <button
          onClick={addUrl}
          style={{
            ...btn.base,
            fontSize: 13,
            marginBottom: 20,
            background: 'transparent',
            padding: '4px 0',
            color: '#1c1c1c',
            fontWeight: 600,
            display: 'block',
          }}
        >
          + Add another URL ({urls.length}/10)
        </button>
      )}

      {/* ── Error ───────────────────────────────────────────────────────────── */}
      {error && (
        <p style={{ color: '#cc0000', fontSize: 13, marginBottom: 10, fontFamily: FONT }}>
          {error}
        </p>
      )}

      {/* ── CTA row ─────────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <button
          onClick={onAnalyse}
          disabled={!valid}
          style={{
            ...btn.base,
            padding: '10px 28px',
            background: valid ? '#F5C200' : '#f5f5f5',
            border: `1px solid ${valid ? '#d4a600' : '#ddd'}`,
            borderRadius: 2,
            fontWeight: 700,
            fontSize: 14,
            color: valid ? '#1c1c1c' : '#aaa',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            cursor: valid ? 'pointer' : 'not-allowed',
          }}
        >
          Analyse Packaging →
        </button>
        <span style={{ fontSize: 12, color: '#888', fontFamily: FONT }}>
          <strong style={{ color: runsRemaining > 0 ? '#2d7d2d' : '#cc0000' }}>{runsRemaining}</strong> of 3 runs
          remaining this week
        </span>
      </div>
    </div>
  )
}
