import Link from "next/link";
import { FaFacebook } from "react-icons/fa";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-ivory text-brand-charcoal/75 border-t border-brand-sage pt-16 sm:pt-20 pb-8 selection:bg-brand-forest selection:text-brand-white">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          <div className="flex flex-col">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <img
                src="/greenery-logo.jpeg"
                alt="GIST Logo"
                loading="lazy"
                decoding="async"
                className="w-16 h-16 rounded-full object-cover border border-brand-sage"
              />
              <span className="text-2xl font-bold text-brand-charcoal tracking-tight">
                GIST
              </span>
            </Link>
            <p className="text-sm text-brand-charcoal/75 leading-relaxed mb-6 max-w-xs">
              Bangladesh&apos;s premier institute for green energy education, empowering the next generation of engineers, entrepreneurs, and technicians.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/share/192yh6zXq9/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg bg-brand-white border border-brand-sage flex items-center justify-center text-brand-charcoal/75 hover:text-brand-forest hover:border-brand-forest transition-colors duration-200"
              >
                <FaFacebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-brand-charcoal font-semibold mb-6 tracking-wide">Academics</h3>
            <ul className="space-y-3.5">
              <li>
                <Link href="/flagship-program" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  14-Day Flagship Program
                </Link>
              </li>
              <li>
                <Link href="/curriculum" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  Core Curriculum
                </Link>
              </li>
              <li>
                <Link href="/career" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  Career Pathways
                </Link>
              </li>
              <li>
                <Link href="/completed-batches" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  Completed Batches
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-brand-charcoal font-semibold mb-6 tracking-wide">The Institute</h3>
            <ul className="space-y-3.5">
              <li>
                <Link href="/about/administration" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  About GIST
                </Link>
              </li>
              <li>
                <Link href="/our-strength#infrastructure" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  Campus Infrastructure
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  Industry Collaboration
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  Student Testimonials
                </Link>
              </li>
              <li>
                <Link href="/success-stories" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-brand-charcoal font-semibold mb-6 tracking-wide">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
                <span className="text-sm text-brand-charcoal/75 leading-relaxed">
                  Lift - 8, House - 87, Road - 13,<br />
                  Sector - 10<br />
                  Uttara, Dhaka-1230
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="w-4 h-4 text-brand-forest shrink-0" />
                <a href="tel:+8801717736849" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  +880 1717-736849
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="w-4 h-4 text-brand-forest shrink-0" />
                <a href="mailto:greenery.institute@gmail.com" className="text-sm text-brand-charcoal/75 hover:text-brand-forest transition-colors">
                  greenery.institute@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href="/enroll"
                className="inline-block px-5 py-2.5 rounded-lg bg-brand-forest hover:bg-brand-forest-dark text-brand-white text-sm font-semibold transition-colors duration-200"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-sage flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-charcoal/60">
            &copy; {currentYear} Greenery Institute of Science & Technology. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
