import React, { useEffect, useState } from 'react';
import { fetchFighter } from '../../services/api';
import { StatTile } from '../common/StatTile';
import { Badge } from '../common/Badge';
import { PlaceholderAvatar } from '../common/PlaceholderAvatar';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { ErrorMessage } from '../common/ErrorMessage';

export function FighterDetails({ fighterId, onBack }) {
  const [fighter, setFighter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!fighterId) return;

    let isCancelled = false;

    const loadFighter = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchFighter(fighterId);
        
        if (!isCancelled) {
          setFighter(data);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err.message);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    loadFighter();

    return () => {
      isCancelled = true;
    };
  }, [fighterId]);

  if (loading) {
    return (
      <div className="relative w-full rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="flex items-center justify-center min-h-[400px]">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative w-full rounded-3xl border border-white/10 bg-white/5 p-6">
        <ErrorMessage 
          message={error} 
          onRetry={() => window.location.reload()} 
        />
      </div>
    );
  }

  if (!fighter) return null;

  return (
    <div className="relative w-full rounded-3xl border border-white/10 bg-white/5 p-4 md:p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Döyüşçü məlumatları</h2>
        <button 
          onClick={onBack} 
          className="rounded-xl bg-white/10 px-4 py-2 text-sm text-white transition-colors hover:bg-white/20"
        >
          ← Geri
        </button>
      </div>

      <div className="grid gap-6]">
        {/* Sol tərəf - Şəkil və əsas məlumat */}
        <div className="flex flex-col items-center gap-4">
          {fighter.imgUrl ? (
            <img 
              src={fighter.imgUrl} 
              alt={fighter.name || fighterId} 
              className="h-60 w-60 rounded-2xl object-contain ring-1 ring-white/10 bg-black/40" 
            />
          ) : (
            <PlaceholderAvatar name={fighter.name} size="xl" />
          )}
          
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-1">
              {fighter.name || 'Naməlum döyüşçü'}
            </div>
            {fighter.nickname && (
              <div className="text-lg text-red-300 mb-2">
                "{fighter.nickname}"
              </div>
            )}
            {fighter.category && (
              <Badge variant="info">{fighter.category}</Badge>
            )}
          </div>
        </div>

        {/* Sağ tərəf - Detallar */}
        <div className="grid gap-6">
          {/* Rekord statistikası */}
          <div className="grid grid-cols-3 gap-3">
            <StatTile label="Qələbə" value={fighter.wins} />
            <StatTile label="Məğlubiyyət" value={fighter.losses} />
            <StatTile label="Bərabər" value={fighter.draws} />
          </div>

          {/* Ətraflı məlumatlar */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <InfoTile label="Status" value={fighter.status} />
            <InfoTile label="Doğum yeri" value={fighter.placeOfBirth} />
            <InfoTile label="Məşq mərkəzi" value={fighter.trainsAt} />
            <InfoTile label="Döyüş stili" value={fighter.fightingStyle} />
            <InfoTile label="Yaş" value={fighter.age} />
            <InfoTile label="Boy (düym)" value={fighter.height} />
            <InfoTile label="Çəki (funt)" value={fighter.weight} />
            <InfoTile label="Əl uzunluğu" value={fighter.reach} />
            <InfoTile label="Ayaq uzunluğu" value={fighter.legReach} />
            <InfoTile label="Octagon debütü" value={fighter.octagonDebut} />
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoTile({ label, value }) {
  return (
    <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10 hover:bg-white/10 transition-colors">
      <div className="text-xs text-white/60 mb-1">{label}</div>
      <div className="text-white font-medium">{value ?? "–"}</div>
    </div>
  );
}