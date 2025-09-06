import React from "react";
export function PlaceholderAvatar({ name, size = 'md' }) {
  const sizes = {
    sm: 'h-12 w-12 text-lg',
    md: 'h-20 w-20 text-2xl',
    lg: 'h-40 w-40 text-3xl',
    xl: 'h-60 w-60 text-4xl'
  };

  const initials = React.useMemo(() => {
    if (!name) return "?";
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase())
      .join("");
  }, [name]);

  return (
    <div className={`flex items-center justify-center rounded-2xl bg-gradient-to-br from-red-600/40 to-red-400/30 font-bold text-white ring-1 ring-white/10 ${sizes[size]}`}>
      {initials}
    </div>
  );
}