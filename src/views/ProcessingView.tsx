import { PROCESSING_STEPS } from '../lib/ai'

interface Props {
  completedSteps: string[]
}

const FONT = "'Open Sans', sans-serif"

export default function ProcessingView({ completedSteps }: Props) {
  const progress = Math.round((completedSteps.length / PROCESSING_STEPS.length) * 100)

  return (
    <div style={{ padding: '0' }}>

      {/* ── Black header strip with spinner ─────────────────────────────────── */}
      <div
        style={{
          background: '#1c1c1c',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <style>{`
          @keyframes signet-spin { to { transform: rotate(360deg); } }
        `}</style>
        <div
          style={{
            width: 26,
            height: 26,
            borderRadius: '50%',
            border: '2.5px solid rgba(245,194,0,0.3)',
            borderTopColor: '#F5C200',
            animation: 'signet-spin 0.75s linear infinite',
            flexShrink: 0,
          }}
        />
        <div>
          <p
            style={{
              margin: 0,
              fontWeight: 700,
              fontSize: 15,
              color: '#fff',
              fontFamily: FONT,
            }}
          >
            Analysing your products…
          </p>
          <p style={{ margin: '2px 0 0', fontSize: 12, color: '#888', fontFamily: FONT }}>
            This usually takes 5–15 seconds
          </p>
        </div>
      </div>

      {/* ── Yellow progress bar ─────────────────────────────────────────────── */}
      <div style={{ height: 5, background: '#f5f5f5' }}>
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: '#F5C200',
            transition: 'width 0.5s ease',
          }}
        />
      </div>

      {/* ── Step checklist ──────────────────────────────────────────────────── */}
      <div style={{ padding: '20px 24px' }}>
        {PROCESSING_STEPS.map((step, i) => {
          const done = completedSteps.includes(step)
          const isNext = !done && completedSteps.length === i
          return (
            <div
              key={step}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '6px 0',
                fontSize: 13,
                color: done ? '#1c1c1c' : isNext ? '#555' : '#aaa',
                fontFamily: FONT,
                transition: 'color 0.3s',
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  color: done ? '#2d7d2d' : '#ddd',
                  fontWeight: 700,
                  minWidth: 16,
                  lineHeight: 1,
                }}
              >
                {done ? '✓' : '○'}
              </span>
              {step}
            </div>
          )
        })}
      </div>
    </div>
  )
}
