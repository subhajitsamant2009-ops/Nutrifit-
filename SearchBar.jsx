import React from 'react'
import { QUICK_PICKS } from '../constants'

export default function SearchBar({ food, setFood, onAnalyze, loading }) {
  return (
    <>
      <div style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '28px',
        animation: 'fadeUp 0.5s ease forwards',
      }}>
        <input
          value={food}
          onChange={e => setFood(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && onAnalyze()}
          placeholder="e.g. avocado, grilled chicken, oatmeal..."
          style={{
            flex: 1,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '10px',
            padding: '13px 16px',
            fontSize: '14px',
            color: '#e2e8f0',
            outline: 'none',
            fontFamily: "'DM Sans', sans-serif",
            transition: 'border-color 0.2s',
          }}
          onFocus={e => (e.target.style.borderColor = 'rgba(249,115,22,0.5)')}
          onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
        />
        <button
          onClick={onAnalyze}
          disabled={loading || !food.trim()}
          style={{
            padding: '13px 20px',
            background: loading ? 'rgba(249,115,22,0.3)' : 'linear-gradient(135deg, #f97316, #ea580c)',
            border: 'none',
            borderRadius: '10px',
            color: 'white',
            fontFamily: "'DM Mono', monospace",
            fontWeight: 700,
            fontSize: '13px',
            cursor: loading ? 'default' : 'pointer',
            letterSpacing: '0.05em',
            transition: 'all 0.2s',
            boxShadow: loading ? 'none' : '0 0 20px rgba(249,115,22,0.3)',
            whiteSpace: 'nowrap',
          }}
        >
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{
                display: 'inline-block',
                width: '12px', height: '12px',
                border: '2px solid rgba(255,255,255,0.3)',
                borderTopColor: 'white',
                borderRadius: '50%',
                animation: 'spin 0.7s linear infinite',
              }} />
              Scanning
            </span>
          ) : 'Analyze →'}
        </button>
      </div>

      <div style={{ animation: 'fadeUp 0.6s ease forwards', animationDelay: '0.1s', opacity: 0 }}>
        <p style={{
          fontSize: '11px', color: '#475569',
          fontFamily: "'DM Mono', monospace",
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '10px',
        }}>Quick picks</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {QUICK_PICKS.map(f => (
            <button
              key={f}
              onClick={() => setFood(f.split(' ').slice(1).join(' '))}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '8px',
                padding: '6px 12px',
                fontSize: '12px',
                color: '#94a3b8',
                cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => {
                e.target.style.background = 'rgba(249,115,22,0.1)'
                e.target.style.borderColor = 'rgba(249,115,22,0.3)'
                e.target.style.color = '#f97316'
              }}
              onMouseLeave={e => {
                e.target.style.background = 'rgba(255,255,255,0.04)'
                e.target.style.borderColor = 'rgba(255,255,255,0.08)'
                e.target.style.color = '#94a3b8'
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
