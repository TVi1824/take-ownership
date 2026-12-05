// green > 60, yellow > 30, red <= 30
export function BatteryBar({ value }: { value: number | null }) {
  if (value === null) return null
  const pct = Math.max(0, Math.min(100, value))
  const color =
    pct > 60 ? '#06D6A0' :
    pct > 30 ? '#FFC145' :
               '#EF476F'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div
        style={{
          flex: 1,
          height: 7,
          background: '#e2eaed',
          borderRadius: 20,
          overflow: 'hidden',
        }}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Battery ${pct}%`}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            background: color,
            borderRadius: 20,
            transition: 'width .4s ease',
          }}
        />
      </div>
      <span
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.78rem',
          fontWeight: 600,
          color,
          minWidth: 34,
          textAlign: 'right',
        }}
      >
        {pct}%
      </span>
    </div>
  )
}
