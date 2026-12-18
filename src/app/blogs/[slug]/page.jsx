import Link from "next/link";
import { notFound } from "next/navigation";
import { FiClock, FiCalendar, FiUser, FiArrowLeft, FiTag } from "react-icons/fi";
import { getBlogs } from "@/lib/api/ServerFetch";
import FeaturedImageModal from "@/components/blog/FeaturedImageModal";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default async function BlogDetailsPage({ params }) {
  const { slug } = await params;

  const blogs = await getBlogs();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-ivory selection:bg-brand-forest selection:text-brand-white">
      <div className="w-[90%] max-w-4xl mx-auto">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-forest hover:text-brand-forest-dark mb-10 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to all blogs
        </Link>

        <header className="mb-10 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mb-5">
            {blog.category && (
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
                {blog.category}
              </span>
            )}
            {blog.reading_time && (
              <span className="flex items-center gap-1.5 text-sm text-brand-charcoal/60 font-medium">
                <FiClock className="w-4 h-4" />
                {blog.reading_time}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-charcoal leading-[1.2] tracking-tight mb-8">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 py-6 border-y border-brand-sage">
            {blog.author?.image_url ? (
              <img
                src={blog.author.image_url}
                alt={blog.author.name}
                className="w-12 h-12 rounded-full object-cover border border-brand-sage"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-brand-white flex items-center justify-center border border-brand-sage">
                <FiUser className="w-5 h-5 text-brand-charcoal/50" />
              </div>
            )}
            <div className="text-left">
              <p className="text-base font-semibold text-brand-charcoal">
                {blog.author?.name || "Greenery Institute"}
              </p>
              <div className="flex items-center gap-2 text-sm text-brand-charcoal/60 mt-0.5">
                <FiCalendar className="w-4 h-4" />
                <span>Published on {blog.published_at}</span>
              </div>
            </div>
          </div>
        </header>

        <FeaturedImageModal imageUrl={blog.featured_image_url} altText={blog.title} />

        <ScrollReveal>
          <article className="max-w-none">
          {blog.content?.introduction && (
            <p className="text-xl text-brand-charcoal leading-relaxed font-medium mb-12">
              {blog.content.introduction}
            </p>
          )}

          {blog.content?.sections?.map((section, index) => (
            <div key={index} className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-charcoal mb-5">
                {section.heading}
              </h2>
              <p className="text-lg text-brand-charcoal/75 leading-relaxed">
                {section.paragraph}
              </p>
            </div>
          ))}

          {blog.content?.conclusion && (
            <div className="mt-12 p-8 sm:p-10 bg-brand-white border border-brand-sage border-l-4 border-l-brand-gold rounded-xl shadow-xs">
              <h3 className="text-xl font-semibold text-brand-charcoal mb-4">Conclusion</h3>
              <p className="text-lg text-brand-charcoal/75 leading-relaxed m-0">
                {blog.content.conclusion}
              </p>
            </div>
          )}
          </article>
        </ScrollReveal>

        {blog.tags && blog.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-brand-sage flex flex-wrap items-center gap-3">
            <FiTag className="w-4 h-4 text-brand-charcoal/50" />
            {blog.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-brand-white border border-brand-sage text-brand-charcoal/75 text-sm font-medium rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
