'use client'

import { motion } from 'motion/react'

const stepColors = {
  default: '#6366f1',
  success: '#22c55e',
  warning: '#f59e0b',
}

export function PipelineFlow({ steps = [], direction = 'horizontal' }) {
  const isVertical = direction === 'vertical'

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: isVertical ? 'column' : 'row',
        alignItems: 'center',
        gap: 0,
        overflowX: isVertical ? 'visible' : 'auto',
        padding: '1.5rem 0',
      }}
    >
      {steps.map((step, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            flexDirection: isVertical ? 'column' : 'row',
            alignItems: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.4 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minWidth: 130,
              padding: '1rem',
              borderRadius: 12,
              border: '1px solid var(--nextra-border, #e5e7eb)',
              background: 'var(--nextra-bg, #fff)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: stepColors.default,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 8,
              }}
            >
              {step.icon || i + 1}
            </div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{step.label}</div>
            {step.sublabel && (
              <div style={{ fontSize: 12, opacity: 0.6, marginTop: 4 }}>
                {step.sublabel}
              </div>
            )}
          </motion.div>
          {i < steps.length - 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.15 + 0.1 }}
              style={{
                color: 'var(--nextra-text, #666)',
                fontSize: 20,
                padding: isVertical ? '4px 0' : '0 4px',
                transform: isVertical ? 'rotate(90deg)' : 'none',
              }}
            >
              →
            </motion.div>
          )}
        </div>
      ))}
    </div>
  )
}
