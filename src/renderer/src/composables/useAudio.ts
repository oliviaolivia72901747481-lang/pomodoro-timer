let audioContext: AudioContext | null = null

function getContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext()
  }
  return audioContext
}

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
  const ctx = getContext()
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

  gain.gain.setValueAtTime(0.3, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)

  oscillator.connect(gain)
  gain.connect(ctx.destination)

  oscillator.start(ctx.currentTime)
  oscillator.stop(ctx.currentTime + duration)
}

export function useAudio() {
  function playFocusEnd() {
    // Three ascending tones
    playTone(523, 0.15, 'sine')  // C5
    setTimeout(() => playTone(659, 0.15, 'sine'), 150)  // E5
    setTimeout(() => playTone(784, 0.3, 'sine'), 300)   // G5
  }

  function playBreakEnd() {
    // Two short tones
    playTone(784, 0.1, 'square')  // G5
    setTimeout(() => playTone(988, 0.15, 'square'), 120) // B5
  }

  return {
    playFocusEnd,
    playBreakEnd
  }
}
