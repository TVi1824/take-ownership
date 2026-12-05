// A=green, B=blue(cerulean), C=orange, Parts=red — per design spec
const GRADE_STYLES: Record<string, { bg: string; color: string }> = {
  A:     { bg: 'rgba(6,214,160,.15)',   color: '#04a87e' },
  B:     { bg: 'rgba(17,138,178,.14)',  color: '#0a6e8f' },
  C:     { bg: 'rgba(255,193,69,.22)',  color: '#9a6f00' },
  Parts: { bg: 'rgba(239,71,111,.12)', color: '#c9325a' },
}

const GRADE_LABEL: Record<string, string> = {
  A:     'Like new',
  B:     'Light wear',
  C:     'Visible wear',
  Parts: 'For parts',
}

export function GradeBadge({ grade }: { grade: string }) {
  const style = GRADE_STYLES[grade] ?? { bg: '#e0e0e0', color: '#555' }
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        backgroundColor: style.bg,
        color: style.color,
        fontFamily: 'JetBrains Mono, monospace',
        fontWeight: 700,
        fontSize: '0.72rem',
        padding: '3px 9px',
        borderRadius: '20px',
        letterSpacing: '0.03em',
        whiteSpace: 'nowrap',
      }}
      title={GRADE_LABEL[grade]}
    >
      {grade}
    </span>
  )
}

export { GRADE_LABEL }
