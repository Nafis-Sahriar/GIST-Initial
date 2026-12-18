export default function Loading() {
  return (
    <div className="min-h-screen bg-brand-white flex flex-col items-center justify-center fixed inset-0 z-[100]">
      <div className="relative w-20 h-20 sm:w-24 sm:h-24">
        <div className="absolute inset-0 rounded-full border-4 border-brand-sage border-t-brand-forest animate-spin"></div>

        <div className="absolute inset-2 bg-brand-white rounded-full shadow-xs overflow-hidden flex items-center justify-center p-1">
          <img
            src="/greenery-logo.jpeg"
            alt="Loading GIST..."
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </div>

      <p className="mt-6 text-xs font-semibold text-brand-charcoal uppercase tracking-[0.15em]">
        Loading...
      </p>
    </div>
  );
}
