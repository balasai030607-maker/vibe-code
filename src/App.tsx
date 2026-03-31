import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <header className="mb-8 text-center z-10">
        <h1 
          className="text-6xl md:text-7xl font-black italic tracking-tighter uppercase text-white"
          style={{ textShadow: '0 0 5px #fff, 0 0 10px #fff, 0 0 20px #0ff, 0 0 40px #0ff, 0 0 80px #0ff' }}
        >
          Neon Snake
        </h1>
      </header>

      <div className="flex flex-col lg:flex-row gap-12 items-center justify-center w-full max-w-6xl z-10">
        <div className="flex-1 flex justify-end">
           <MusicPlayer />
        </div>
        
        <div className="flex-none">
           <SnakeGame />
        </div>
        
        <div className="flex-1 flex justify-start">
           <div className="w-64 p-6 rounded-xl border border-cyan-500/50 bg-black/50 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.3)]">
             <h3 className="text-cyan-400 font-mono text-lg mb-4 uppercase tracking-wider border-b border-cyan-500/30 pb-2">Controls</h3>
             <ul className="text-gray-400 font-mono text-sm space-y-3">
               <li className="flex justify-between"><span>Move:</span> <span className="text-white">WASD / Arrows</span></li>
               <li className="flex justify-between"><span>Pause:</span> <span className="text-white">Space</span></li>
             </ul>
             <div className="mt-8 pt-4 border-t border-cyan-500/30">
               <p className="text-xs text-cyan-500/70 font-mono text-center">
                 Vibe to the AI generated tracks while setting a new high score.
               </p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
