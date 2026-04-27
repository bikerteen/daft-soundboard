import { useRef, useEffect } from 'react'
import { Howl } from 'howler'

const SAMPLES = [
  'work-it', 'make-it', 'do-it', 'makes-us',
  'harder', 'better', 'faster', 'stronger',
  'more-than', 'hour', 'our', 'never',
  'ever', 'after', 'work-is', 'over',
]

export function useSounds() {
  const sounds = useRef<Record<string, Howl>>({})

  // Preload everything on mount
  useEffect(() => {
    SAMPLES.forEach(name => {
      sounds.current[name] = new Howl({
        src: [`/sounds/${name}.mp3`],
        preload: true,
      })
    })
  }, [])

  const play = (name: string) => {
    sounds.current[name]?.stop()
    sounds.current[name]?.play()
  }

  return { play }
}