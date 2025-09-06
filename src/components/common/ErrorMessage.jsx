export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-center">
      <div className="text-red-300 mb-2">⚠️ Xəta baş verdi</div>
      <div className="text-red-200 text-sm mb-3">{message}</div>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="text-sm bg-red-500/20 text-red-200 px-3 py-1 rounded-lg hover:bg-red-500/30 transition-colors"
        >
          Yenidən cəhd et
        </button>
      )}
    </div>
  );
}