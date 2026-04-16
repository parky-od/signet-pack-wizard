interface Props {
  score: number
  label?: string
}

function barColor(score: number) {
  if (score >= 80) return { fill: '#2d7d2d', badge: '#eaf6ea', badgeText: '#1a4d1a' }
  if (score >= 60) return { fill: '#c05c00', badge: '#fff3e0', badgeText: '#7a3800' }
  return { fill: '#cc0000', badge: '#fdecea', badgeText: '#8b0000' }
}

export default function ConfidenceBar({ score, label }: Props) {
  const c = barColor(score)
  return (
    <div>
      {label && (
        <p style={{ margin: '0 0 4px', fontSize: 11, color: '#666', fontFamily: "'Open Sans', sans-serif" }}>
          {label}
        </p>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ flex: 1, height: 5, background: '#ddd', borderRadius: 3, overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${score}%`,
              background: c.fill,
              borderRadius: 3,
              transition: 'width 0.6s ease',
            }}
          />
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            background: c.badge,
            color: c.badgeText,
            padding: '1px 7px',
            borderRadius: 3,
            whiteSpace: 'nowrap',
            fontFamily: "'Open Sans', sans-serif",
          }}
        >
          {score}%
        </span>
      </div>
    </div>
  )
}
