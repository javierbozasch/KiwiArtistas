import React, { useState } from 'react';
import { ICONS } from '../constants';

interface SearchBarProps {
  onSearch: (term: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [term, setTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (term.trim()) {
      onSearch(term);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
        {isLoading ? (
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-500"></div>
        ) : (
          ICONS.search
        )}
      </div>
      <input
        type="text"
        className="block w-full pl-12 pr-4 py-4 bg-slate-800 border-2 border-slate-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-lg text-lg"
        placeholder="Busca un artista (ej. Bad Bunny)"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading || !term.trim()}
        className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-full font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Buscar
      </button>
    </form>
  );
};

export default SearchBar;