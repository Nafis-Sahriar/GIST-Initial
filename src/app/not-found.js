import Link from "next/link";
import { FiHome } from "react-icons/fi";

export const metadata = {
  title: "404 - Page Not Found | GIST",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-ivory flex items-center justify-center">
      <div className="w-[90%] max-w-2xl mx-auto">
        <div className="bg-brand-white border border-brand-sage rounded-2xl p-10 sm:p-16 text-center shadow-xs">
          <h1 className="text-7xl sm:text-8xl font-bold text-brand-forest mb-3 tracking-tight">
            404
          </h1>

          <h2 className="text-2xl sm:text-3xl font-semibold text-brand-charcoal mb-4">
            Page Not Found
          </h2>

          <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed mb-10 max-w-sm mx-auto">
            The page you are looking for doesn&apos;t exist, has been moved, or is temporarily unavailable.
          </p>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-6 py-3 font-semibold text-brand-white transition-colors duration-200"
          >
            <FiHome className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
