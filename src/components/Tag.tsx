type TagColor = 'green' | 'amber' | 'red' | 'blue' | 'teal' | 'gray' | 'purple' | 'yellow'

interface Props {
  label: string
  color?: TagColor
}

const COLOR_MAP: Record<TagColor, { bg: string; text: string; border: string }> = {
  green:  { bg: '#eaf6ea', text: '#1a4d1a', border: '#b8ddb8' },
  amber:  { bg: '#fff3e0', text: '#7a3800', border: '#f5c87a' },
  red:    { bg: '#fdecea', text: '#8b0000', border: '#f5c0bc' },
  blue:   { bg: '#e8f0fe', text: '#1a3a7a', border: '#b0c4f0' },
  teal:   { bg: '#e0f4ef', text: '#0a4030', border: '#90d0be' },
  gray:   { bg: '#f5f5f5', text: '#444',    border: '#ddd'    },
  purple: { bg: '#f0eeff', text: '#3a2880', border: '#c0b8f0' },
  yellow: { bg: '#FFF9D6', text: '#5a3c00', border: '#d4a600' },
}

export default function Tag({ label, color = 'gray' }: Props) {
  const c = COLOR_MAP[color]
  return (
    <span
      style={{
        display: 'inline-block',
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
        fontSize: 11,
        fontWeight: 600,
        padding: '2px 8px',
        borderRadius: 3,
        fontFamily: "'Open Sans', sans-serif",
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  )
}

// ─── Convenience helpers ───────────────────────────────────────────────────────

export function fragTag(f: string) {
  const color = f === 'high' ? 'red' : f === 'medium' ? 'amber' : 'green'
  return <Tag label={`${f} fragility`} color={color as TagColor} />
}

export function flexTag(f: string) {
  const color = f === 'rigid' ? 'gray' : f === 'flexible' ? 'teal' : 'blue'
  return <Tag label={f} color={color as TagColor} />
}

export function weightTag(w: string) {
  const color = w === 'heavy' ? 'red' : w === 'medium' ? 'amber' : 'teal'
  return <Tag label={w} color={color as TagColor} />
}
