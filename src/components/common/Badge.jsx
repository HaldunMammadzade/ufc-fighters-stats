import React from 'react';

export function Badge({ children, variant = 'default' }) {
  const variants = {
    default: 'border-white/10 bg-white/5 text-white/80',
    success: 'border-green-500/30 bg-green-500/10 text-green-300',
    warning: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-300',
    danger: 'border-red-500/30 bg-red-500/10 text-red-300',
    info: 'border-blue-500/30 bg-blue-500/10 text-blue-300'
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${variants[variant]}`}>
      {children}
    </span>
  );
}