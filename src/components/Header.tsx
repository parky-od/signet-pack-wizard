// Signet brand header — black top bar + yellow nav bar

const S = {
  headerBar: {
    background: '#1c1c1c',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 60,
    flexShrink: 0,
  } as React.CSSProperties,

  logoWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  } as React.CSSProperties,

  logoMark: {
    width: 36,
    height: 36,
    background: '#F5C200',
    borderRadius: 3,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 900,
    fontSize: 16,
    color: '#1c1c1c',
    letterSpacing: '-1px',
    flexShrink: 0,
    fontFamily: "'Open Sans', sans-serif",
  } as React.CSSProperties,

  logoText: {
    color: '#ffffff',
    fontWeight: 700,
    fontSize: 18,
    letterSpacing: '0.04em',
    fontFamily: "'Open Sans', sans-serif",
  } as React.CSSProperties,

  phone: {
    color: '#F5C200',
    fontWeight: 700,
    fontSize: 14,
    fontFamily: "'Open Sans', sans-serif",
    letterSpacing: '0.02em',
  } as React.CSSProperties,

  navBar: {
    background: '#F5C200',
    borderBottom: '2px solid #d4a600',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    height: 40,
    flexShrink: 0,
  } as React.CSSProperties,

  navItem: {
    padding: '0 14px',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    fontWeight: 700,
    fontSize: 12,
    color: '#1c1c1c',
    letterSpacing: '0.05em',
    textTransform: 'uppercase' as const,
    cursor: 'default',
    fontFamily: "'Open Sans', sans-serif",
    userSelect: 'none' as const,
    borderRight: '1px solid rgba(0,0,0,0.08)',
  } as React.CSSProperties,

  navActive: {
    background: 'rgba(0,0,0,0.08)',
  } as React.CSSProperties,
}

const NAV_ITEMS = ['Shop', 'Packaging', 'Shipping', 'Safety', 'Cleaning', 'Tools', 'More']

export default function Header() {
  return (
    <header>
      <div style={S.headerBar}>
        <div style={S.logoWrap}>
          <div style={S.logoMark}>S</div>
          <span style={S.logoText}>SIGNET</span>
        </div>
        <span style={S.phone}>1300 744 638</span>
      </div>
      <nav style={S.navBar}>
        {NAV_ITEMS.map((label, i) => (
          <div
            key={label}
            style={i === 1 ? { ...S.navItem, ...S.navActive } : S.navItem}
          >
            {label}
          </div>
        ))}
      </nav>
    </header>
  )
}
