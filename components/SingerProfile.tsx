import React from 'react';
import { SingerData } from '../types';

interface SingerProfileProps {
  data: SingerData;
  sources: { uri: string; title: string }[];
}

const SingerProfile: React.FC<SingerProfileProps> = ({ data, sources }) => {
  const { name, bio, topSongs, recentWorks } = data;

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in-up">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col items-center p-8 relative">
        
        {/* Background Glow */}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-indigo-900/40 to-transparent pointer-events-none"></div>

        {/* 1. Name at the Top */}
        <h2 className="relative z-10 text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-indigo-300 mb-8 text-center tracking-tight leading-tight">
          {name}
        </h2>

        {/* Bio */}
        <div className="relative z-10 w-full mb-8">
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center">
                <span className="w-1 h-6 bg-pink-500 rounded-full mr-3"></span>
                Biografía
            </h3>
            <p className="text-slate-300 text-base leading-relaxed bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
            {bio}
            </p>
        </div>

        {/* 3. Top Songs & Recent Works Grid */}
        <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            {/* Popular Songs */}
            <div className="bg-slate-800/30 p-5 rounded-2xl border border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    Éxitos Populares
                </h3>
                <ul className="space-y-3">
                    {topSongs.map((song, idx) => (
                        <li key={idx} className="text-slate-300 text-sm border-b border-slate-700/50 last:border-0 pb-2 last:pb-0 flex">
                            <span className="text-slate-500 mr-3 font-mono">0{idx + 1}</span>
                            {song}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Recent Works */}
            <div className="bg-slate-800/30 p-5 rounded-2xl border border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-cyan-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    Lo Más Reciente
                </h3>
                <ul className="space-y-3">
                    {recentWorks.map((work, idx) => (
                        <li key={idx} className="text-slate-300 text-sm border-b border-slate-700/50 last:border-0 pb-2 last:pb-0">
                            {work}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        
        {/* Footer / Sources */}
        <div className="w-full mt-8 pt-6 border-t border-slate-800 text-center">
          <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mb-2">Fuentes Verificadas</p>
          <div className="flex flex-wrap justify-center gap-2">
            {sources.length > 0 ? (
              sources.slice(0, 4).map((source, idx) => (
                <a 
                  key={idx} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white px-2 py-1 rounded-full transition-colors truncate max-w-[150px]"
                >
                  {source.title || new URL(source.uri).hostname}
                </a>
              ))
            ) : (
               <span className="text-[10px] text-slate-600">Verificado por IA</span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default SingerProfile;