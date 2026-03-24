export function FormulaBlock({ formula, label, components }) {
  return (
    <div
      style={{
        border: '1px solid var(--nextra-border, #e5e7eb)',
        borderRadius: 12,
        padding: '1.25rem 1.5rem',
        margin: '1.5rem 0',
        background: 'var(--nextra-bg, #fafafa)',
      }}
    >
      {label && (
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            opacity: 0.6,
            marginBottom: 8,
          }}
        >
          {label}
        </div>
      )}
      <div
        style={{
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          fontSize: 18,
          fontWeight: 600,
          padding: '0.75rem 0',
          lineHeight: 1.4,
        }}
      >
        {formula}
      </div>
      {components && components.length > 0 && (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: 12,
            fontSize: 14,
          }}
        >
          <thead>
            <tr style={{ borderBottom: '1px solid var(--nextra-border, #e5e7eb)' }}>
              <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 600 }}>Component</th>
              <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 600 }}>Weight</th>
              <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 600 }}>Description</th>
            </tr>
          </thead>
          <tbody>
            {components.map((c, i) => (
              <tr
                key={i}
                style={{
                  borderBottom:
                    i < components.length - 1
                      ? '1px solid var(--nextra-border, #e5e7eb)'
                      : 'none',
                }}
              >
                <td style={{ padding: '6px 8px', fontFamily: 'monospace' }}>{c.name}</td>
                <td style={{ padding: '6px 8px' }}>{c.weight}</td>
                <td style={{ padding: '6px 8px', opacity: 0.8 }}>{c.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
