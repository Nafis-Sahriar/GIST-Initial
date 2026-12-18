"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronDown } from "react-icons/fi";

const ABOUT_COLUMNS = [
  {
    heading: "Leadership & Story",
    links: [
      { label: "Administration & Leadership", href: "/about/administration" },
      { label: "Origin Story", href: "/about/origin-story" },
    ],
  },
  {
    heading: "Campus & Milestones",
    links: [
      { label: "Events & Milestones", href: "/about/progress" },
      { label: "Photo Gallery", href: "/about/photo-gallery" },
    ],
  },
];

const STRENGTH_COLUMNS = [
  {
    heading: "Academics & Career",
    links: [
      { label: "Strength Overview", href: "/our-strength" },
      { label: "Curriculum", href: "/curriculum" },
      { label: "Career Pathways", href: "/career" },
      { label: "Industry Collaboration", href: "/partners" },
    ],
  },
  {
    heading: "Community & Batches",
    links: [
      { label: "Completed Batches", href: "/completed-batches" },
      { label: "Our Alumni", href: "/alumni" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Success Stories", href: "/success-stories" },
    ],
  },
  {
    heading: "Institutional Pillars",
    links: [
      { label: "Infrastructure", href: "/our-strength#infrastructure" },
      { label: "Market Landscape", href: "/our-strength#market-landscape" },
      { label: "Governance", href: "/our-strength#governance" },
      { label: "Sustainability", href: "/our-strength#sustainability" },
      { label: "Development Roadmap", href: "/our-strength#development-roadmap" },
      { label: "Technical Glossary", href: "/our-strength#technical-glossary" },
    ],
  },
];

const MEGA_MENUS = {
  about: {
    columns: ABOUT_COLUMNS,
    gridClass: "grid-cols-2",
    maxWidthClass: "max-w-2xl",
  },
  strength: {
    columns: STRENGTH_COLUMNS,
    gridClass: "grid-cols-3",
    maxWidthClass: "max-w-5xl",
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimerRef = useRef(null);

  // Close menus automatically when route changes
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveMegaMenu(null);
    setIsMobileMenuOpen(false);
    setActiveAccordion(null);
  }

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMegaMenu = useCallback(
    (menuKey) => {
      clearCloseTimer();
      setActiveMegaMenu(menuKey);
    },
    [clearCloseTimer]
  );

  const scheduleCloseMegaMenu = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 120);
  }, [clearCloseTimer]);

  const closeAllMenus = useCallback(() => {
    clearCloseTimer();
    setActiveMegaMenu(null);
    setIsMobileMenuOpen(false);
    setActiveAccordion(null);
  }, [clearCloseTimer]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeAllMenus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeAllMenus]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  const toggleAccordion = (name) => {
    setActiveAccordion((prev) => (prev === name ? null : name));
  };

  const hasDarkHero =
    pathname === "/" ||
    pathname === "/flagship-program" ||
    (pathname.startsWith("/courses/") && pathname !== "/courses") ||
    (pathname.startsWith("/completed-batches/") &&
      pathname !== "/completed-batches");

  const isTransparent =
    hasDarkHero && !isScrolled && !activeMegaMenu && !isMobileMenuOpen;

  const isElevated = isScrolled || activeMegaMenu !== null || isMobileMenuOpen;

  const isExactActive = (path) => pathname === path;
  const isAboutActive = pathname.startsWith("/about");
  const isStrengthActive =
    pathname === "/our-strength" ||
    pathname === "/curriculum" ||
    pathname === "/career" ||
    pathname === "/partners" ||
    pathname.startsWith("/completed-batches") ||
    pathname === "/alumni" ||
    pathname === "/testimonials" ||
    pathname === "/success-stories";

  const navLinkClass = (active) => {
    if (isTransparent) {
      return active
        ? "relative py-1 text-sm text-brand-white font-medium transition-colors duration-200"
        : "relative py-1 text-sm text-brand-white/90 font-normal hover:text-brand-white transition-colors duration-200";
    }
    return active
      ? "relative py-1 text-sm text-brand-forest font-semibold transition-colors duration-200"
      : "relative py-1 text-sm text-brand-charcoal font-normal hover:text-brand-forest transition-colors duration-200";
  };

  const activeIndicator = (active) =>
    active ? (
      <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-brand-gold" />
    ) : null;

  const chevronClass = (active, isOpen) =>
    `w-3.5 h-3.5 transition-all duration-200 ${isOpen ? "rotate-180" : ""} ${
      isTransparent
        ? "text-brand-white/80"
        : active || isOpen
          ? "text-brand-forest"
          : "text-brand-charcoal/60"
    }`;

  const currentMenuConfig = activeMegaMenu ? MEGA_MENUS[activeMegaMenu] : null;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isTransparent
          ? "bg-transparent border-b-0"
          : `bg-brand-white border-b border-brand-sage ${isElevated ? "shadow-sm" : ""}`
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="w-[92%] max-w-7xl mx-auto h-20 sm:h-24 flex items-center justify-between gap-4"
      >
        {/* Left: Brand */}
        <div className="shrink-0">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={closeAllMenus}
          >
            <img
              src="/greenery-logo.jpeg"
              alt="GIST Logo"
              className={`w-11 h-11 sm:w-13 sm:h-13 rounded-full object-cover transition-all duration-300 ${
                isTransparent
                  ? "bg-brand-white p-0.5"
                  : "border border-brand-sage"
              }`}
            />
            <div className="flex flex-col">
              <span
                className={`text-lg sm:text-xl md:text-2xl font-bold leading-none tracking-tight transition-colors duration-300 ${
                  isTransparent ? "text-brand-white" : "text-brand-charcoal"
                }`}
              >
                Greenery Institute
              </span>
              <span
                className={`text-[11px] sm:text-xs font-normal leading-tight tracking-wide mt-1 transition-colors duration-300 ${
                  isTransparent ? "text-brand-white/85" : "text-brand-charcoal/65"
                }`}
              >
                of Science and Technology
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Nav Links */}
        <div className="hidden xl:flex items-center gap-6">
          <Link
            href="/"
            className={navLinkClass(isExactActive("/"))}
            onClick={closeAllMenus}
          >
            <span>Home</span>
            {activeIndicator(isExactActive("/"))}
          </Link>

          <Link
            href="/flagship-program"
            className={navLinkClass(isExactActive("/flagship-program"))}
            onClick={closeAllMenus}
          >
            <span>Flagship Program</span>
            {activeIndicator(isExactActive("/flagship-program"))}
          </Link>

          {/* About Mega-Menu Trigger */}
          <div
            className="flex items-center h-full"
            onMouseEnter={() => openMegaMenu("about")}
            onMouseLeave={scheduleCloseMegaMenu}
          >
            <Link
              href="/about/administration"
              className={`inline-flex items-center gap-1 ${navLinkClass(
                isAboutActive || activeMegaMenu === "about"
              )}`}
              aria-expanded={activeMegaMenu === "about"}
              aria-haspopup="true"
              onClick={closeAllMenus}
            >
              <span>About</span>
              <FiChevronDown
                className={chevronClass(
                  isAboutActive,
                  activeMegaMenu === "about"
                )}
              />
              {activeIndicator(isAboutActive)}
            </Link>
          </div>

          <Link
            href="/courses"
            className={navLinkClass(pathname.startsWith("/courses"))}
            onClick={closeAllMenus}
          >
            <span>Courses</span>
            {activeIndicator(pathname.startsWith("/courses"))}
          </Link>

          <Link
            href="/trainers"
            className={navLinkClass(pathname.startsWith("/trainers"))}
            onClick={closeAllMenus}
          >
            <span>Trainers</span>
            {activeIndicator(pathname.startsWith("/trainers"))}
          </Link>

          {/* Our Strength Mega-Menu Trigger */}
          <div
            className="flex items-center h-full"
            onMouseEnter={() => openMegaMenu("strength")}
            onMouseLeave={scheduleCloseMegaMenu}
          >
            <Link
              href="/our-strength"
              className={`inline-flex items-center gap-1 ${navLinkClass(
                isStrengthActive || activeMegaMenu === "strength"
              )}`}
              aria-expanded={activeMegaMenu === "strength"}
              aria-haspopup="true"
              onClick={closeAllMenus}
            >
              <span>Our Strength</span>
              <FiChevronDown
                className={chevronClass(
                  isStrengthActive,
                  activeMegaMenu === "strength"
                )}
              />
              {activeIndicator(isStrengthActive)}
            </Link>
          </div>

          <Link
            href="/blogs"
            className={navLinkClass(pathname.startsWith("/blogs"))}
            onClick={closeAllMenus}
          >
            <span>Blogs</span>
            {activeIndicator(pathname.startsWith("/blogs"))}
          </Link>

          <Link
            href="/faq"
            className={navLinkClass(isExactActive("/faq"))}
            onClick={closeAllMenus}
          >
            <span>FAQ</span>
            {activeIndicator(isExactActive("/faq"))}
          </Link>
        </div>

        {/* Right: Desktop CTAs */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <Link
            href="/freeBook"
            onClick={closeAllMenus}
            className={`text-sm font-normal px-3 py-2 rounded-lg transition-colors ${
              isTransparent
                ? "text-brand-white/90 hover:text-brand-white hover:bg-brand-white/10"
                : "text-brand-charcoal hover:text-brand-forest hover:bg-brand-ivory"
            }`}
          >
            Get Free Book
          </Link>
          <Link
            href="/enroll"
            onClick={closeAllMenus}
            className={`text-sm font-medium px-5 py-2.5 rounded-lg transition-colors ${
              isTransparent
                ? "border border-brand-white/60 bg-transparent hover:bg-brand-white hover:text-brand-charcoal text-brand-white"
                : "bg-brand-forest hover:bg-brand-forest-dark border border-brand-forest text-brand-white"
            }`}
          >
            Enroll Now
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <div className="xl:hidden flex items-center">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className={`focus:outline-none p-2 rounded-lg transition-colors ${
              isTransparent
                ? "text-brand-white hover:bg-brand-white/10"
                : "text-brand-charcoal hover:bg-brand-ivory"
            }`}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.75"
                d={
                  isMobileMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Desktop Multi-Column Mega-Menu Panel */}
      <div
        className={`hidden xl:block absolute top-full left-0 right-0 z-40 transition-all duration-200 ease-out ${
          currentMenuConfig
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-1 pointer-events-none"
        }`}
        onMouseEnter={clearCloseTimer}
        onMouseLeave={scheduleCloseMegaMenu}
      >
        {currentMenuConfig && (
          <div className={`w-[92%] ${currentMenuConfig.maxWidthClass} mx-auto`}>
            <div className="bg-brand-white border border-t-0 border-brand-sage rounded-b-2xl shadow-xl shadow-brand-charcoal/10 px-8 py-8">
              <div
                className={`grid ${currentMenuConfig.gridClass} divide-x divide-brand-sage`}
              >
                {currentMenuConfig.columns.map((column) => (
                  <div
                    key={column.heading}
                    className="px-6 first:pl-0 last:pr-0"
                  >
                    <p className="text-sm font-semibold text-brand-charcoal pb-3 mb-4 border-b border-brand-sage">
                      {column.heading}
                    </p>
                    <ul className="space-y-2.5">
                      {column.links.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={closeAllMenus}
                            className="block text-sm text-brand-charcoal/75 hover:text-brand-forest hover:underline underline-offset-4 transition-colors"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Responsive Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-brand-white border-b border-brand-sage max-h-[calc(100svh-5rem)] overflow-y-auto overscroll-contain shadow-sm">
          <div className="w-[92%] max-w-7xl mx-auto py-4 pb-6 space-y-1">
            <Link
              href="/"
              onClick={closeAllMenus}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-brand-charcoal hover:text-brand-forest transition-colors"
            >
              Home
            </Link>
            <Link
              href="/flagship-program"
              onClick={closeAllMenus}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-brand-charcoal hover:text-brand-forest transition-colors"
            >
              Flagship Program
            </Link>
            <Link
              href="/courses"
              onClick={closeAllMenus}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-brand-charcoal hover:text-brand-forest transition-colors"
            >
              Courses
            </Link>
            <Link
              href="/trainers"
              onClick={closeAllMenus}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-brand-charcoal hover:text-brand-forest transition-colors"
            >
              Trainers
            </Link>

            {/* Mobile About Accordion */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion("about")}
                aria-expanded={activeAccordion === "about"}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-brand-charcoal hover:text-brand-forest transition-colors flex justify-between items-center"
              >
                <span>About</span>
                <FiChevronDown
                  className={`w-4 h-4 text-brand-charcoal/50 transition-transform duration-200 ${
                    activeAccordion === "about" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeAccordion === "about" && (
                <div className="pl-4 pr-2 py-2 mt-1 space-y-3 bg-brand-white rounded-lg border border-brand-sage">
                  {ABOUT_COLUMNS.map((col) => (
                    <div key={col.heading}>
                      <p className="px-2 pb-1.5 mb-1.5 text-xs font-bold uppercase tracking-wider text-brand-forest border-b border-brand-sage">
                        {col.heading}
                      </p>
                      <div className="space-y-1">
                        {col.links.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeAllMenus}
                            className="block px-2 py-1.5 rounded-md text-sm text-brand-charcoal/80 hover:text-brand-forest transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Our Strength Accordion */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion("strength")}
                aria-expanded={activeAccordion === "strength"}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-brand-charcoal hover:text-brand-forest transition-colors flex justify-between items-center"
              >
                <span>Our Strength</span>
                <FiChevronDown
                  className={`w-4 h-4 text-brand-charcoal/50 transition-transform duration-200 ${
                    activeAccordion === "strength" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeAccordion === "strength" && (
                <div className="pl-4 pr-2 py-2 mt-1 space-y-3 bg-brand-white rounded-lg border border-brand-sage">
                  {STRENGTH_COLUMNS.map((col) => (
                    <div key={col.heading}>
                      <p className="px-2 pb-1.5 mb-1.5 text-xs font-bold uppercase tracking-wider text-brand-forest border-b border-brand-sage">
                        {col.heading}
                      </p>
                      <div className="space-y-1">
                        {col.links.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeAllMenus}
                            className="block px-2 py-1.5 rounded-md text-sm text-brand-charcoal/80 hover:text-brand-forest transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blogs"
              onClick={closeAllMenus}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-brand-charcoal hover:text-brand-forest transition-colors"
            >
              Blogs
            </Link>
            <Link
              href="/faq"
              onClick={closeAllMenus}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-brand-charcoal hover:text-brand-forest transition-colors"
            >
              FAQ
            </Link>

            <div className="mt-4 pt-3 border-t border-brand-sage flex flex-col gap-2.5">
              <Link
                href="/freeBook"
                onClick={closeAllMenus}
                className="block w-full text-center rounded-lg border border-brand-sage bg-brand-white px-5 py-2.5 text-sm font-semibold text-brand-charcoal hover:text-brand-forest transition-colors"
              >
                Get Free Book
              </Link>
              <Link
                href="/enroll"
                onClick={closeAllMenus}
                className="block w-full text-center bg-brand-forest hover:bg-brand-forest-dark text-brand-white px-5 py-2.5 rounded-lg transition-colors text-sm font-semibold"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
