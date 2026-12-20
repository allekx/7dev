import { useEffect, useState } from 'react'
import {
  DATING_START,
  durationBetween,
  FRIENDSHIP_START,
  type DurationParts,
} from '../../utils/relationshipDuration'
import './LoveTimeCounters.css'

const UNITS: { key: keyof DurationParts; label: string }[] = [
  { key: 'years', label: 'anos' },
  { key: 'months', label: 'meses' },
  { key: 'days', label: 'dias' },
  { key: 'hours', label: 'horas' },
  { key: 'minutes', label: 'minutos' },
  { key: 'seconds', label: 'segundos' },
]

function CounterGrid({ parts }: { parts: DurationParts }) {
  return (
    <div className="love-counters__grid" aria-hidden={false}>
      {UNITS.map(({ key, label }) => (
        <span key={key} className="love-counters__cell">
          <span className="love-counters__num">{parts[key]}</span>
          <span className="love-counters__unit">{label}</span>
        </span>
      ))}
    </div>
  )
}

export function LoveTimeCounters() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const id = window.setInterval(tick, 1000)
    const onVis = () => {
      if (document.visibilityState === 'visible') tick()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  const friendship = durationBetween(FRIENDSHIP_START, now)
  const dating = durationBetween(DATING_START, now)

  return (
    <section className="love-counters" aria-label="Nosso tempo juntos">
      <div className="love-counters__block">
        <h3 className="love-counters__title">Nossa amizade</h3>
        <p className="love-counters__since">Desde setembro de 2024</p>
        <CounterGrid parts={friendship} />
      </div>
      <div className="love-counters__divider" aria-hidden />
      <div className="love-counters__block">
        <h3 className="love-counters__title">Nosso namoro</h3>
        <p className="love-counters__since">
          Desde 7 de dezembro de 2025, por volta das 17h
        </p>
        <CounterGrid parts={dating} />
        <p className="love-counters__counting" aria-live="polite">
          e contando…
        </p>
      </div>
    </section>
  )
}