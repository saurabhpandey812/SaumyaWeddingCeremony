import { useEffect, useMemo, useRef, useState } from 'react';

const STORAGE_KEY = 'wedding_music_enabled_v1';

export default function BackgroundMusic({
  src = `${process.env.PUBLIC_URL}/audio/wedding-instrumental.mp3`,
  volume = 0.14,
}) {
  const audioRef = useRef(null);
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [ready, setReady] = useState(false);

  const label = useMemo(() => (enabled ? 'Music: On' : 'Music: Off'), [enabled]);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = Math.max(0, Math.min(1, volume));
    audioRef.current = audio;

    const onCanPlay = () => setReady(true);
    audio.addEventListener('canplay', onCanPlay);

    return () => {
      audio.removeEventListener('canplay', onCanPlay);
      audio.pause();
      audioRef.current = null;
    };
  }, [src, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!enabled) {
      audio.pause();
      return;
    }

    // Autoplay can be blocked; we'll still keep the toggle.
    audio.play().catch(() => {});
  }, [enabled]);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      className="music-toggle"
      onClick={toggle}
      aria-pressed={enabled}
      title={ready ? label : 'Music (add mp3 file)'}
    >
      {label}
    </button>
  );
}

