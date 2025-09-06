import React from 'react';
export function StatTile({ label, value, icon }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-white/5 px-4 py-3 shadow-sm ring-1 ring-white/10 hover:bg-white/10 transition-colors">
      {icon && <div className="mb-1 text-white/70">{icon}</div>}
      <div className="text-2xl font-semibold text-white">{value ?? "–"}</div>
      <div className="text-xs uppercase tracking-wide text-white/70">{label}</div>
    </div>
  );
}