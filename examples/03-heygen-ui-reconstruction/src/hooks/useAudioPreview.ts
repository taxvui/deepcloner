import { useCallback, useEffect, useRef, useState } from 'react';

export function useAudioPreview() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    setPlayingId(null);
  }, []);

  const togglePlay = useCallback(
    (id: string, sampleText: string, pitchHz = 220) => {
      if (playingId === id) {
        stop();
        return;
      }
      stop();
      setPlayingId(id);

      // Gentle short studio chime via Web Audio API so preview works offline without external MP3s
      try {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (Ctx) {
          const ctx = audioCtxRef.current ?? new Ctx();
          audioCtxRef.current = ctx;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(pitchHz, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(pitchHz * 1.25, ctx.currentTime + 0.18);
          gain.gain.setValueAtTime(0.04, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.36);
        }
      } catch {
        // AudioContext blocked or unavailable in headless browser
      }

      if ('speechSynthesis' in window) {
        try {
          const utter = new SpeechSynthesisUtterance(sampleText);
          utter.rate = 1.02;
          utter.volume = 0.7;
          window.speechSynthesis.speak(utter);
        } catch {
          // Ignore synthesis failure
        }
      }

      timerRef.current = window.setTimeout(() => {
        setPlayingId((curr) => (curr === id ? null : curr));
      }, 2600);
    },
    [playingId, stop]
  );

  useEffect(() => () => stop(), [stop]);

  return { playingId, togglePlay, stop };
}
