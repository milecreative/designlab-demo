import { useEffect, useState } from 'react'

const BAR_COUNT = 32

export default function WaveformVisualizer({ triggerCount, drumId }) {
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    if (triggerCount > 0) {
      setTriggered(true)
      const t = setTimeout(() => setTriggered(false), 950)
      return () => clearTimeout(t)
    }
  }, [triggerCount])

  const drumClass = drumId ? `waveform--${drumId}` : ''

  return (
    <div className={`waveform ${triggered ? 'waveform--triggered' : ''} ${drumClass}`} data-name="Waveform Visualizer">
      <div className="waveform__bars" key={triggerCount}>
        {Array.from({ length: BAR_COUNT }, (_, i) => (
          <div
            key={i}
            className="waveform__bar"
            style={{ '--i': i, '--n': BAR_COUNT }}
          />
        ))}
      </div>
    </div>
  )
}
