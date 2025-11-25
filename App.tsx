import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import SingerProfile from './components/SingerProfile';
import { searchSinger } from './services/gemini';
import { SearchResult } from './types';

const App: React.FC = () => {
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (term: string) => {
    setLoading(true);
    setError(null);
    setSearchResult(null);

    try {
      const result = await searchSinger(term);
      if (result.data) {
        setSearchResult(result);
      } else {
        setError("No se pudo encontrar información para este artista. Por favor intenta de nuevo.");
      }
    } catch (err) {
      console.error(err);
      setError("Ocurrió un error al obtener los datos. Por favor verifica tu conexión.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-950 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mb-4 tracking-tight">
          KiwiArtistas
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Tu enciclopedia musical instantánea. Encuentra biografías, éxitos y lanzamientos recientes al instante.
        </p>
      </div>

      {/* Search Input */}
      <div className="w-full flex justify-center mb-16">
        <SearchBar onSearch={handleSearch} isLoading={loading} />
      </div>

      {/* Content Area */}
      <div className="w-full max-w-4xl">
        {loading && (
          <div className="flex flex-col items-center justify-center space-y-4 py-20">
             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
             <p className="text-slate-400 animate-pulse">Buscando información del artista...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center max-w-md mx-auto">
            <p className="text-red-400 font-medium">{error}</p>
          </div>
        )}

        {searchResult && searchResult.data && (
           <SingerProfile data={searchResult.data} sources={searchResult.sources} />
        )}
        
        {/* Empty State / Initial View */}
        {!loading && !searchResult && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 opacity-30 mt-10">
                <div className="aspect-video rounded-2xl bg-slate-900 border border-slate-800"></div>
                <div className="aspect-video rounded-2xl bg-slate-900 border border-slate-800"></div>
                <div className="aspect-video rounded-2xl bg-slate-900 border border-slate-800"></div>
            </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-auto pt-20 text-center text-slate-600 text-sm">
        <p>Impulsado por Google Gemini 2.5 Flash</p>
      </footer>
    </div>
  );
};

export default App;