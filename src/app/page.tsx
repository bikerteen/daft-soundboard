'use client'

import { useState } from 'react'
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
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Fredoka:wght@500;600;700&display=swap');

        * { box-sizing: border-box; }
        body { min-height: 100vh; background: #fff8ef; color: #263046; font-family: 'DM Mono', monospace; }
        .container {
          position: relative; isolation: isolate; min-height: 100vh; max-width: 720px; width: 100%; margin: 0 auto;
          padding: clamp(42px, 8vw, 78px) 24px 56px; display: flex; flex-direction: column; align-items: center; gap: 38px; overflow: hidden;
        }
        .header { text-align: center; display: flex; flex-direction: column; gap: 11px; animation: arrive .65s cubic-bezier(.2,.8,.2,1) both; }
        .title { font-family: 'Fredoka', sans-serif; font-size: clamp(42px, 9vw, 76px); font-weight: 700; line-height: .93; letter-spacing: -.055em; color: #263046; text-shadow: 4px 4px 0 #fff, 7px 7px 0 #ff9e9e; }
        .subtitle { color: #6c7790; font-size: 10px; font-weight: 500; letter-spacing: .19em; text-transform: uppercase; }
        .pads-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 13px; width: 100%; max-width: 620px; }
        .pad { position: relative; min-height: 112px; overflow: hidden; border: 2px solid #263046; border-radius: 20px; background: #fff; box-shadow: 0 5px 0 #263046; padding: 22px 8px 15px; cursor: pointer; color: #263046; font-family: 'Fredoka', sans-serif; font-size: clamp(17px, 3vw, 22px); font-weight: 600; letter-spacing: -.025em; text-align: center; text-transform: uppercase; user-select: none; -webkit-tap-highlight-color: transparent; transition: transform .16s ease, box-shadow .16s ease, background .16s ease; animation: pop-in .45s cubic-bezier(.2,.9,.3,1.35) both; }
        .pad:nth-child(4n + 1) { background: #ffd863; animation-delay: .05s; } .pad:nth-child(4n + 2) { background: #a9e6dd; animation-delay: .1s; } .pad:nth-child(4n + 3) { background: #bcd8ff; animation-delay: .15s; } .pad:nth-child(4n) { background: #ffb4aa; animation-delay: .2s; }
        .pad::before { content: ''; position: absolute; width: 130%; aspect-ratio: 1; left: -15%; top: 105%; border-radius: 50%; background: rgba(255,255,255,.58); transition: top .28s ease; }
        .pad:hover { transform: translateY(-4px) rotate(-1deg); box-shadow: 0 9px 0 #263046; } .pad:hover::before { top: 45%; }
        .pad:active { transform: translateY(4px); box-shadow: 0 1px 0 #263046; }
        .pad.active { background: #fc7c79; color: #fff; transform: translateY(4px) scale(.96); box-shadow: 0 1px 0 #263046; animation: beat .3s ease-out; }
        .pad.active::before { top: 0; background: rgba(255,255,255,.18); }
        .pad-dot { position: absolute; z-index: 1; top: 12px; right: 12px; width: 9px; height: 9px; border: 2px solid #263046; border-radius: 50%; background: #fff; }
        .pad.active .pad-dot { background: #fff; animation: blink .3s ease-out; }
        .sequence-section { width: 100%; max-width: 620px; display: flex; flex-direction: column; gap: 12px; animation: arrive .65s .22s cubic-bezier(.2,.8,.2,1) both; }
        .sequence-label, .counter { color: #68758b; font-size: 10px; font-weight: 500; letter-spacing: .16em; text-transform: uppercase; } .counter { margin-left: auto; }
        .sequence-display { min-height: 70px; padding: 13px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; border: 2px solid #263046; border-radius: 18px; background: rgba(255,255,255,.78); box-shadow: 0 4px 0 rgba(38,48,70,.12); }
        .sequence-empty { color: #9ca7b8; font-size: 11px; letter-spacing: .06em; }
        .seq-word { padding: 5px 10px; border: 1.5px solid #263046; border-radius: 9px; background: #fff1ac; color: #263046; font-family: 'Fredoka', sans-serif; font-size: 15px; font-weight: 600; letter-spacing: -.01em; text-transform: uppercase; animation: chip-in .25s ease-out both; }
        .seq-word.replaying { background: #fc7c79; color: white; transform: translateY(-3px) rotate(-2deg); box-shadow: 0 4px 0 #263046; animation: replay-bounce .55s ease-in-out infinite; }
        .controls { display: flex; flex-wrap: wrap; gap: 10px; }
        .btn { min-height: 43px; padding: 10px 18px; border: 2px solid #263046; border-radius: 13px; cursor: pointer; font-family: 'DM Mono', monospace; font-size: 10px; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; box-shadow: 0 4px 0 #263046; transition: transform .15s ease, box-shadow .15s ease, background .15s ease; }
        .btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 6px 0 #263046; } .btn:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 1px 0 #263046; }
        .btn-primary { background: #5d78e8; color: #fff; } .btn-primary:hover:not(:disabled) { background: #405fd5; } .btn-primary:disabled { background: #e6e9ee; color: #9aa4b4; border-color: #9aa4b4; box-shadow: 0 4px 0 #9aa4b4; cursor: not-allowed; }
        .btn-ghost { background: #fff; color: #263046; } .btn-ghost:hover { background: #ffdfdb; }
        @keyframes drift { to { transform: translate(24px, 34px) scale(1.12); } } @keyframes arrive { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } } @keyframes pop-in { from { opacity: 0; transform: translateY(18px) scale(.82); } to { opacity: 1; transform: translateY(0) scale(1); } } @keyframes beat { 50% { transform: translateY(-7px) scale(1.04) rotate(1deg); } } @keyframes blink { 50% { transform: scale(1.8); } } @keyframes chip-in { from { opacity: 0; transform: scale(.65) rotate(-8deg); } } @keyframes replay-bounce { 50% { transform: translateY(-6px) rotate(2deg); } }
        @media (max-width: 480px) { .container { gap: 30px; padding-inline: 16px; } .pads-grid { gap: 10px; } .pad { min-height: 91px; border-radius: 16px; padding-inline: 4px; } .title { font-size: 47px; } }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; } }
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
