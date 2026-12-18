import Link from "next/link";
import { FiAlertCircle } from "react-icons/fi";
import { getFAQs } from "@/lib/api/ServerFetch";
import FaqDropdowns from "@/components/faq/FaqDropdowns";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "FAQ | GIST",
  description: "Everything you need to know before enrolling in Greenery Institute.",
};

export default async function FaqPage() {
  let faqs = [];
  let hasError = false;

  try {
    faqs = await getFAQs();
  } catch (error) {
    console.error("Failed to fetch FAQs:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-ivory">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12 lg:mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
            Frequently Asked Questions
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight">
            Everything you need to <br className="hidden sm:block" />
            know <span className="text-brand-forest">before enrolling.</span>
          </h1>
        </div>

        {hasError || !faqs?.length ? (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-10 text-center shadow-xs max-w-2xl mx-auto mb-20">
            <div className="w-14 h-14 mx-auto bg-brand-ivory rounded-xl border border-brand-sage flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-brand-forest" />
            </div>
            <h3 className="text-xl font-semibold text-brand-charcoal mb-3">FAQs Currently Unavailable</h3>
            <p className="text-brand-charcoal/75 mb-6">
              We are having trouble loading our frequently asked questions.
            </p>
            <Link
              href="/enroll"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-5 py-2.5 text-sm font-semibold text-brand-white transition-colors"
            >
              Contact Our Admissions Team
            </Link>
          </div>
        ) : (
          <ScrollReveal>
            <FaqDropdowns faqs={faqs} />
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
