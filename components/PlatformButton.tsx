import React from 'react';
import { ICONS } from '../constants';

interface PlatformButtonProps {
  platform: 'youtube' | 'spotify' | 'appleMusic' | 'amazonMusic' | 'instagram';
  url: string;
}

const PLATFORM_CONFIG = {
  youtube: {
    name: 'YouTube',
    color: 'hover:bg-red-600',
    borderColor: 'group-hover:border-red-500',
    icon: ICONS.youtube,
    bgClass: 'hover:from-red-600 hover:to-red-700'
  },
  spotify: {
    name: 'Spotify',
    color: 'hover:bg-green-600',
    borderColor: 'group-hover:border-green-500',
    icon: ICONS.spotify,
    bgClass: 'hover:from-green-500 hover:to-green-700'
  },
  appleMusic: {
    name: 'Apple Music',
    color: 'hover:bg-pink-600',
    borderColor: 'group-hover:border-pink-500',
    icon: ICONS.apple,
    bgClass: 'hover:from-pink-500 hover:to-red-500'
  },
  amazonMusic: {
    name: 'Amazon Music',
    color: 'hover:bg-cyan-700',
    borderColor: 'group-hover:border-cyan-500',
    icon: ICONS.amazon,
    bgClass: 'hover:from-cyan-600 hover:to-blue-700'
  },
  instagram: {
    name: 'Instagram',
    color: 'hover:bg-fuchsia-600',
    borderColor: 'group-hover:border-fuchsia-500',
    icon: ICONS.instagram,
    bgClass: 'hover:from-purple-500 hover:via-pink-500 hover:to-orange-500' // Instagram gradient feel
  },
};

const PlatformButton: React.FC<PlatformButtonProps> = ({ platform, url }) => {
  const config = PLATFORM_CONFIG[platform];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex items-center justify-between w-full p-4 mb-3 bg-slate-800 border border-slate-700 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl overflow-hidden`}
    >
      {/* Background Hover Effect */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r ${config.bgClass}`}></div>

      <div className="relative z-10 flex items-center">
        <div className={`mr-4 p-2 bg-slate-900/50 rounded-lg text-white group-hover:text-white transition-colors`}>
           {config.icon}
        </div>
        <span className="font-semibold text-lg text-slate-100 group-hover:text-white">
          {config.name}
        </span>
      </div>

      <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
         </svg>
      </div>
    </a>
  );
};

export default PlatformButton;
