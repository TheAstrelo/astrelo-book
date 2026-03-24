'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const layerColors = {
  Browser: { bg: '#dbeafe', text: '#1e40af', border: '#93c5fd' },
  'API Route': { bg: '#dcfce7', text: '#166534', border: '#86efac' },
  Domain: { bg: '#f3e8ff', text: '#6b21a8', border: '#c084fc' },
  Database: { bg: '#ffedd5', text: '#9a3412', border: '#fdba74' },
  Infrastructure: { bg: '#fce7f3', text: '#9d174d', border: '#f9a8d4' },
}

function StepItem({ step, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: '-20% 0px -20% 0px' })
  const colors = layerColors[step.layer] || layerColors.Domain

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0.4, x: -10 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0.4, x: -10 }}
      transition={{ duration: 0.4 }}
      style={{
        display: 'flex',
        gap: 16,
        alignItems: 'flex-start',
        padding: '1rem',
        borderRadius: 10,
        border: isInView ? `1px solid ${colors.border}` : '1px solid transparent',
        background: isInView ? colors.bg : 'transparent',
        transition: 'background 0.3s, border-color 0.3s',
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          background: colors.text,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: 14,
          flexShrink: 0,
        }}
      >
        {step.number}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontWeight: 600, fontSize: 15 }}>{step.label}</span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: '2px 8px',
              borderRadius: 9999,
              background: colors.border,
              color: colors.text,
            }}
          >
            {step.layer}
          </span>
        </div>
        {step.code && (
          <code
            style={{
              fontSize: 13,
              background: 'var(--nextra-code-bg, #f1f5f9)',
              padding: '2px 6px',
              borderRadius: 4,
            }}
          >
            {step.code}
          </code>
        )}
      </div>
    </motion.div>
  )
}

export function DataFlowAnimation({ steps = [], title }) {
  return (
    <div style={{ margin: '1.5rem 0' }}>
      {title && (
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 12 }}>{title}</div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {steps.map((step, i) => (
          <StepItem key={i} step={step} index={i} />
        ))}
      </div>
    </div>
  )
}
