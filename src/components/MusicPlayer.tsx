import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "ragile ragile",
    artist: "AI Gen - Alpha",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/cyberpunk1/200/200"
  },
  {
    id: 2,
    title: "Neon Overdrive",
    artist: "AI Gen - Beta",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon2/200/200"
  },
  {
    id: 3,
    title: "Synthwave Dreams",
    artist: "AI Gen - Gamma",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/synthwave3/200/200"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    }
  }, [currentTrackIndex, isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleEnded = () => {
    skipForward();
  };

  return (
    <div className="w-72 p-6 rounded-2xl border border-fuchsia-500/50 bg-black/60 backdrop-blur-xl shadow-[0_0_20px_rgba(217,70,239,0.3)] flex flex-col items-center">
      <div className="relative w-48 h-48 mb-6 rounded-full overflow-hidden border-2 border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.5)] group">
        <img 
          src={currentTrack.cover} 
          alt="Album Cover" 
          className={`w-full h-full object-cover transition-transform duration-700 ${isPlaying ? 'animate-[spin_10s_linear_infinite]' : ''}`}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-8 h-8 bg-black rounded-full border border-fuchsia-500/50"></div>
        </div>
      </div>

      <div className="text-center mb-6 w-full">
        <h2 className="text-fuchsia-300 font-bold text-lg truncate drop-shadow-[0_0_5px_rgba(217,70,239,0.8)]">{currentTrack.title}</h2>
        <p className="text-fuchsia-500/80 text-sm font-mono truncate">{currentTrack.artist}</p>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.src} 
        onEnded={handleEnded}
        preload="metadata"
      />

      <div className="flex items-center justify-center gap-4 mb-6">
        <button onClick={skipBack} className="p-2 text-fuchsia-400 hover:text-fuchsia-200 hover:drop-shadow-[0_0_8px_rgba(217,70,239,0.8)] transition-all">
          <SkipBack size={24} />
        </button>
        <button 
          onClick={togglePlay} 
          className="p-4 bg-fuchsia-600 text-white rounded-full hover:bg-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.6)] hover:shadow-[0_0_25px_rgba(217,70,239,0.9)] transition-all transform hover:scale-105"
        >
          {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
        </button>
        <button onClick={skipForward} className="p-2 text-fuchsia-400 hover:text-fuchsia-200 hover:drop-shadow-[0_0_8px_rgba(217,70,239,0.8)] transition-all">
          <SkipForward size={24} />
        </button>
      </div>

      <div className="flex items-center w-full gap-3 px-2">
        <button onClick={() => setIsMuted(!isMuted)} className="text-fuchsia-400 hover:text-fuchsia-200">
          {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="w-full h-1.5 bg-fuchsia-950 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
        />
      </div>
    </div>
  );
}
