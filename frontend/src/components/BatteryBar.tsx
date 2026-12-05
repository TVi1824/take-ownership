export function BatteryBar({ value }: { value: number | null }) {
  if (value === null) return null
  const pct = Math.max(0, Math.min(100, value))
  const color = pct >= 80 ? '#06D6A0' : pct >= 50 ? '#FFC145' : '#EF476F'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div
        style={{
          flex: 1,
          height: 8,
          background: '#e0e0e0',
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 4 }} />
      </div>
      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem', minWidth: 36 }}>
        {pct}%
      </span>
    </div>
  )
}
