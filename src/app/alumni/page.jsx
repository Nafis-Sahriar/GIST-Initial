import { getAlumni } from "@/lib/api/ServerFetch";
import AlumniCard from "@/components/AlumniCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FiUsers } from "react-icons/fi";

export const metadata = {
  title: "Our Alumni | GIST",
  description: "Meet the successful graduates of Greenery Institute of Science & Technology.",
};

export default async function AlumniPage() {
  let alumni = [];
  let hasError = false;

  try {
    alumni = await getAlumni();
  } catch (error) {
    console.error("Failed to fetch alumni:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-ivory selection:bg-brand-forest selection:text-brand-white">
      <div className="w-[90%] max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-16 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-4">
            Graduate Network
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight text-brand-charcoal mb-6">
            Meet Our <span className="text-brand-forest">Alumni.</span>
          </h1>
          <p className="text-brand-charcoal/75 max-w-2xl text-base sm:text-lg leading-relaxed mx-auto sm:mx-0">
            Discover the professionals and innovators who have successfully completed their training at the Greenery Institute of Science & Technology.
          </p>
        </div>

        {/* Empty / Error State */}
        {hasError || !alumni || alumni.length === 0 ? (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-10 sm:p-16 text-center max-w-2xl mx-auto shadow-xs">
            <div className="w-16 h-16 mx-auto bg-brand-ivory rounded-xl border border-brand-sage flex items-center justify-center mb-6">
              <FiUsers className="w-7 h-7 text-brand-forest" />
            </div>
            <h2 className="text-2xl font-semibold text-brand-charcoal mb-3">Alumni Profiles Coming Soon</h2>
            <p className="text-brand-charcoal/75">We are currently updating our graduate network directory.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {alumni.map((alumnus, idx) => (
              <ScrollReveal key={alumnus.id} delay={(idx % 4) * 0.06} className="h-full">
                <AlumniCard alumnus={alumnus} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
