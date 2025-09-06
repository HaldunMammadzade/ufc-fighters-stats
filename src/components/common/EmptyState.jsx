export function EmptyState({ title, description, icon }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center text-white/70">
      {icon && <div className="mb-4 text-4xl">{icon}</div>}
      <div className="mb-2 text-lg font-semibold text-white">{title}</div>
      <p className="max-w-md text-sm">{description}</p>
    </div>
  );
}