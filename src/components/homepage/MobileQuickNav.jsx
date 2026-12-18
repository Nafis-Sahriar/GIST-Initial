import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";

const quickNavItems = [
  { label: "Courses", href: "/courses" },
  { label: "Trainers", href: "/trainers" },
  { label: "Alumni", href: "/alumni" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Career", href: "/career" },
  { label: "Photo Gallery", href: "/about/photo-gallery" },
];

export default function MobileQuickNav() {
  return (
    <section
      aria-label="Quick navigation"
      className="md:hidden w-full bg-brand-white border-b border-brand-sage"
    >
      <nav className="w-full divide-y divide-brand-sage">
        {quickNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center justify-between px-6 py-6 bg-brand-white active:bg-brand-forest hover:bg-brand-ivory/60 transition-colors duration-150"
          >
            <span className="text-lg font-semibold text-brand-charcoal tracking-tight group-active:text-brand-white transition-colors">
              {item.label}
            </span>

            <span className="w-11 h-11 rounded-full border border-brand-charcoal/25 group-hover:border-brand-forest group-active:border-brand-white/70 flex items-center justify-center text-brand-charcoal group-hover:text-brand-forest group-active:text-brand-white shrink-0 transition-colors">
              <FiChevronRight className="w-5 h-5" strokeWidth={1.75} />
            </span>
          </Link>
        ))}
      </nav>
    </section>
  );
}
