import React from 'react'
import NutrientBar from './NutrientBar'
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../constants'

export default function NutrientGroup({ category, nutrients, startDelay }) {
  const color = CATEGORY_COLORS[category] || CATEGORY_COLORS.mineral

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '12px',
      padding: '16px 18px',
      marginBottom: '12px',
    }}>
      <div style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: '10px',
        fontWeight: 700,
        letterSpacing: '0.15em',
        color: color.label,
        textTransform: 'uppercase',
        marginBottom: '14px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
      }}>
        <span style={{
          width: '6px', height: '6px',
          borderRadius: '50%',
          background: color.bar,
          display: 'inline-block',
          boxShadow: `0 0 6px ${color.bar}`,
        }} />
        {CATEGORY_LABELS[category]}
      </div>
      {nutrients.map((n, i) => (
        <NutrientBar key={n.name} nutrient={n} delay={startDelay + i * 40} />
      ))}
    </div>
  )
}
