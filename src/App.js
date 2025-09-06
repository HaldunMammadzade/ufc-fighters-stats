// src/App.js
import React, { useState, useMemo } from 'react';
import { useDebounce, useApi } from './hooks/useDebounce';
import { fetchAllFighters, searchFighters, filterByCategory, filterByStatus } from './services/api';
import { FighterCard } from './components/fighter/FighterCard';
import { FighterDetails } from './components/fighter/FighterDetails';
import { Badge } from './components/common/Badge';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { ErrorMessage } from './components/common/ErrorMessage';
import { EmptyState } from './components/common/EmptyState';

function App() {
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFighterId, setSelectedFighterId] = useState(null);
  const [activeTab, setActiveTab] = useState('search');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Debounced search
  const debouncedQuery = useDebounce(searchQuery, 300);

  // API data fetching
  const { data: fighters, loading, error, refetch } = useApi(fetchAllFighters, []);

  // Memoized filtered fighters list
  const filteredFighters = useMemo(() => {
    if (!fighters) return [];

    let result = Object.entries(fighters);

    // Apply search filter
    if (debouncedQuery) {
      result = searchFighters(Object.fromEntries(result), debouncedQuery);
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      result = result.filter(([id, fighter]) => 
        fighter.category === selectedCategory
      );
    }

    // Apply status filter
    if (selectedStatus !== 'all') {
      result = result.filter(([id, fighter]) => 
        fighter.status?.toLowerCase().includes(selectedStatus.toLowerCase())
      );
    }

    return result.slice(0, 50);
  }, [fighters, debouncedQuery, selectedCategory, selectedStatus]);

  // Get unique categories for filter
  const categories = useMemo(() => {
    if (!fighters) return [];
    const cats = new Set(Object.values(fighters).map(f => f.category).filter(Boolean));
    return Array.from(cats).sort();
  }, [fighters]);

  // Get unique statuses for filter
  const statuses = useMemo(() => {
    if (!fighters) return [];
    const stats = new Set(Object.values(fighters).map(f => f.status).filter(Boolean));
    return Array.from(stats).sort();
  }, [fighters]);

  const handleFighterSelect = (fighterId) => {
    setSelectedFighterId(fighterId);
  };

  const handleBackToList = () => {
    setSelectedFighterId(null);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black to-zinc-900 p-4 md:p-8 font-sans">
      {/* Header */}
      <header className="mx-auto flex max-w-7xl items-center justify-between pb-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-red-600 px-3 py-2 text-sm font-bold text-white">
            MMA
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-white md:text-2xl">
            Döyüşçü Axtarışı
          </h1>
        </div>
        
        <nav className="flex gap-2">
          <button
            onClick={() => setActiveTab('search')}
            className={`rounded-xl px-4 py-2 text-sm transition-colors ${
              activeTab === 'search' 
                ? 'bg-white/15 text-white' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            🔍 Axtarış
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`rounded-xl px-4 py-2 text-sm transition-colors ${
              activeTab === 'favorites' 
                ? 'bg-white/15 text-white' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            ⭐ Seçilmişlər
          </button>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl">
        {activeTab === 'search' && (
          <div className="grid gap-6 lg:grid-cols-[1fr,420px]">
            {/* Sol tərəf - Axtarış və siyahı */}
            <div className="space-y-6">
              {/* Search və Filter controls */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-red-500/70"
                    placeholder="Döyüşçü axtar... (məs: Conor McGregor)"
                  />
                  {filteredFighters.length > 0 && (
                    <Badge>{filteredFighters.length} nəticə</Badge>
                  )}
                </div>

                {/* Filter controls */}
                <div className="flex flex-wrap gap-2">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-500/70"
                  >
                    <option value="all">Bütün kateqoriyalar</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>

                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-red-500/70"
                  >
                    <option value="all">Bütün statuslar</option>
                    {statuses.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>

                  {(selectedCategory !== 'all' || selectedStatus !== 'all') && (
                    <button
                      onClick={() => {
                        setSelectedCategory('all');
                        setSelectedStatus('all');
                      }}
                      className="rounded-xl bg-red-500/20 px-3 py-2 text-sm text-red-300 hover:bg-red-500/30 transition-colors"
                    >
                      Filtri təmizlə
                    </button>
                  )}
                </div>
              </div>

              {/* Loading state */}
              {loading && (
                <div className="flex justify-center py-12">
                  <LoadingSpinner size="lg" />
                </div>
              )}

              {/* Error state */}
              {error && (
                <ErrorMessage message={error} onRetry={refetch} />
              )}

              {/* Fighters list */}
              {!loading && !error && (
                <div className="grid gap-3">
                  {filteredFighters.length === 0 ? (
                    <EmptyState
                      title="Heç bir nəticə tapılmadı"
                      description="Axtarış şərtlərinizi dəyişərək yenidən cəhd edin."
                      icon="🔍"
                    />
                  ) : (
                    filteredFighters.map(([id, fighter]) => (
                      <FighterCard
                        key={id}
                        fighter={{ ...fighter, id }}
                        onClick={handleFighterSelect}
                      />
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Sağ tərəf - Detallar */}
            <div className="order-first lg:order-none">
              {selectedFighterId ? (
                <FighterDetails
                  fighterId={selectedFighterId}
                  onBack={handleBackToList}
                />
              ) : (
                <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
                  <div className="mb-4 text-5xl">🥊</div>
                  <div className="mb-2 text-lg font-semibold text-white">
                    Döyüşçü seç
                  </div>
                  <p className="max-w-md text-sm text-white/70">
                    Soldakı siyahıdan bir döyüşçünü seçərək bütün məlumatlarını bu hissədə görə bilərsən.
                  </p>
                  
                  {/* Quick stats */}
                  {fighters && (
                    <div className="mt-6 grid grid-cols-2 gap-3 text-center">
                      <div className="rounded-xl bg-white/5 p-3">
                        <div className="text-2xl font-bold text-white">
                          {Object.keys(fighters).length}
                        </div>
                        <div className="text-xs text-white/70">Ümumi döyüşçü</div>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3">
                        <div className="text-2xl font-bold text-white">
                          {categories.length}
                        </div>
                        <div className="text-xs text-white/70">Kateqoriya</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Favorites Tab */}
        {activeTab === 'favorites' && (
          <div className="flex flex-col items-center justify-center min-h-[400px] rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="mb-4 text-5xl">⭐</div>
            <div className="mb-2 text-lg font-semibold text-white">
              Seçilmiş döyüşçülər
            </div>
            <p className="max-w-md text-sm text-white/70 text-center">
              Bu funksiya tezliklə əlavə olunacaq. Sevimli döyüşçülərinizi burada saxlaya biləcəksiniz.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mx-auto mt-12 max-w-7xl text-center">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs text-white/50 mb-2">
            📊 Məlumat mənbəyi: Octagon API
          </div>
          <div className="text-xs text-white/40">
            Bu demo real vaxt məlumatları istifadə edir və performans üçün optimallaşdırılıb.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;