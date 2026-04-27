'use client'

import { useState, useEffect } from 'react'
import { useSounds } from '@/hooks/useSounds'

const SAMPLES = [
  'work-it',
  'make-it',
  'do-it',
  'makes-us',
  'harder',
  'better',
  'faster',
  'stronger',
  'more-than',
  'our',
  'hour',
  'never',
  'ever',
  'after',
  'work-is',
  'over',
]

export default function Home() {
  const { play } = useSounds()
  const [sequence, setSequence] = useState<string[]>([])
  const [activePad, setActivePad] = useState<string | null>(null)
  const [isReplaying, setIsReplaying] = useState(false)
  const [replayIndex, setReplayIndex] = useState<number | null>(null)

  const handlePad = (word: string) => {
    play(word)
    setActivePad(word)
    setTimeout(() => setActivePad(null), 300)
    setSequence(prev => [...prev, word])
  }

  const replaySequence = () => {
    if (sequence.length === 0 || isReplaying) return
    setIsReplaying(true)
    sequence.forEach((word, i) => {
      setTimeout(() => {
        play(word)
        setReplayIndex(i)
        if (i === sequence.length - 1) {
          setTimeout(() => {
            setIsReplaying(false)
            setReplayIndex(null)
          }, 600)
        }
      }, i * 600)
    })
  }

  const clearSequence = () => {
    setSequence([])
    setReplayIndex(null)
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Bebas+Neue&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #0a0a0a;
          min-height: 100vh;
          font-family: 'Share Tech Mono', monospace;
        }

        .container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          gap: 48px;
          margin: 0 auto;      /* add this */
          max-width: 600px;    /* add this */
          width: 100%;         /* add this */
        }

        .header {
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(36px, 8vw, 72px);
          letter-spacing: 0.15em;
          color: #f0f0f0;
          line-height: 1;
        }

        .subtitle {
          font-size: 11px;
          letter-spacing: 0.3em;
          color: #444;
          text-transform: uppercase;
        }

        .pads-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          width: 100%;
          max-width: 560px;
        }

        .pad {
          position: relative;
          background: #111;
          border: 1px solid #222;
          border-radius: 4px;
          padding: 28px 12px;
          cursor: pointer;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 22px;
          letter-spacing: 0.1em;
          color: #555;
          text-align: center;
          text-transform: uppercase;
          transition: color 0.15s, border-color 0.15s, background 0.15s;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
          overflow: hidden;
        }

        .pad::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(255,220,50,0.12) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.15s;
        }

        .pad:hover {
          border-color: #444;
          color: #aaa;
        }

        .pad.active {
          background: #1a1700;
          border-color: #f5c800;
          color: #f5c800;
          box-shadow: 0 0 20px rgba(245, 200, 0, 0.2), inset 0 0 12px rgba(245,200,0,0.05);
        }

        .pad.active::before {
          opacity: 1;
        }

        .pad-dot {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #222;
          transition: background 0.15s;
        }

        .pad.active .pad-dot {
          background: #f5c800;
          box-shadow: 0 0 6px #f5c800;
        }

        .sequence-section {
          width: 100%;
          max-width: 560px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .sequence-label {
          font-size: 10px;
          letter-spacing: 0.3em;
          color: #333;
          text-transform: uppercase;
        }

        .sequence-display {
          min-height: 52px;
          background: #0d0d0d;
          border: 1px solid #1a1a1a;
          border-radius: 4px;
          padding: 12px 16px;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          align-items: center;
        }

        .sequence-empty {
          color: #2a2a2a;
          font-size: 12px;
          letter-spacing: 0.2em;
        }

        .seq-word {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 16px;
          letter-spacing: 0.08em;
          padding: 3px 10px;
          border-radius: 2px;
          border: 1px solid #222;
          color: #555;
          transition: color 0.2s, border-color 0.2s;
          text-transform: uppercase;
        }

        .seq-word.replaying {
          color: #f5c800;
          border-color: #f5c800;
          box-shadow: 0 0 8px rgba(245,200,0,0.2);
        }

        .controls {
          display: flex;
          gap: 10px;
        }

        .btn {
          font-family: 'Share Tech Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 10px 24px;
          border-radius: 3px;
          cursor: pointer;
          border: 1px solid;
          transition: all 0.15s;
        }

        .btn-primary {
          background: transparent;
          border-color: #f5c800;
          color: #f5c800;
        }

        .btn-primary:hover:not(:disabled) {
          background: #f5c800;
          color: #000;
        }

        .btn-primary:disabled {
          border-color: #222;
          color: #333;
          cursor: not-allowed;
        }

        .btn-ghost {
          background: transparent;
          border-color: #2a2a2a;
          color: #444;
        }

        .btn-ghost:hover {
          border-color: #555;
          color: #888;
        }

        .counter {
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #333;
          align-self: center;
          margin-left: auto;
        }
      `}</style>

      <div className="container">
        <div className="header">
          <h1 className="title">Harder Better Faster</h1>
          <p className="subtitle">Daft Punk Sequencer — click to compose</p>
        </div>

        <div className="pads-grid">
          {SAMPLES.map(word => (
            <button
              key={word}
              className={`pad ${activePad === word ? 'active' : ''}`}
              onClick={() => handlePad(word)}
            >
              <span className="pad-dot" />
              {word}
            </button>
          ))}
        </div>

        <div className="sequence-section">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span className="sequence-label">Your sequence</span>
            {sequence.length > 0 && (
              <span className="counter">{sequence.length} steps</span>
            )}
          </div>

          <div className="sequence-display">
            {sequence.length === 0 ? (
              <span className="sequence-empty">tap a pad to begin...</span>
            ) : (
              sequence.map((word, i) => (
                <span
                  key={i}
                  className={`seq-word ${replayIndex === i ? 'replaying' : ''}`}
                >
                  {word}
                </span>
              ))
            )}
          </div>

          <div className="controls">
            <button
              className="btn btn-primary"
              onClick={replaySequence}
              disabled={sequence.length === 0 || isReplaying}
            >
              {isReplaying ? 'playing...' : '▶ replay'}
            </button>
            <button
              className="btn btn-ghost"
              onClick={clearSequence}
            >
              clear
            </button>
          </div>
        </div>
      </div>
    </>
  )
}