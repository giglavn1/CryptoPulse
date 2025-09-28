export default function Loading() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-accent/30 border-t-accent rounded-full animate-spin mx-auto mb-4"></div>
        <h2 className="text-xl font-semibold text-text-primary mb-2">Loading CryptoPulse</h2>
        <p className="text-text-secondary">Fetching the latest crypto insights...</p>
      </div>
    </div>
  );
}
