import { cleanText } from "@/lib/utils/courseHelpers";

export default function CourseVideoCard({ embedUrl, title }) {
  const safeUrl = cleanText(embedUrl);
  if (!safeUrl) return null;

  const safeTitle = cleanText(title);

  return (
    <div className="bg-brand-white border border-brand-sage rounded-2xl overflow-hidden">
      <div className="px-5 py-3.5 border-b border-brand-sage/80">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-forest">
          Course Preview
        </p>
      </div>

      <div className="relative w-full aspect-video bg-brand-charcoal">
        <iframe
          className="w-full h-full border-0"
          src={safeUrl}
          title={safeTitle ? `${safeTitle} — Course Preview` : "YouTube video player"}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  );
}
