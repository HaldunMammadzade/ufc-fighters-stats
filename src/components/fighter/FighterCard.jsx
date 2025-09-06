import React from 'react';
import { Badge } from '../common/Badge';
import { PlaceholderAvatar } from '../common/PlaceholderAvatar';

export function FighterCard({ fighter, onClick }) {
  const getStatusBadgeVariant = (status) => {
    if (!status) return 'default';
    const s = status.toLowerCase();
    if (s.includes('active')) return 'success';
    if (s.includes('retired')) return 'danger';
    if (s.includes('suspended')) return 'warning';
    return 'info';
  };

  const formatRecord = (wins, losses, draws) => {
    const w = wins || '0';
    const l = losses || '0';
    const d = draws || '0';
    return `${w}-${l}-${d}`;
  };

  return (
    <button
      onClick={() => onClick(fighter.id)}
      className="group flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-red-500/40 hover:bg-white/10 hover:shadow-xl"
    >
      {fighter.imgUrl ? (
        <img
          src={fighter.imgUrl}
          alt={fighter.name}
          className="h-16 w-16 rounded-xl object-contain ring-1 ring-white/10"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
      ) : null}
      <div className="h-16 w-16" style={{ display: fighter.imgUrl ? 'none' : 'flex' }}>
        <PlaceholderAvatar name={fighter.name} size="sm" />
      </div>
      
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 mb-1">
          <div className="truncate text-base font-semibold text-white">
            {fighter.name || 'Naməlum döyüşçü'}
          </div>
          {fighter.status && (
            <Badge variant={getStatusBadgeVariant(fighter.status)}>
              {fighter.status}
            </Badge>
          )}
        </div>
        
        <div className="flex items-center gap-3 text-xs text-white/70">
          <span>{fighter.category || 'Kategori –'}</span>
          <span>•</span>
          <span>Rekord: {formatRecord(fighter.wins, fighter.losses, fighter.draws)}</span>
        </div>
        
        {fighter.nickname && (
          <div className="text-xs text-red-300 mt-1">
            "{fighter.nickname}"
          </div>
        )}
      </div>
      
      <div className="hidden items-center gap-2 md:flex">
        <Badge>Ətraflı</Badge>
        <div className="text-white/40 group-hover:text-white/80 transition-colors">
          →
        </div>
      </div>
    </button>
  );
}