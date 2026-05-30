import React from 'react'
import { CATEGORY_COLORS } from '../constants'

export default function NutrientBar({ nutrient, delay }) {
  const color = CATEGORY_COLORS[nutrient.category] || CATEGORY_COLORS.mineral
  const dv = nutrient.dv ?? 0
  const width = Math.min(dv, 100)
  const isHigh = dv >= 20
  const isLow = dv > 0 && dv < 5

  return (
    <div style={{
      marginBottom: '12px',
      animation: 'slideIn 0.4s ease forwards',
      animationDelay: `${delay}ms`,
      opacity: 0,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', color: '#e2e8f0', fontWeight: 500 }}>
            {nutrient.name}
          </span>
          <span style={{ fontSize: '11px', color: '#94a3b8', fontFamily: "'DM Mono', monospace" }}>
            {nutrient.amount}
          </span>
          {isHigh && (
            <span style={{
              fontSize: '9px',
              background: color.bg,
              color: color.label,
              border: `1px solid ${color.label}40`,
              borderRadius: '3px',
              padding: '1px 5px',
              fontFamily: "'DM Mono', monospace",
              fontWeight: 700,
              letterSpacing: '0.05em',
            }}>HIGH</span>
          )}
          {isLow && (
            <span style={{
              fontSize: '9px',
              background: 'rgba(148,163,184,0.1)',
              color: '#64748b',
              border: '1px solid #64748b40',
              borderRadius: '3px',
              padding: '1px 5px',
              fontFamily: "'DM Mono', monospace",
              fontWeight: 700,
              letterSpacing: '0.05em',
            }}>LOW</span>
          )}
        </div>
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: '13px',
          fontWeight: 700,
          color: nutrient.dv !== null ? color.label : '#475569',
        }}>
          {nutrient.dv !== null ? `${dv}%` : '—'}
        </span>
      </div>
      <div style={{
        height: '6px',
        background: 'rgba(255,255,255,0.06)',
        borderRadius: '99px',
        overflow: 'hidden',
        position: 'relative',
      }}>
        <div style={{
          height: '100%',
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color.bar}99, ${color.bar})`,
          borderRadius: '99px',
          transition: 'width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
          boxShadow: `0 0 8px ${color.bar}60`,
        }} />
        {dv > 100 && (
          <div style={{
            position: 'absolute', right: 0, top: 0,
            height: '100%', width: '3px',
            background: '#ef4444',
            borderRadius: '99px',
            boxShadow: '0 0 6px #ef4444',
          }} />
        )}
      </div>
    </div>
  )
}
