import { useRef, useEffect } from 'react';

interface SoundEffectsProps {
  enabled?: boolean;
}

export const useSoundEffects = (enabled = true) => {
  const audioContext = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (enabled && !audioContext.current) {
      audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }, [enabled]);

  const playSound = (frequency: number, duration: number, type: OscillatorType = 'sine') => {
    if (!enabled || !audioContext.current) return;

    const oscillator = audioContext.current.createOscillator();
    const gainNode = audioContext.current.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.current.destination);

    oscillator.frequency.setValueAtTime(frequency, audioContext.current.currentTime);
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.1, audioContext.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.current.currentTime + duration);

    oscillator.start(audioContext.current.currentTime);
    oscillator.stop(audioContext.current.currentTime + duration);
  };

  return {
    playTradeSuccess: () => {
      // Western bell sound
      playSound(800, 0.2);
      setTimeout(() => playSound(1000, 0.2), 100);
      setTimeout(() => playSound(1200, 0.3), 200);
    },
    playTradeFail: () => {
      // Disappointed whistle
      playSound(400, 0.3);
      setTimeout(() => playSound(200, 0.4), 150);
    },
    playNotification: () => {
      // Quick bell
      playSound(600, 0.1);
    },
    playCoinSound: () => {
      // Coin clink
      playSound(1000, 0.1, 'square');
    },
    playGallop: () => {
      // Horse gallop rhythm
      for (let i = 0; i < 4; i++) {
        setTimeout(() => playSound(150, 0.05, 'sawtooth'), i * 100);
      }
    }
  };
};

export default function SoundEffects({ enabled = true }: SoundEffectsProps) {
  return null; // This is a hook component
}