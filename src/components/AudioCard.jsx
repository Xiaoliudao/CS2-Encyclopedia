import { useRef, useState } from "react";

export function AudioCard({ title, description, sounds }) {
  const audioRef = useRef(null);
  const [playingId, setPlayingId] = useState(null);

  function handleToggle(sound) {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (playingId === sound.id) {
      audio.pause();
      audio.currentTime = 0;
      setPlayingId(null);
      return;
    }

    audio.pause();
    audio.currentTime = 0;
    audio.src = sound.audioUrl;
    audio.play();
    setPlayingId(sound.id);
  }

  return (
    <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {sounds.map((sound) => (
          <button
            key={sound.id}
            type="button"
            onClick={() => handleToggle(sound)}
            className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
          >
            {playingId === sound.id ? `停止${sound.label}` : sound.label}
          </button>
        ))}
      </div>
      <audio ref={audioRef} onEnded={() => setPlayingId(null)} preload="none" />
    </article>
  );
}
