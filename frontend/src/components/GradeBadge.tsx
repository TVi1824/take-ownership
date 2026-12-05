const GRADE_COLORS: Record<string, string> = {
  A: '#06D6A0',   // Sea Green
  B: '#FFC145',   // Marigold
  C: '#F78C6B',   // Coral
  Parts: '#EF476F', // Raspberry
}

const GRADE_LABEL: Record<string, string> = {
  A: 'Like new',
  B: 'Light wear',
  C: 'Visible wear',
  Parts: 'For parts',
}

export function GradeBadge({ grade }: { grade: string }) {
  const bg = GRADE_COLORS[grade] ?? '#ccc'
  return (
    <span
      style={{
        display: 'inline-block',
        backgroundColor: bg,
        color: '#073B4C',
        fontFamily: 'JetBrains Mono, monospace',
        fontWeight: 700,
        fontSize: '0.75rem',
        padding: '2px 8px',
        borderRadius: '4px',
        letterSpacing: '0.03em',
      }}
      title={GRADE_LABEL[grade]}
    >
      {grade}
    </span>
  )
}

export { GRADE_LABEL }
