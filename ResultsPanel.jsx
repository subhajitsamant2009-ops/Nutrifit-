import React from 'react'
import NutrientGroup from './NutrientGroup'
import { CATEGORY_ORDER } from '../constants'

export default function ResultsPanel({ data }) {
  const grouped = CATEGORY_ORDER.reduce((acc, cat) => {
    const items = data.nutrients.filter(n => n.category === cat)
    if (items.length) acc[cat] = items
    return acc
  }, {})

  let cumulativeDelay = 0

  return (
    <div style={{ animation: 'fadeUp 0.4s ease forwards' }}>
      {/* Food header */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(234,88,12,0.06))',
        border: '1px solid rgba(249,115,22,0.2)',
        borderRadius: '14px',
        padding: '20px',
        marginBottom: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <div style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '10px',
            letterSpacing: '0.15em',
            color: '#f97316',
            textTransform: 'uppercase',
            marginBottom: '4px',
          }}>Per {data.serving}</div>
          <div style={{ fontSize: '22px', fontWeight: 700, letterSpacing: '-0.02em' }}>{data.food}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontSize: '36px',
            fontWeight: 700,
            fontFamily: "'DM Mono', monospace",
            color: '#f97316',
            lineHeight: 1,
          }}>{data.calories}</div>
          <div style={{ fontSize: '11px', color: '#64748b', fontFamily: "'DM Mono', monospace", letterSpacing: '0.1em' }}>
            CALORIES
          </div>
        </div>
      </div>

      {/* DV legend */}
      <div style={{
        display: 'flex',
        gap: '16px',
        marginBottom: '16px',
        padding: '10px 14px',
        background: 'rgba(255,255,255,0.02)',
        borderRadius: '8px',
        border: '1px solid rgba(255,255,255,0.05)',
        flexWrap: 'wrap',
      }}>
        <span style={{ fontSize: '11px', color: '#475569', fontFamily: "'DM Mono', monospace" }}>
          % = Daily Value (2000 cal diet)
        </span>
        <span style={{ fontSize: '11px', color: '#22c55e', fontFamily: "'DM Mono', monospace" }}>≥20% = High</span>
        <span style={{ fontSize: '11px', color: '#64748b', fontFamily: "'DM Mono', monospace" }}>&lt;5% = Low</span>
      </div>

      {/* Nutrient groups */}
      {Object.entries(grouped).map(([cat, nutrients]) => {
        const delay = cumulativeDelay
        cumulativeDelay += nutrients.length * 40 + 50
        return <NutrientGroup key={cat} category={cat} nutrients={nutrients} startDelay={delay} />
      })}

      <p style={{
        fontSize: '10px',
        color: '#334155',
        fontFamily: "'DM Mono', monospace",
        textAlign: 'center',
        letterSpacing: '0.05em',
        marginTop: '8px',
      }}>
        Estimates based on typical values · Not medical advice
      </p>
    </div>
  )
}
