import { useState, useCallback, useEffect } from 'react'
import { useDrumSounds } from './useDrumSounds'
import WaveformVisualizer from './WaveformVisualizer'
import './DrumKit.css'

const PAD_CONFIG = [
  { row: 'Kick + Snare', pads: [{ id: 'kick', play: 'playKick', label: 'Kick' }, { id: 'snare', play: 'playSnare', label: 'Snare' }] },
  { row: 'Toms', pads: [{ id: 'tom-hi', play: 'playTom', pitch: 140, label: 'High Tom' }, { id: 'tom-lo', play: 'playTom', pitch: 90, label: 'Low Tom' }] },
  { row: 'Hats', pads: [{ id: 'hat-closed', play: 'playHat', open: false, label: 'Closed' }, { id: 'hat-open', play: 'playHat', open: true, label: 'Open' }] },
]

export default function DrumKit() {
  const { playKick, playSnare, playTom, playHat } = useDrumSounds()
  const [pressedId, setPressedId] = useState(null)

  const [waveformTrigger, setWaveformTrigger] = useState({ count: 0, drumId: null })

  const trigger = useCallback((config, id) => {
    if (config.play === 'playKick') playKick()
    else if (config.play === 'playSnare') playSnare()
    else if (config.play === 'playTom') playTom(config.pitch ?? 120)
    else if (config.play === 'playHat') playHat(config.open)
    setWaveformTrigger((prev) => ({ count: prev.count + 1, drumId: id }))
  }, [playKick, playSnare, playTom, playHat])

  const handlePadDown = useCallback((config, id) => {
    setPressedId(id)
    trigger(config, id)
  }, [trigger])

  const handlePadUp = useCallback(() => {
    setPressedId(null)
  }, [])

  const handleKeyDown = useCallback((e) => {
    if (e.repeat) return
    const map = {
      'a': PAD_CONFIG[0].pads[0], 's': PAD_CONFIG[0].pads[1],
      'd': PAD_CONFIG[1].pads[0], 'f': PAD_CONFIG[1].pads[1],
      'g': PAD_CONFIG[2].pads[0], 'h': PAD_CONFIG[2].pads[1],
    }
    const config = map[e.key?.toLowerCase()]
    if (config) {
      e.preventDefault()
      handlePadDown(config, config.id)
    }
  }, [handlePadDown])

  const handleKeyUp = useCallback((e) => {
    setPressedId(null)
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [handleKeyDown, handleKeyUp])

  return (
    <div className="drumkit" data-name="Drumkit">
      <WaveformVisualizer triggerCount={waveformTrigger.count} drumId={waveformTrigger.drumId} />
      <div className="instrument-pads" data-name="Instrument Pads">
        {PAD_CONFIG.map(({ row, pads }) => (
          <div key={row} className="instrument-row" data-name="Instrument Row">
            <label>{row}</label>
            <div className="pad-row" data-name="Buttons">
              {pads.map((pad) => (
                <button
                  key={pad.id}
                  type="button"
                  data-name="Drum Buttons"
                  aria-label={pad.label}
                  onMouseDown={() => handlePadDown(pad, pad.id)}
                  onMouseLeave={handlePadUp}
                  onMouseUp={handlePadUp}
                  onTouchStart={(e) => { e.preventDefault(); handlePadDown(pad, pad.id) }}
                  onTouchEnd={(e) => { e.preventDefault(); handlePadUp() }}
                  className={`drum-pad${pressedId === pad.id ? ' pressed' : ''}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
