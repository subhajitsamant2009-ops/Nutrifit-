import { useState } from 'react'
import SearchBar from './components/SearchBar'
import ResultsPanel from './components/ResultsPanel'
import { fetchNutrition } from './api'

export default function App() {
  const [food, setFood] = useState('')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  const analyze = async () => {
    if (!food.trim()) return
    setLoading(true)
    setError('')
    setData(null)

    try {
      const result = await fetchNutrition(food)
      setData(result)
    } catch (e) {
      setError(e.message || 'Could not analyze this food. Try being more specific.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#080c14', color: '#e2e8f0', fontFamily: "'DM Sans', sans-serif" }}>

      {/* Sticky header */}
      <div style={{
        background: 'linear-gradient(180deg, rgba(15,20,30,1) 0%, rgba(8,12,20,0) 100%)',
        padding: '32px 24px 24px',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '28px', height: '28px',
              background: 'linear-gradient(135deg, #f97316, #ef4444)',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px',
              boxShadow: '0 0 16px rgba(249,115,22,0.4)',
            }}>⚡</div>
            <span style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: '#f97316',
              textTransform: 'uppercase',
            }}>NutriScan</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(20px, 5vw, 28px)',
            fontWeight: 700,
            margin: '0 0 4px',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}>
            Nutrition <span style={{ color: '#f97316' }}>% Daily Value</span>
          </h1>
          <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>
            AI-powered breakdown of any food item
          </p>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '0 24px 48px' }}>
        <SearchBar food={food} setFood={setFood} onAnalyze={analyze} loading={loading} />

        {error && (
          <div style={{
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: '10px',
            padding: '14px 16px',
            color: '#ef4444',
            fontSize: '13px',
            marginTop: '16px',
            animation: 'fadeUp 0.3s ease forwards',
          }}>
            ⚠ {error}
          </div>
        )}

        {data && (
          <div style={{ marginTop: '24px' }}>
            <ResultsPanel data={data} />
          </div>
        )}
      </div>
    </div>
  )
}
