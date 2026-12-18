import { getCurriculum } from "@/lib/api/ServerFetch";
import Link from "next/link";
import CurriculumList from "./CurriculumList";
import ScrollReveal from "@/components/ui/ScrollReveal";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Curriculum | GIST",
  description: "Comprehensive 10-module curriculum for Solar PV, EV Charging, BESS, and RE Engineering.",
};

export default async function CurriculumPage() {
  let curriculumData = [];
  let hasError = false;

  try {
    curriculumData = await getCurriculum();
  } catch (error) {
    console.error("Failed to fetch curriculum data:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-16 sm:pb-24 bg-brand-ivory">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10 sm:mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
            GIST Curriculum
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-4 sm:mb-6">
            Comprehensive Engineering <br className="hidden sm:block" />
            <span className="text-brand-forest">Curriculum.</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-brand-charcoal/75 leading-relaxed">
            Designed by industry experts to bridge the gap between academic engineering and hands-on commissioning across 10 specialized modules.
          </p>
        </div>

        {hasError || !curriculumData?.length ? (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-6 sm:p-12 text-center shadow-xs max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold text-brand-charcoal mb-3">Syllabus Currently Unavailable</h3>
            <p className="text-brand-charcoal/75 mb-8 max-w-md mx-auto">
              We are having trouble loading the curriculum details right now. Please try refreshing the page or check back shortly.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand-sage bg-brand-white text-brand-charcoal font-semibold hover:bg-brand-ivory transition-colors"
            >
              Return to Homepage
            </Link>
          </div>
        ) : (
          <ScrollReveal>
            <CurriculumList curriculumData={curriculumData} />
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
