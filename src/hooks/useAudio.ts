import { useEffect, useRef, useState } from 'react';

export function useAudio() {
  const [initialized, setInitialized] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const initializeAudio = () => {
    if (!initialized && typeof window !== 'undefined') {
      try {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        setInitialized(true);
      } catch (error) {
        console.log('Audio context initialization failed:', error);
      }
    }
  };

  const playTone = (frequency: number, duration: number = 100) => {
    if (!audioContextRef.current) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + duration / 1000);

    oscillator.start(audioContextRef.current.currentTime);
    oscillator.stop(audioContextRef.current.currentTime + duration / 1000);
  };

  const playSuccess = () => {
    playTone(523.25, 100);
    setTimeout(() => playTone(659.25, 100), 100);
    setTimeout(() => playTone(783.99, 150), 200);
  };

  const playSelect = () => {
    playTone(440, 50);
  };

  const playError = () => {
    playTone(200, 200);
  };

  return {
    initializeAudio,
    playSuccess,
    playSelect,
    playError,
    initialized
  };
}
