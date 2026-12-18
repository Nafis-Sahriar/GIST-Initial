import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { FiUser, FiAward } from "react-icons/fi";

export default function AlumniCard({ alumnus }) {
  return (
    <div className="bg-brand-white border border-brand-sage rounded-xl overflow-hidden shadow-xs hover:border-brand-forest/40 transition-colors duration-200 flex flex-col h-full group">
      {/* 1. Image Section */}
      <div className="relative h-56 w-full bg-brand-ivory overflow-hidden shrink-0">
        {alumnus.image ? (
          <img
            src={alumnus.image}
            alt={alumnus.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-brand-ivory text-brand-charcoal/30">
            <FiUser className="w-12 h-12" />
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-brand-charcoal uppercase leading-tight mb-2 line-clamp-1">
          {alumnus.name}
        </h3>

        <div className="mb-3 space-y-2">
          {alumnus.course && (
            <div className="flex items-start gap-1.5 text-sm text-brand-forest font-semibold leading-snug">
              <FiAward className="w-4 h-4 mt-0.5 shrink-0 text-brand-forest" />
              <span className="line-clamp-2">{alumnus.course}</span>
            </div>
          )}

          {alumnus.batch_no && (
            <div className="inline-block px-2.5 py-1 rounded-md bg-brand-sage/45 border border-brand-sage">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-forest">
                Batch {alumnus.batch_no}
              </span>
            </div>
          )}
        </div>

        {alumnus.description && (
          <p className="text-sm text-brand-charcoal/75 leading-normal font-normal mb-4 line-clamp-3">
            {alumnus.description}
          </p>
        )}

        <div className="mt-auto pt-4 border-t border-brand-sage flex items-center justify-between">
          <span className="text-[11px] font-semibold text-brand-charcoal/60 uppercase tracking-wider">
            Connect
          </span>
          <div className="flex gap-2 shrink-0">
            {alumnus.linkedin_url && (
              <a
                href={alumnus.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-brand-sage bg-brand-white text-brand-charcoal/75 flex items-center justify-center hover:bg-brand-ivory hover:text-brand-forest transition-colors duration-200"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="w-3.5 h-3.5" />
              </a>
            )}
            {alumnus.facebook_url && (
              <a
                href={alumnus.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-brand-sage bg-brand-white text-brand-charcoal/75 flex items-center justify-center hover:bg-brand-ivory hover:text-brand-forest transition-colors duration-200"
                aria-label="Facebook Profile"
              >
                <FaFacebook className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
