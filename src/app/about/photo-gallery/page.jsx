import GalleryGrid from "@/components/Gallery/GalleryGrid";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getGalleryImages } from "@/lib/api/ServerFetch";
import { FiAlertCircle } from "react-icons/fi";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Photo Gallery | GIST",
  description: "Explore the campus, facilities, and events at Greenery Institute of Science & Technology.",
};

export default async function PhotoGalleryPage() {
  let galleryData = [];
  let hasError = false;

  try {
    galleryData = await getGalleryImages();

    if (galleryData?.length) {
      galleryData.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }
  } catch (error) {
    console.error("Failed to fetch gallery:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 sm:pb-24 bg-brand-ivory">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="mb-12 sm:mb-16 max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
            GIST Photo Gallery
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-4">
            A glimpse inside <span className="text-brand-forest">our ecosystem.</span>
          </h1>
          <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed font-normal">
            Explore our state-of-the-art labs, campus life, and the hands-on training environments shaping the next generation of engineers.
          </p>
        </div>

        {hasError || !galleryData?.length ? (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-10 text-center shadow-xs max-w-2xl mx-auto">
            <div className="w-14 h-14 mx-auto bg-brand-ivory rounded-xl border border-brand-sage flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-brand-forest" />
            </div>
            <h3 className="text-xl font-semibold text-brand-charcoal mb-2">Gallery Unavailable</h3>
            <p className="text-brand-charcoal/75">We are currently unable to load the image gallery. Please check back later.</p>
          </div>
        ) : (
          <ScrollReveal>
            <GalleryGrid galleryData={galleryData} />
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
