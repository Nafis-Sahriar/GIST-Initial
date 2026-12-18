import Link from "next/link";
import { FiClock, FiCalendar, FiArrowRight, FiAlertCircle, FiUser } from "react-icons/fi";
import { getBlogs } from "@/lib/api/ServerFetch";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Insights & Blogs | Greenery Institute",
  description: "Read the latest insights, news, and technical articles on renewable energy.",
};

export default async function BlogsPage() {
  let blogs = [];
  let hasError = false;

  try {
    blogs = await getBlogs();
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-ivory selection:bg-brand-forest selection:text-brand-white">
      <div className="w-[90%] max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
            Insights & Articles
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-4 sm:mb-6">
            Our Latest <span className="text-brand-forest">Blogs.</span>
          </h1>
          <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed font-normal">
            Explore expert articles, technical deep-dives, and industry news on solar PV, EV charging, and a sustainable energy future.
          </p>
        </div>

        {/* Empty State Check */}
        {hasError || !blogs || blogs.length === 0 ? (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-10 sm:p-16 text-center max-w-2xl mx-auto shadow-xs">
            <div className="w-14 h-14 mx-auto bg-brand-ivory rounded-xl border border-brand-sage flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-brand-forest" />
            </div>
            <h3 className="text-xl font-semibold text-brand-charcoal mb-3">No Blogs Available</h3>
            <p className="text-sm text-brand-charcoal/75 mb-8 max-w-md mx-auto">
              We are currently preparing new insights. Please check back shortly.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand-sage bg-brand-white text-brand-charcoal font-semibold hover:bg-brand-ivory transition-colors"
            >
              Return to Homepage
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {blogs.map((blog, idx) => (
              <ScrollReveal key={blog.id} delay={(idx % 3) * 0.06}>
                <div className="group flex flex-col lg:flex-row bg-brand-white rounded-xl border border-brand-sage shadow-xs hover:border-brand-forest/40 transition-colors duration-200 overflow-hidden">
                  <div className="w-full lg:w-2/5 h-64 lg:h-auto relative overflow-hidden bg-brand-ivory shrink-0">
                    {blog.featured_image_url ? (
                      <img
                        src={blog.featured_image_url}
                        alt={blog.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FiAlertCircle className="w-8 h-8 text-brand-charcoal/40" />
                    </div>
                  )}
                </div>

                <div className="w-full lg:w-3/5 p-6 sm:p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    {blog.category && (
                      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
                        {blog.category}
                      </span>
                    )}
                    {blog.reading_time && (
                      <span className="flex items-center gap-1.5 text-xs text-brand-charcoal/60 font-medium">
                        <FiClock className="w-3.5 h-3.5" />
                        {blog.reading_time}
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-semibold text-brand-charcoal mb-4 leading-snug group-hover:text-brand-forest transition-colors">
                    {blog.title}
                  </h2>

                  <p className="text-brand-charcoal/75 leading-relaxed mb-6 line-clamp-3">
                    {blog.short_description}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-brand-sage">
                    <div className="flex items-center gap-3">
                      {blog.author?.image_url ? (
                        <img
                          src={blog.author.image_url}
                          alt={blog.author.name}
                          loading="lazy"
                          decoding="async"
                          className="w-10 h-10 rounded-full object-cover border border-brand-sage"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-brand-ivory flex items-center justify-center border border-brand-sage">
                          <FiUser className="w-4 h-4 text-brand-charcoal/50" />
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-semibold text-brand-charcoal">
                          {blog.author?.name || "Greenery Institute"}
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-brand-charcoal/60 mt-0.5">
                          <FiCalendar className="w-3 h-3" />
                          <span>{blog.published_at}</span>
                        </div>
                      </div>
                    </div>

                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-5 py-2.5 text-sm font-semibold text-brand-white transition-colors duration-200"
                    >
                      <span>Read Now</span>
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
