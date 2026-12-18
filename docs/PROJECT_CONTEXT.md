# MASTER PROJECT CONTEXT & CODEBASE AUDIT — GREENERY INSTITUTE (`greenery_client`)

> **Audit Date:** 2026-12-18  
> **Repository Root:** `.` (`greenery_client` v0.1.0)  
> **Scope:** Full read-only, file-by-file architectural, visual, data-layer, SEO, and health audit of the live Greenery Institute of Science & Technology (GIST) Next.js App Router website.

---

## 1. Tech Stack, Dependencies, Config & Environment Keys

### Core Versions & Runtime
- **Framework:** Next.js `16.2.11` (App Router, Turbopack build) — [package.json](package.json)
- **UI Runtime:** React `19.2.4`, React DOM `19.2.4` — [package.json](package.json)
- **React Compiler:** Enabled (`reactCompiler: true` in [next.config.mjs](next.config.mjs), paired with `babel-plugin-react-compiler: 1.0.0`)
- **Language:** JavaScript (JSX/MJS — no TypeScript source files or `tsconfig.json`; uses [jsconfig.json](jsconfig.json))
- **Styling:** Tailwind CSS v4 (`tailwindcss: ^4`, `@tailwindcss/postcss: ^4`)
- **Package Manager:** npm (`package-lock.json` present; on Windows PowerShell, `npm.cmd` is used if `npm.ps1` script execution is restricted)
- **Scripts ([package.json](package.json)):**
  - `dev`: `next dev`
  - `build`: `next build`
  - `start`: `next start`
  - `lint`: `eslint`

### Installed Dependencies ([package.json](package.json))

| Package | Version | Type | Category | Status in `src/` |
| --- | --- | --- | --- | --- |
| `next` | `16.2.11` | `dependencies` | Framework / Routing / Fonts | **Active** (`next/link`, `next/navigation`, `next/font/google`) |
| `react` | `19.2.4` | `dependencies` | UI Library | **Active** |
| `react-dom` | `19.2.4` | `dependencies` | DOM / Form Status (`useFormStatus`) | **Active** (`EnrollContactForm.jsx`, `FreeBookForm.jsx`) |
| `@next/third-parties` | `^16.2.11` | `dependencies` | Analytics (`GoogleAnalytics`) | **Active** (`src/app/layout.js`) |
| `framer-motion` | `^12.42.2` | `dependencies` | Motion / Scroll / Carousel Transitions | **Active** (`ScrollReveal.jsx`, `LeadershipSlider.jsx`, `Foreword.jsx`) |
| `react-icons` | `^5.7.0` | `dependencies` | Icon Library (`fi`, `fa`, `ri`) | **Active** (across pages & components) |
| `tailwindcss` | `^4` | `devDependencies` | CSS Utility Framework | **Active** (`src/app/globals.css`) |
| `@tailwindcss/postcss` | `^4` | `devDependencies` | PostCSS Plugin | **Active** (`postcss.config.mjs`) |
| `babel-plugin-react-compiler` | `1.0.0` | `devDependencies` | React Compiler Babel Plugin | **Active** (`next.config.mjs`) |
| `eslint` | `^9` | `devDependencies` | Linter | **Active** (`eslint.config.mjs`) |
| `eslint-config-next` | `16.2.11` | `devDependencies` | Next.js Core Web Vitals ESLint Rules | **Active** (`eslint.config.mjs`) |

### Configuration Files
- **Path Aliases ([jsconfig.json](jsconfig.json)):**
  - `@/*` → `./src/*`
- **Next.js Config ([next.config.mjs](next.config.mjs)):**
  - `reactCompiler: true`
  - `images.remotePatterns`: wildcard `{ protocol: "https", hostname: "**" }` and `{ protocol: "http", hostname: "**" }`
  - `redirects`, `rewrites`, `headers`, `output`, `i18n`: None configured
- **PostCSS Config ([postcss.config.mjs](postcss.config.mjs)):**
  - Registers `@tailwindcss/postcss`
- **ESLint Config ([eslint.config.mjs](eslint.config.mjs)):**
  - Uses `eslint-config-next/core-web-vitals`, ignoring `.next/**`, `out/**`, `build/**`, `next-env.d.ts`.

### Environment Variables & `.gitignore`
- **`.env.example`:** `Not found`
- **`.env`:** Present at repository root (secret values withheld).
- **`.gitignore` ([.gitignore](.gitignore)):** Line 34 ignores `.env*` (covering `.env`, `.env.local`, `.env.*.local`).
- **`process.env.*` References in `src/`:**

| Key | `NEXT_PUBLIC_` | Status | Exact Files Referencing It |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Yes | Active | [src/app/layout.js](src/app/layout.js#L29-L30) |
| `NEXT_PUBLIC_DRF_API_URL` | Yes | Active (with commented blocks for batches & success stories) | [src/lib/api/ServerFetch.js](src/lib/api/ServerFetch.js), [src/lib/actions/ServerAction.js](src/lib/actions/ServerAction.js) |
| `NEXT_PUBLIC_API_URL` | Yes | **Commented-out TODO only** (naming mismatch vs `NEXT_PUBLIC_DRF_API_URL`) | [src/lib/api/ServerFetch.js](src/lib/api/ServerFetch.js#L326), [src/lib/api/ServerFetch.js](src/lib/api/ServerFetch.js#L347) |

---

## 2. Complete Directory & File Tree

*(Excludes `node_modules`, `.next`, `.git`, and `package-lock.json`)*

```text
.
├── .env
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── README.md
├── docs/
│   └── PROJECT_CONTEXT.md
├── public/
│   ├── bannerVideo.mp4
│   ├── Course_Curriculum_Solar_Offline_Batch.pdf
│   ├── Course_Curriculum_Solar_Online_Batch.pdf
│   ├── flagshipBanner.png
│   ├── flagshipProgram.png
│   ├── googlee44d31271f4c842c.html
│   ├── greenery-logo.jpeg
│   ├── heroBanner.png
│   ├── image1.jpg
│   ├── image2.jpg
│   ├── image3.jpg
│   ├── image4.jpg
│   └── image5.jpg
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.js
    │   ├── loading.js
    │   ├── not-found.js
    │   ├── page.js
    │   ├── about/
    │   │   ├── administration/
    │   │   │   └── page.jsx
    │   │   ├── origin-story/
    │   │   │   └── page.jsx
    │   │   ├── photo-gallery/
    │   │   │   └── page.jsx
    │   │   └── progress/
    │   │       └── page.jsx
    │   ├── alumni/
    │   │   └── page.jsx
    │   ├── blogs/
    │   │   ├── page.jsx
    │   │   └── [slug]/
    │   │       └── page.jsx
    │   ├── career/
    │   │   └── page.jsx
    │   ├── completed-batches/
    │   │   ├── page.jsx
    │   │   └── [slug]/
    │   │       └── page.jsx
    │   ├── courses/
    │   │   ├── page.jsx
    │   │   └── [slug]/
    │   │       └── page.jsx
    │   ├── curriculum/
    │   │   ├── CurriculumList.jsx
    │   │   └── page.jsx
    │   ├── enroll/
    │   │   └── page.jsx
    │   ├── faq/
    │   │   └── page.jsx
    │   ├── flagship-program/
    │   │   └── page.jsx
    │   ├── freeBook/
    │   │   └── page.jsx
    │   ├── our-strength/
    │   │   └── page.jsx
    │   ├── partners/
    │   │   └── page.jsx
    │   ├── success-stories/
    │   │   └── page.jsx
    │   ├── testimonials/
    │   │   └── page.jsx
    │   └── trainers/
    │       ├── page.jsx
    │       └── [slug]/
    │           └── page.jsx
    ├── components/
    │   ├── AlumniCard.jsx
    │   ├── about/
    │   │   └── LeadershipSlider.jsx
    │   ├── batches/
    │   │   ├── BatchCard.jsx
    │   │   ├── BatchGallery.jsx
    │   │   └── CompletedBatchesArchive.jsx
    │   ├── blog/
    │   │   └── FeaturedImageModal.jsx
    │   ├── faq/
    │   │   ├── EnrollContactForm.jsx
    │   │   └── FaqDropdowns.jsx
    │   ├── freeBook/
    │   │   └── FreeBookForm.jsx
    │   ├── Gallery/
    │   │   └── GalleryGrid.jsx
    │   ├── homepage/
    │   │   ├── AdmissionCountDown.jsx
    │   │   ├── Banner.jsx
    │   │   ├── CampusPartnerSpotlight.jsx
    │   │   ├── CompletedBatchesSection.jsx
    │   │   ├── CompletedBatchesSlider.jsx
    │   │   ├── Ecosystem.jsx
    │   │   ├── FeaturedCoursesSection.jsx
    │   │   ├── FeaturedCoursesSlider.jsx
    │   │   ├── FeaturedCurriculum.jsx
    │   │   ├── FlagshipTeaser.jsx
    │   │   ├── Foreword.jsx
    │   │   ├── GraduationGallery.jsx
    │   │   ├── MobileQuickNav.jsx
    │   │   ├── OriginStoryShort.jsx
    │   │   ├── PartnerBrandsMarquee.jsx
    │   │   ├── TestimonialSection.jsx
    │   │   └── TestimonialsSlider.jsx
    │   ├── layout/
    │   │   ├── Footer.jsx
    │   │   └── Navbar.jsx
    │   ├── strength/
    │   │   ├── DevelopmentRoadmapSection.jsx
    │   │   ├── GovernanceSection.jsx
    │   │   ├── InfrastructureSection.jsx
    │   │   ├── MarketLandscapeSection.jsx
    │   │   ├── SustainabilitySection.jsx
    │   │   └── TechnicalGlossarySection.jsx
    │   ├── success-stories/
    │   │   └── SuccessStoriesArchive.jsx
    │   ├── ui/
    │   │   └── ScrollReveal.jsx
    │   └── WhatsAppButton/
    │       └── WhatsappButton.jsx
    ├── lib/
    │   ├── actions/
    │   │   └── ServerAction.js
    │   ├── api/
    │   │   └── ServerFetch.js
    │   └── utils/
    │       └── formatBatchDate.js
    └── mock/
        ├── brandPartnersMock.json
        ├── campusPartnerMock.json
        ├── completedBatchesMock.json
        ├── curriculumMock.json
        ├── faqMock.json
        ├── flagshipMock.json
        ├── futureCoursesMock.json
        ├── galleryMock.json
        ├── partnersMock.json
        ├── progressMock.json
        ├── successStoriesMock.json
        └── testimonialsMock.json
```

*(Note: No nested `layout.*`, `template.*`, `error.*`, or `app/api/**/route.*` files exist.)*

---

## 3. Global Shell, Navigation & Page-by-Page Inventory

### Root Layout & Global Chrome
- **Root Layout ([src/app/layout.js](src/app/layout.js)):** Server Component.
  - **Font:** `Outfit` via `next/font/google` (`subsets: ["latin"]`), applied via `${outfit.className}`.
  - **`<html>` attributes/classes:** `lang="en" data-theme="light" className=" ${outfit.className} h-full antialiased scroll-smooth"`.
  - **`<body>` classes:** `min-h-full flex flex-col`.
  - **Default Metadata:** `title: "Greenery Institute"`, `description: "Bangladesh's first Science and Technology Institute dedicated to Solar PV and EV Charging Technology, powered by Greenery Energy Solution."`.
  - **Child Wrapper Structure:** `<Navbar />` → `<main className="flex-1">{children}</main>` → `<Footer />` → conditional `<GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />` → `<WhatsAppButton />`.
  - **Nested Layouts:** `Not found`.
- **Global Loading UI ([src/app/loading.js](src/app/loading.js)):** Fixed full-screen pure-white overlay (`bg-brand-white fixed inset-0 z-[100]`), spinning ring (`border-4 border-brand-sage border-t-brand-forest animate-spin`), circular `/greenery-logo.jpeg`, and `"LOADING..."` text.
- **Global 404 UI ([src/app/not-found.js](src/app/not-found.js)):** Warm ivory canvas (`bg-brand-ivory`) with centered `bg-brand-white border-brand-sage rounded-2xl` card, solid `text-brand-forest` `404` heading, `"Page Not Found"`, and `Return to Homepage` (`bg-brand-forest`) button linking to `/`.
- **Floating WhatsApp Widget ([src/components/WhatsAppButton/WhatsappButton.jsx](src/components/WhatsAppButton/WhatsappButton.jsx)):** Server Component fixed at `bottom-6 right-6 z-50`, styled `bg-brand-forest hover:bg-brand-forest-dark text-brand-white rounded-lg border border-brand-gold/30`, linking to `https://wa.me/8801717736849` with pre-filled flagship program inquiry message.

### Navbar Audit ([src/components/layout/Navbar.jsx](src/components/layout/Navbar.jsx))
`"use client"` component using `usePathname()`.

- **Transparent vs. Solid White Logic:**
  - `hasDarkHero` is `true` only on:
    - `pathname === "/"`
    - `pathname === "/flagship-program"`
    - `pathname.startsWith("/courses/") && pathname !== "/courses"`
    - `pathname.startsWith("/completed-batches/") && pathname !== "/completed-batches"`
  - `isTransparent = hasDarkHero && !isScrolled && !activeMegaMenu && !isMobileMenuOpen` (where `isScrolled` becomes `true` at `window.scrollY > 20`).
  - **Transparent State:** `bg-transparent border-b-0`, white logo wordmark (`Greenery Institute` / `of Science and Technology`), white nav links, white outlined `Enroll Now` CTA, `bg-brand-gold` 2px bottom active indicator bar.
  - **Solid White State:** `bg-brand-white border-b border-brand-sage` (+ `shadow-sm` when elevated), `text-brand-charcoal` links, `text-brand-forest font-semibold` active links with `bg-brand-gold` indicator, `bg-brand-forest` `Enroll Now` CTA.
- **Brand Wordmark:** `/greenery-logo.jpeg` + `Greenery Institute` (large bold) + `of Science and Technology` (subtitle) linking to `/`.
- **Desktop Top-Level Links (`hidden xl:flex`):**
  1. `Home` → `/`
  2. `Flagship Program` → `/flagship-program`
  3. `About` → clicks to `/about/administration`, hovers to open **About** mega-menu
  4. `Courses` → `/courses`
  5. `Trainers` → `/trainers`
  6. `Our Strength` → clicks to `/our-strength`, hovers to open **Our Strength** mega-menu
  7. `Blogs` → `/blogs`
  8. `FAQ` → `/faq`
- **Desktop CTAs:**
  - `Get Free Book` → `/freeBook`
  - `Enroll Now` → `/enroll`
- **Desktop Multi-Column Mega-Menus (`120ms` close delay, closes on `Escape` or route change):**
  - **`About` (`grid-cols-2`, `max-w-2xl`):**
    - *Leadership & Story:* `Administration & Leadership` (`/about/administration`), `Origin Story` (`/about/origin-story`)
    - *Campus & Milestones:* `Events & Milestones` (`/about/progress`), `Photo Gallery` (`/about/photo-gallery`)
  - **`Our Strength` (`grid-cols-3`, `max-w-5xl`):**
    - *Academics & Career:* `Strength Overview` (`/our-strength`), `Curriculum` (`/curriculum`), `Career Pathways` (`/career`), `Industry Collaboration` (`/partners`)
    - *Community & Batches:* `Completed Batches` (`/completed-batches`), `Our Alumni` (`/alumni`), `Testimonials` (`/testimonials`), `Success Stories` (`/success-stories`)
    - *Institutional Pillars:* `Infrastructure` (`/our-strength#infrastructure`), `Market Landscape` (`/our-strength#market-landscape`), `Governance` (`/our-strength#governance`), `Sustainability` (`/our-strength#sustainability`), `Development Roadmap` (`/our-strength#development-roadmap`), `Technical Glossary` (`/our-strength#technical-glossary`)
- **Responsive Mobile Drawer (`xl:hidden`):**
  - Pure white surface (`bg-brand-white border-b border-brand-sage`), mirrors all top-level links, uses accordion toggles for `About` and `Our Strength` with pure white inner panels (`bg-brand-white rounded-lg border-brand-sage`) and bold green subheadings (`font-bold text-brand-forest`), plus full-width `Get Free Book` (`/freeBook`) and `Enroll Now` (`/enroll`) CTAs at the bottom.

### Footer Audit ([src/components/layout/Footer.jsx](src/components/layout/Footer.jsx))
Server Component styled with Warm Ivory surface (`bg-brand-ivory border-t border-brand-sage text-brand-charcoal/75`).
- **Column 1 (Brand & Social):** `/greenery-logo.jpeg` + `GIST` linking to `/`, short institute bio, external Facebook link (`https://www.facebook.com/share/192yh6zXq9/`).
- **Column 2 (`Academics`):** `14-Day Flagship Program` (`/flagship-program`), `Core Curriculum` (`/curriculum`), `Career Pathways` (`/career`), `Completed Batches` (`/completed-batches`).
- **Column 3 (`The Institute`):** `About GIST` (`/about/administration`), `Campus Infrastructure` (`/our-strength#infrastructure`), `Industry Collaboration` (`/partners`), `Student Testimonials` (`/testimonials`), `Success Stories` (`/success-stories`), `Frequently Asked Questions` (`/faq`).
- **Column 4 (`Contact Us`):** Address (`Lift - 8, House - 87, Road - 13, Sector - 10, Uttara, Dhaka-1230`), Phone (`tel:+8801717736849`), Email (`mailto:greenery.institute@gmail.com`), and `Enroll Now` (`/enroll`) button (`bg-brand-forest`).
- **Bottom Bar:** Dynamic copyright year for `Greenery Institute of Science & Technology`.

---

### Complete Page-by-Page Inventory (21 `page.*` Routes)

#### 1. Homepage — `/`
- **File:** [src/app/page.js](src/app/page.js)
- **Rendering & SEO:** Server Component; `export const dynamic = "force-dynamic"`; inherits root metadata.
- **Section Order (Top to Bottom — every homepage section has `bg-brand-white` surface):**
  1. `<Banner />` (unwrapped for LCP):
     - Full-viewport hero (`min-h-[100svh] bg-brand-charcoal`) currently displaying static `/heroBanner.png` (note: `<video>` for `/bannerVideo.mp4` is kept commented out in `Banner.jsx`), localized dark scrims, gold bar kicker (`BE SKILLED · GET HIRED · BUILD THE FUTURE`), `h1` (`Greenery Institute of Science & Technology`), CTAs `Enroll in 14-Day Program` → `/flagship-program` and `Explore Courses` → `/courses`, plus conditional `<AdmissionCountdown />`.
     - Flush white 4-column Figures Strip (`14` Day Flagship, `3` Vendor Partners, `10K+` Employer Network, `5,000+` Target Grads).
  2. `<ScrollReveal><FeaturedCoursesSection /></ScrollReveal>`: `bg-brand-white`; fetches `getCourses()` (returns `null` in mock mode when `NEXT_PUBLIC_DRF_API_URL` is empty); renders `FeaturedCoursesSlider` (1 card mobile / 3 cards desktop) + `View All Courses` → `/courses`.
  3. `<ScrollReveal><Foreword /></ScrollReveal>`: `bg-brand-white`; scroll-triggered typewriter quote by Founder Sanjid Shahnoor, `Read More` pill button opening full message modal, and centered transparent cutout PNG portrait.
  4. `<ScrollReveal><FlagshipTeaser /></ScrollReveal>`: `bg-brand-white`; card overview of the 14-Day Flagship program, `Full Program Details` → `/flagship-program`, and 4 highlight bullets in `bg-brand-ivory/50` box with `border-l-brand-gold` callout.
  5. `<ScrollReveal className="md:hidden"><MobileQuickNav /></ScrollReveal>`: `md:hidden bg-brand-white`; mobile-only stacked quick navigation list (`Courses` → `/courses`, `Trainers` → `/trainers`, `Alumni` → `/alumni`, `Testimonials` → `/testimonials`, `Photo Gallery` → `/about/photo-gallery`).
  6. `<ScrollReveal><CampusPartnerSpotlight /></ScrollReveal>`: `bg-brand-white`; full-screen (`min-h-[100svh]`) architectural DIU campus photo with bottom-left directional scrim, `OFFICIAL CAMPUS PARTNER` kicker, `Daffodil International University` heading, `Explore Our Collaboration` → `/partners`, followed by flush white 3-column highlight bar.
  7. `<ScrollReveal><PartnerBrandsMarquee /></ScrollReveal>`: `bg-brand-white`; clickable wrapper (`<Link href="/partners">`) over pure-CSS infinite horizontal logo marquee (`Lesso Solar`, `ZERO Technology`, `iTel Energy` repeated seamlessly).
  8. `<ScrollReveal><CompletedBatchesSection /></ScrollReveal>`: `bg-brand-white`; `View All Batches` → `/completed-batches` + horizontal `CompletedBatchesSlider` of `BatchCard` items linking to `/completed-batches/[slug]`.
  9. `<ScrollReveal><GraduationGallery /></ScrollReveal>`: `bg-brand-white`; Batch 1 graduation hero photo (`/flagshipBanner.png`) + 5-photo thumbnail strip (`/image1.jpg`–`/image5.jpg`) with lightbox modal + `View More` → `/about/photo-gallery`.
  10. `<ScrollReveal><TestimonialSection /></ScrollReveal>`: `bg-brand-white`; `Voices of our Graduates` intro + `View All Testimonials` → `/testimonials` + auto-advancing `TestimonialsSlider` (5s progress bar).
  11. `<ScrollReveal><OriginStoryShort /></ScrollReveal>`: `bg-brand-white`; founder story intro + `Read Full Origin Story` → `/about/origin-story` + 2x2 `bg-brand-ivory` `border-t-brand-gold` stat grid (`3`, `2`, `30,000+`, `2026`).
  12. `<ScrollReveal><Ecosystem /></ScrollReveal>`: `bg-brand-white`; 5-stage learning ecosystem grid + `border-l-brand-gold` graduate quote card.
  13. `<ScrollReveal><FeaturedCurriculum /></ScrollReveal>`: `bg-brand-white`; `What you will master` header + `GIST Curriculum` → `/curriculum` + 2-column grid of up to 4 featured modules (`bg-brand-ivory/50` cards).

#### 2. Administration & Leadership — `/about/administration`
- **File:** [src/app/about/administration/page.jsx](src/app/about/administration/page.jsx)
- **Rendering & SEO:** Server Component (static); `metadata` exported (`Administration & Leadership | GIST`).
- **Sections:**
  1. Leadership & Advisory Board (`bg-brand-white`): Editorial header + `<LeadershipSlider leaders={leadershipTeam} />` (1-leader-per-slide carousel with `Read More` modal).
  2. Faculty: Instructors & Mentors (`bg-brand-ivory border-t border-brand-sage` inside `<ScrollReveal>`): 4-column grid of 7 `facultyMembers` with square top-aligned Cloudinary portraits.

#### 3. Origin Story — `/about/origin-story`
- **File:** [src/app/about/origin-story/page.jsx](src/app/about/origin-story/page.jsx)
- **Rendering & SEO:** Server Component (static); inherits root metadata (no custom `metadata` export).
- **Sections:**
  1. Two-column editorial layout (`bg-brand-white`): Left column has `h1` + `<ScrollReveal>` 4-part founder/institute narrative (`A Journey Across Continents`, `The GESL Foundation`, `Skill.jobs`); Right sticky column has `<ScrollReveal>` 2x2 `bg-brand-ivory border-t-brand-gold` milestone stat cards (`3`, `2`, `30,000+`, `2026`).

#### 4. Photo Gallery — `/about/photo-gallery`
- **File:** [src/app/about/photo-gallery/page.jsx](src/app/about/photo-gallery/page.jsx)
- **Rendering & SEO:** Server Component; `dynamic = "force-dynamic"`; `metadata` exported (`Photo Gallery | GIST`). Calls `getGalleryImages()` sorted newest-first by `created_at`.
- **Sections:**
  1. Header + Conditional Gallery (`bg-brand-ivory`): `h1` (`A glimpse inside our ecosystem.`) → either error/empty card or `<ScrollReveal><GalleryGrid galleryData={galleryData} /></ScrollReveal>` (3-column interactive lightbox grid).

#### 5. Events & Milestones (Progress) — `/about/progress`
- **File:** [src/app/about/progress/page.jsx](src/app/about/progress/page.jsx)
- **Rendering & SEO:** Server Component; `dynamic = "force-dynamic"`; `metadata` exported (`Our Progress | GIST`). Calls `getGSITProgress()` sorted by `updated_at`.
- **Sections:**
  1. Header + Timeline List (`bg-brand-ivory`): `h1` (`Building the foundation for a greener future.`) → either unavailable card or stacked horizontal split milestone cards wrapped in `<ScrollReveal>`.

#### 6. Alumni — `/alumni`
- **File:** [src/app/alumni/page.jsx](src/app/alumni/page.jsx)
- **Rendering & SEO:** Server Component (static pre-render with `getAlumni()` using `next: { revalidate: 60 }`); `metadata` exported (`Our Alumni | GIST`).
- **Sections:**
  1. Header + Directory Grid (`bg-brand-ivory`): `h1` (`Meet Our Alumni.`) → empty fallback card (`Alumni Profiles Coming Soon` when `NEXT_PUBLIC_DRF_API_URL` is unset) or 4-column grid of `<AlumniCard />` wrapped in `<ScrollReveal>`.

#### 7. Blogs Index — `/blogs`
- **File:** [src/app/blogs/page.jsx](src/app/blogs/page.jsx)
- **Rendering & SEO:** Server Component (ISR via `getBlogs()` `revalidate: 60`); `metadata` exported (`Insights & Blogs | Greenery Institute`).
- **Sections:**
  1. Header + Blog Cards Stack (`bg-brand-ivory`): `h1` (`Our Latest Blogs.`) → empty state (`Return to Homepage` → `/`) or vertical stack of horizontal split blog cards (`<ScrollReveal>`) with `Read Now` → `/blogs/[slug]`.

#### 8. Blog Detail — `/blogs/[slug]`
- **File:** [src/app/blogs/[slug]/page.jsx](src/app/blogs/%5Bslug%5D/page.jsx)
- **Rendering & SEO:** Dynamic Server Component; no custom `metadata`/`generateMetadata`; calls `getBlogs()` and invokes `notFound()` if slug is unmatched.
- **Sections:**
  1. Article Container (`bg-brand-ivory`): `Back to all blogs` → `/blogs`, category/reading time, `h1`, author & publish date strip, `<FeaturedImageModal />` lightbox, `<ScrollReveal><article>` (intro, sections, `border-l-brand-gold` conclusion box), and tags row.

#### 9. Career Pathways — `/career`
- **File:** [src/app/career/page.jsx](src/app/career/page.jsx)
- **Rendering & SEO:** Server Component (static); `metadata` exported (`Career Pathways | GIST`).
- **Sections:**
  1. Two-Column Career Showcase (`bg-brand-white`): `h1` (`Where our graduates go.`), Left `<ScrollReveal>` 2-col grid of 12 `careerTracks` (`bg-brand-ivory`), Right `<ScrollReveal>` list of 6 `salaryLandscape` rows (`bg-brand-ivory`) + `Vendor-Certified Advantage` (`border-l-brand-gold`) card.

#### 10. Completed Batches Archive — `/completed-batches`
- **File:** [src/app/completed-batches/page.jsx](src/app/completed-batches/page.jsx)
- **Rendering & SEO:** Server Component (static); `metadata` exported (`Completed Batches | GIST`). Calls `getCompletedBatches()`.
- **Sections:**
  1. Editorial Header (`bg-brand-ivory border-b border-brand-sage`): `ACADEMIC ARCHIVE` eyebrow + `h1` (`Completed Batches`).
  2. Archive Grid (`bg-brand-white`): `<ScrollReveal>` wrapping empty fallback (`Explore Courses` → `/courses`) or `<CompletedBatchesArchive batches={batches} />` (course-type filter tabs + 3-col `BatchCard` grid).

#### 11. Completed Batch Details — `/completed-batches/[slug]`
- **File:** [src/app/completed-batches/[slug]/page.jsx](src/app/completed-batches/%5Bslug%5D/page.jsx)
- **Rendering & SEO:** Dynamic Server Component; exports `generateMetadata`; calls `getCompletedBatchBySlug(slug)` and invokes `notFound()` if missing.
- **Sections:**
  1. Full-Screen Title Hero (`min-h-[100svh] bg-brand-charcoal`): Full-bleed `title_image_url`, dark bottom scrim, `h1` (`batch_name`) + formatted dates (`formatBatchDateRange`) ONLY.
  2. Overview & Metadata Band (`bg-brand-white` inside `<ScrollReveal>`): `Back to Completed Batches` → `/completed-batches`, null-safe `bg-brand-ivory` metadata grid (Course, Format, Location, Graduates), optional `summary`.
  3. Conditional Photo Gallery (`<ScrollReveal>`): `<BatchGallery images={batch.gallery_images} batchName={batch.batch_name} />` (returns `null` if empty).
  4. Footer CTA Strip (`bg-brand-ivory border-t border-brand-sage` inside `<ScrollReveal>`): `Enroll Now` → `/enroll` + conditional `Explore Program` → `/courses/${courseSlug}`.

#### 12. Courses Directory — `/courses`
- **File:** [src/app/courses/page.jsx](src/app/courses/page.jsx)
- **Rendering & SEO:** Server Component (ISR via `getCourses()` `revalidate: 60`); `metadata` exported (`Available Courses | GIST`).
- **Sections:**
  1. Header + Course Grid (`bg-brand-ivory`): `h1` (`Available Courses.`) → empty card (`No Courses Currently Available` when DRF URL is unset) or 3-col course cards (`<ScrollReveal>`) with `Course Details` → `/courses/[slug]`.

#### 13. Course Details — `/courses/[slug]`
- **File:** [src/app/courses/[slug]/page.jsx](src/app/courses/%5Bslug%5D/page.jsx)
- **Rendering & SEO:** Dynamic Server Component; no custom `metadata`/`generateMetadata`; calls `getCourses()`, finds by `slug`, calls `notFound()` if absent.
- **Sections:**
  1. Dark Photo Hero (`bg-brand-charcoal` + `bg-brand-charcoal/85` scrim): `tier`, `h1`, `description`, external `Watch Course Video` & `Download Curriculum` buttons, conditional `<AdmissionCountdown />`, and `price` display.
  2. Content Band (`bg-brand-white`): `<ScrollReveal>` Schedule/Timing/Format/Level bar, conditional YouTube `<iframe />`, `What You Will Learn` outcomes grid, `Assessment` & `Certification & Completion` cards (`bg-brand-ivory`), and `Course Curriculum Outline` day-by-day list.

#### 14. Curriculum — `/curriculum`
- **File:** [src/app/curriculum/page.jsx](src/app/curriculum/page.jsx)
- **Rendering & SEO:** Server Component; `dynamic = "force-dynamic"`; `metadata` exported (`Curriculum | GIST`). Calls `getCurriculum()`.
- **Sections:**
  1. Header + Module List (`bg-brand-ivory`): `h1` (`Comprehensive Engineering Curriculum.`) → error fallback (`Return to Homepage` → `/`) or `<ScrollReveal><CurriculumList curriculumData={curriculumData} /></ScrollReveal>`.

#### 15. Enroll & Contact — `/enroll`
- **File:** [src/app/enroll/page.jsx](src/app/enroll/page.jsx)
- **Rendering & SEO:** Server Component (static); `metadata` exported (`Enrollment & Contact | GIST`).
- **Sections:**
  1. Header (`bg-brand-white`): `Contact & Enrollment` eyebrow, `h1` (`Join Bangladesh's green energy revolution.`).
  2. Two-Column Info Grid (`<ScrollReveal>`):
     - Left column (`flex flex-col gap-6`): Inquiries & Campus Location card (`tel:+8801717736849`, `mailto:greenery.institute@gmail.com`, `https://www.greenery.institute`, Uttara address) + **Campus Map** card (`Open in Google Maps` external link + embedded Google Maps `<iframe>`).
     - Right column: `Who Should Enroll?` 6 audience cards + `Ready to power Bangladesh's clean energy future?` (`border-l-brand-gold`) card with `Call to Reserve a Seat` (`tel:+8801717736849`).
  3. `<ScrollReveal><EnrollContactForm /></ScrollReveal>` (`bg-brand-white`).

#### 16. FAQ — `/faq`
- **File:** [src/app/faq/page.jsx](src/app/faq/page.jsx)
- **Rendering & SEO:** Server Component; `dynamic = "force-dynamic"`; `metadata` exported (`FAQ | GIST`). Calls `getFAQs()`.
- **Sections:**
  1. Header + Accordion (`bg-brand-ivory`): `h1` (`Everything you need to know before enrolling.`) → fallback CTA (`Contact Our Admissions Team` → `/enroll`) or `<ScrollReveal><FaqDropdowns faqs={faqs} /></ScrollReveal>`.

#### 17. 14-Day Flagship Program — `/flagship-program`
- **File:** [src/app/flagship-program/page.jsx](src/app/flagship-program/page.jsx)
- **Rendering & SEO:** Server Component (static); `metadata` exported (`14-Day Flagship Program | GIST`). Calls `getFlagshipProgram()`.
- **Sections:**
  1. Dark Photo Hero (`bg-brand-charcoal` + `/flagshipProgram.png` + `bg-brand-charcoal/85` scrim): `h1`, description, PDF download links (`/Course_Curriculum_Solar_Offline_Batch.pdf` and `/Course_Curriculum_Solar_Online_Batch.pdf`), primary CTA `Enroll Now` → `/enroll`.
  2. 14-Day Syllabus Band (`bg-brand-ivory`): `<ScrollReveal>` Schedule/Timing/Format meta bar (`Friday & Saturday`, `3pm to 6pm`, `Offline Batch`) + 14 day cards (`border-t-brand-gold` Day badge, focus, topics, trainer).

#### 18. Free Resource Book — `/freeBook`
- **File:** [src/app/freeBook/page.jsx](src/app/freeBook/page.jsx)
- **Rendering & SEO:** Server Component (static); `metadata` exported (`Get Your Free Resource Book | Greenery Institute`).
- **Sections:**
  1. Split Landing Layout (`bg-brand-ivory`): Left column has `h1` (`The Blueprint for a Career in Renewable Energy.`) + `<ScrollReveal>` 3 learning highlights (`Solar PV Market Landscape`, `High-Income Career Paths`, `Technical Skill Roadmaps`); Right column has `<ScrollReveal delay={0.08}><FreeBookForm /></ScrollReveal>`.

#### 19. Our Strength — `/our-strength`
- **File:** [src/app/our-strength/page.jsx](src/app/our-strength/page.jsx)
- **Rendering & SEO:** Server Component (static); inherits root metadata (no custom `metadata` export).
- **Sections (Strict Alternating `bg-brand-ivory` / `bg-brand-white`):**
  1. `<InfrastructureSection />` (`#infrastructure`, `bg-brand-ivory`) — Campuses & R&D facilities + 2-image Cloudinary slider.
  2. `<ScrollReveal><MarketLandscapeSection /></ScrollReveal>` (`#market-landscape`, `bg-brand-white`) — National RE/EV metrics, market highlights, 5-col skills gap.
  3. `<ScrollReveal><GovernanceSection /></ScrollReveal>` (`#governance`, `bg-brand-ivory`) — Board functions, 5 partner commitments, BTEB/NSDA alignment.
  4. `<ScrollReveal><SustainabilitySection /></ScrollReveal>` (`#sustainability`, `bg-brand-white`) — Environmental/social pillars + 6 `bg-brand-forest` UN SDG cards.
  5. `<ScrollReveal><DevelopmentRoadmapSection /></ScrollReveal>` (`#development-roadmap`, `bg-brand-ivory`) — 2026–2030 5-year cards + policy alignments.
  6. `<ScrollReveal><TechnicalGlossarySection /></ScrollReveal>` (`#technical-glossary`, `bg-brand-white`) — 20-term expandable technical glossary grid.

#### 20. Industry Partners — `/partners`
- **File:** [src/app/partners/page.jsx](src/app/partners/page.jsx)
- **Rendering & SEO:** Server Component; `dynamic = "force-dynamic"`; `metadata` exported (`Industry Partners | GIST`). Calls `getGlobalPartners()`.
- **Sections:**
  1. Header + 2-Column Partner Cards (`bg-brand-ivory`): `h1` (`Global companies powering the institute.`) → error fallback or 2-column `<ScrollReveal>` grid of 10 global partners.

#### 21. Success Stories — `/success-stories`
- **File:** [src/app/success-stories/page.jsx](src/app/success-stories/page.jsx)
- **Rendering & SEO:** Server Component (static); `metadata` exported (`Success Stories | GIST`). Calls `getSuccessStories()`.
- **Sections:**
  1. Editorial Header (`bg-brand-ivory border-b border-brand-sage`): `GRADUATE OUTCOMES` eyebrow + `h1` (`Success Stories`).
  2. Archive Grid (`bg-brand-white`): `<ScrollReveal>` wrapping empty fallback or `<SuccessStoriesArchive stories={stories} />` (category filter tabs + 3-col cards + modal).

#### 22. Testimonials — `/testimonials`
- **File:** [src/app/testimonials/page.jsx](src/app/testimonials/page.jsx)
- **Rendering & SEO:** Server Component; `dynamic = "force-dynamic"`; `metadata` exported (`Testimonials | GIST`). Calls `getTestimonials()`.
- **Sections:**
  1. Header + 2-Column Quote Grid (`bg-brand-ivory`): `h1` (`Voices from the inaugural batch.`) → unavailable card or 2-col grid of `border-t-brand-gold` quote cards (`<ScrollReveal>`).

#### 23. Trainers Directory — `/trainers`
- **File:** [src/app/trainers/page.jsx](src/app/trainers/page.jsx)
- **Rendering & SEO:** Server Component (ISR via `getTrainers()` `revalidate: 60`); `metadata` exported (`Trainers | Greenery Institute`).
- **Sections:**
  1. Header + Directory Grid (`bg-brand-ivory`): `h1` (`Your Trainers.`) → empty card (`No Trainers Available` when DRF URL is unset) or 4-col grid of trainer cards (`<ScrollReveal>`) with `View Profile` → `/trainers/[slug]`.

#### 24. Trainer Details — `/trainers/[slug]`
- **File:** [src/app/trainers/[slug]/page.jsx](src/app/trainers/%5Bslug%5D/page.jsx)
- **Rendering & SEO:** Dynamic Server Component; no custom `metadata`/`generateMetadata`; calls `getTrainers()`, matches by `slug`, calls `notFound()` if absent.
- **Sections:**
  1. Two-Column Profile (`bg-brand-ivory`): `Back to all trainers` → `/trainers`; Sticky Left column (square photo, Contact Details card, external LinkedIn/Portfolio links); Right column (`h1`, designation, bio, `<ScrollReveal>` Competencies, Experience timeline, Education & Certifications).

*(Total: 24 active routes built across 24 `page.js`/`page.jsx` files; 0 unlinked stub routes remain.)*

---

## 4. Component Architecture & Interactivity Map

### 1. Layout & Global Chrome
| Component | Path | Type | Props | Key Behaviors | Imported By |
| --- | --- | --- | --- | --- | --- |
| `Navbar` | [src/components/layout/Navbar.jsx](src/components/layout/Navbar.jsx) | `"use client"` | None | Scroll-aware transparent/solid white mode (`scrollY > 20`), `About` & `Our Strength` hover mega-menus (`120ms` timer, `Escape` close), mobile accordion drawer, auto-close on route change | `src/app/layout.js` |
| `Footer` | [src/components/layout/Footer.jsx](src/components/layout/Footer.jsx) | Server | None | 4-column institutional links, dynamic copyright year | `src/app/layout.js` |
| `WhatsAppButton` | [src/components/WhatsAppButton/WhatsappButton.jsx](src/components/WhatsAppButton/WhatsappButton.jsx) | Server | None | Fixed bottom-right pre-filled `wa.me` link | `src/app/layout.js` |

### 2. Shared UI, Cards & Motion Primitives
| Component | Path | Type | Props | Key Behaviors | Imported By |
| --- | --- | --- | --- | --- | --- |
| `ScrollReveal` | [src/components/ui/ScrollReveal.jsx](src/components/ui/ScrollReveal.jsx) | `"use client"` | `{ children, delay = 0, duration = 0.45, y = 16, className = "" }` | Framer Motion fade+settle (`once: true, amount: "some", margin: "0px 0px -40px 0px"`, delay capped at `0.25s`, honors `useReducedMotion()`) | `src/app/page.js` & 20+ subpages |
| `BatchCard` | [src/components/batches/BatchCard.jsx](src/components/batches/BatchCard.jsx) | Server | `{ batch }` | Null-safe 16:9 card with format badge, date range (`formatBatchDateRange`), and underlined `View Details` link | `CompletedBatchesSlider.jsx`, `CompletedBatchesArchive.jsx` |
| `AlumniCard` | [src/components/AlumniCard.jsx](src/components/AlumniCard.jsx) | Server | `{ alumnus }` | Graduate portrait/fallback, course award badge, batch tag, LinkedIn/Facebook links | `src/app/alumni/page.jsx` |

### 3. Homepage Sections
| Component | Path | Type | Props | Key Behaviors | Imported By |
| --- | --- | --- | --- | --- | --- |
| `Banner` | [src/components/homepage/Banner.jsx](src/components/homepage/Banner.jsx) | Server (async) | None | Fetches `getAdmissionData()`; renders `/heroBanner.png` (video commented out), directional scrims, CTAs, conditional `<AdmissionCountdown />`, and 4-column figures strip | `src/app/page.js` |
| `AdmissionCountdown` | [src/components/homepage/AdmissionCountDown.jsx](src/components/homepage/AdmissionCountDown.jsx) | `"use client"` | `{ targetDateStr, batchNumber }` | Live 1s countdown (`d:h:m:s`), pulse skeleton before mount, expired deadline UI, `Enroll Now` CTA | `Banner.jsx`, `src/app/courses/[slug]/page.jsx` |
| `FeaturedCoursesSection` | [src/components/homepage/FeaturedCoursesSection.jsx](src/components/homepage/FeaturedCoursesSection.jsx) | Server (async) | None | Fetches `getCourses()`, prefers `is_featured` else all; returns `null` if empty | `src/app/page.js` |
| `FeaturedCoursesSlider` | [src/components/homepage/FeaturedCoursesSlider.jsx](src/components/homepage/FeaturedCoursesSlider.jsx) | `"use client"` | `{ courses }` | CSS scroll-snap carousel (1 card mobile, 2 `sm`, 3 `lg`), dot indicators (`lg:hidden`), Prev/Next buttons | `FeaturedCoursesSection.jsx` |
| `Foreword` | [src/components/homepage/Foreword.jsx](src/components/homepage/Foreword.jsx) | `"use client"` | None | Scroll-triggered typewriter quote (`useInView` + `setInterval` 2 chars/30ms, invisible height-reservation span, `useReducedMotion()`), accessible full-message modal, centered transparent cutout PNG portrait | `src/app/page.js` |
| `FlagshipTeaser` | [src/components/homepage/FlagshipTeaser.jsx](src/components/homepage/FlagshipTeaser.jsx) | Server | None | Static 14-day program summary card + 4 highlights | `src/app/page.js` |
| `MobileQuickNav` | [src/components/homepage/MobileQuickNav.jsx](src/components/homepage/MobileQuickNav.jsx) | Server | None | Mobile-only (`md:hidden`) quick-link list to Courses, Trainers, Alumni, Testimonials, Photo Gallery | `src/app/page.js` |
| `CampusPartnerSpotlight` | [src/components/homepage/CampusPartnerSpotlight.jsx](src/components/homepage/CampusPartnerSpotlight.jsx) | Server (async) | None | Fetches `getCampusPartner()`; full-screen DIU photo with bottom-left scrim + overlay + 3-col highlight bar | `src/app/page.js` |
| `PartnerBrandsMarquee` | [src/components/homepage/PartnerBrandsMarquee.jsx](src/components/homepage/PartnerBrandsMarquee.jsx) | Server (async) | None | Fetches `getBrandPartners()`; entire marquee wrapped in `<Link href="/partners">`, repeats items to ≥12 per half-track for pure CSS `-50%` seamless scroll | `src/app/page.js` |
| `CompletedBatchesSection` | [src/components/homepage/CompletedBatchesSection.jsx](src/components/homepage/CompletedBatchesSection.jsx) | Server (async) | None | Fetches `getCompletedBatches()`; renders `<CompletedBatchesSlider />` | `src/app/page.js` |
| `CompletedBatchesSlider` | [src/components/homepage/CompletedBatchesSlider.jsx](src/components/homepage/CompletedBatchesSlider.jsx) | `"use client"` | `{ batches }` | CSS scroll-snap track (`85%` mobile, `48%` sm, `1/3` lg) + Prev/Next controls | `CompletedBatchesSection.jsx` |
| `GraduationGallery` | [src/components/homepage/GraduationGallery.jsx](src/components/homepage/GraduationGallery.jsx) | `"use client"` | None | Clickable hero + 5-thumbnail graduation photo strip with image lightbox modal | `src/app/page.js` |
| `TestimonialSection` | [src/components/homepage/TestimonialSection.jsx](src/components/homepage/TestimonialSection.jsx) | Server (async) | None | Fetches `getTestimonials()` (top 5); passes to slider | `src/app/page.js` |
| `TestimonialsSlider` | [src/components/homepage/TestimonialsSlider.jsx](src/components/homepage/TestimonialsSlider.jsx) | `"use client"` | `{ testimonials }` | Auto-advancing 5s testimonial slider with inline `@keyframes fillProgress` bar & Prev/Next controls | `TestimonialSection.jsx` |
| `OriginStoryShort` | [src/components/homepage/OriginStoryShort.jsx](src/components/homepage/OriginStoryShort.jsx) | Server | None | Static summary + 4 milestone stats linking to `/about/origin-story` | `src/app/page.js` |
| `Ecosystem` | [src/components/homepage/Ecosystem.jsx](src/components/homepage/Ecosystem.jsx) | Server | None | Static 5-stage cards + inaugural batch quote card | `src/app/page.js` |
| `FeaturedCurriculum` | [src/components/homepage/FeaturedCurriculum.jsx](src/components/homepage/FeaturedCurriculum.jsx) | Server (async) | None | Fetches `getCurriculum(true)` (max 4 featured modules) | `src/app/page.js` |

### 4. Page-Specific / Feature Sections & Forms
| Component | Path | Type | Props | Key Behaviors | Imported By |
| --- | --- | --- | --- | --- | --- |
| `LeadershipSlider` | [src/components/about/LeadershipSlider.jsx](src/components/about/LeadershipSlider.jsx) | `"use client"` | `{ leaders }` | Fixed-height (`lg:h-[420px]`) split portrait+bio carousel, 7s auto-advance (pauses on hover/focus/modal), keyboard `ArrowLeft`/`ArrowRight`, touch swipe (`>45px`), desktop selector strip, `line-clamp-3` + `Read More` modal | `src/app/about/administration/page.jsx` |
| `CompletedBatchesArchive` | [src/components/batches/CompletedBatchesArchive.jsx](src/components/batches/CompletedBatchesArchive.jsx) | `"use client"` | `{ batches }` | Dynamic `course_type` filter tabs (`All Courses` + unique types, hidden if ≤1 type) + 3-col `BatchCard` grid | `src/app/completed-batches/page.jsx` |
| `BatchGallery` | [src/components/batches/BatchGallery.jsx](src/components/batches/BatchGallery.jsx) | `"use client"` | `{ images, batchName }` | Omits section if empty; 3-col clickable thumbnail grid + accessible modal lightbox (`Escape`, `ArrowLeft`, `ArrowRight`, scroll lock) | `src/app/completed-batches/[slug]/page.jsx` |
| `SuccessStoriesArchive` | [src/components/success-stories/SuccessStoriesArchive.jsx](src/components/success-stories/SuccessStoriesArchive.jsx) | `"use client"` | `{ stories }` | Dynamic category tabs, initials avatar fallback, null-safe metadata joining, accessible `Read Story` modal (`Escape` + scroll lock) | `src/app/success-stories/page.jsx` |
| `InfrastructureSection` | [src/components/strength/InfrastructureSection.jsx](src/components/strength/InfrastructureSection.jsx) | `"use client"` | None | 2-image Cloudinary campus slider + 4 infrastructure facility cards | `src/app/our-strength/page.jsx` |
| `MarketLandscapeSection` | [src/components/strength/MarketLandscapeSection.jsx](src/components/strength/MarketLandscapeSection.jsx) | Server | None | Static stats, solar/EV highlights, 5-col skills gap | `src/app/our-strength/page.jsx` |
| `GovernanceSection` | [src/components/strength/GovernanceSection.jsx](src/components/strength/GovernanceSection.jsx) | Server | None | Static board functions, 5 commitments, regulatory card | `src/app/our-strength/page.jsx` |
| `SustainabilitySection` | [src/components/strength/SustainabilitySection.jsx](src/components/strength/SustainabilitySection.jsx) | Server | None | Static environmental/social pillars + 6 `bg-brand-forest` SDG cards | `src/app/our-strength/page.jsx` |
| `DevelopmentRoadmapSection` | [src/components/strength/DevelopmentRoadmapSection.jsx](src/components/strength/DevelopmentRoadmapSection.jsx) | Server | None | Static 2026–2030 roadmap cards + policy alignment lists | `src/app/our-strength/page.jsx` |
| `TechnicalGlossarySection` | [src/components/strength/TechnicalGlossarySection.jsx](src/components/strength/TechnicalGlossarySection.jsx) | `"use client"` | None | 20-term expandable accordion grid (1 open at a time) | `src/app/our-strength/page.jsx` |
| `GalleryGrid` | [src/components/Gallery/GalleryGrid.jsx](src/components/Gallery/GalleryGrid.jsx) | `"use client"` | `{ galleryData }` | 3-col photo cards with click-to-open side-by-side detail modal | `src/app/about/photo-gallery/page.jsx` |
| `FeaturedImageModal` | [src/components/blog/FeaturedImageModal.jsx](src/components/blog/FeaturedImageModal.jsx) | `"use client"` | `{ imageUrl, altText }` | Expandable blog hero image modal with `body` scroll lock | `src/app/blogs/[slug]/page.jsx` |
| `CurriculumList` | [src/app/curriculum/CurriculumList.jsx](src/app/curriculum/CurriculumList.jsx) | Server | `{ curriculumData }` | Alternating even/odd 12-col module cards with bullet points | `src/app/curriculum/page.jsx` |
| `FaqDropdowns` | [src/components/faq/FaqDropdowns.jsx](src/components/faq/FaqDropdowns.jsx) | `"use client"` | `{ faqs }` | Single-open FAQ accordion list | `src/app/faq/page.jsx` |
| `EnrollContactForm` | [src/components/faq/EnrollContactForm.jsx](src/components/faq/EnrollContactForm.jsx) | `"use client"` | None | `useActionState(submitUserQuery)` + `useFormStatus()` contact form | `src/app/enroll/page.jsx` |
| `FreeBookForm` | [src/components/freeBook/FreeBookForm.jsx](src/components/freeBook/FreeBookForm.jsx) | `"use client"` | None | `useActionState(submitBookRequest)` + `useFormStatus()` lead form | `src/app/freeBook/page.jsx` |

*(Unnecessary `"use client"` check: All 15 `"use client"` files legitimately require hooks, DOM events, browser APIs, Framer Motion `useReducedMotion`/`useInView`, or `useActionState`.)*

---

## 5. Data Layer, API Integration, Mock Status & Forms

### Complete Data Source & Endpoint Inventory ([src/lib/api/ServerFetch.js](src/lib/api/ServerFetch.js))

| Function | Endpoint (`GET`) | Current Mode | Caching / Revalidation | Callers | Consumed Fields & Null-Safety |
| --- | --- | --- | --- | --- | --- |
| `getCurriculum(featuredOnly)` | `${DRF}/api/curriculum/` | **DRF with Mock Fallback** | `cache: "no-store"` | `FeaturedCurriculum.jsx`, `curriculum/page.jsx` | `id`, `chapter_number`, `title`, `short_description`, `image`, `bullet_points`, `is_featured` |
| `getFutureCourses(tierSlug)` | `${DRF}/api/future-courses/` | **DRF with Mock Fallback** | `cache: "no-store"` | **Unused** | N/A |
| `getGlobalPartners()` | `${DRF}/api/partners/` | **DRF with Mock Fallback** | `cache: "no-store"` | `partners/page.jsx` | `id`, `name`, `logo`, `badge_code`, `partner_type`, `description` |
| `getTestimonials()` | `${DRF}/api/testimonials/` | **DRF with Mock Fallback** | `cache: "no-store"` | `TestimonialSection.jsx`, `testimonials/page.jsx` | `id`, `quote`, `author_name`, `author_role`, `avatar` |
| `getFAQs()` | `${DRF}/api/faqs/` | **DRF with Mock Fallback** | `cache: "no-store"` | `faq/page.jsx` | `id`, `question`, `answer` |
| `getGSITProgress()` | `${DRF}/api/progress/` | **DRF with Mock Fallback** | `cache: "no-store"` | `about/progress/page.jsx` | `id`, `title`, `date_label`, `description`, `image`, `updated_at` (used for sort) |
| `getGalleryImages()` | `${DRF}/api/gallery/` | **DRF with Mock Fallback** | `cache: "no-store"` | `about/photo-gallery/page.jsx` | `id`, `title`, `description`, `category`, `image`, `created_at` (used for sort) |
| `getFlagshipProgram()` | None | **MOCK ONLY** | Static | `flagship-program/page.jsx` | `course.{title, type, schedule_type, class_time, total_days, sessions[].{day, day_of_week, session_focus, key_topics_activities, trainer.{name, designation, organization}}}` |
| `getAdmissionData()` | `${DRF}/api/countdown/` | **LIVE DRF** (returns `null` if no env var) | `cache: "no-store"` | `Banner.jsx` | `is_available`, `target_datetime`, `batch_label` (`Banner.jsx` falls back to default `2026-10-20T18:00:00+06:00` / `3rd` when `null`) |
| `getCourses()` | `${DRF}/api/courses/` | **LIVE DRF** (returns `[]` if no env var) | `next: { revalidate: 60 }` | `FeaturedCoursesSection.jsx`, `courses/page.jsx`, `courses/[slug]/page.jsx` | `id`, `slug`, `title`, `description`, `tier`, `tier_name`, `format`, `duration`, `schedule`, `timing`, `level_or_status`, `price`, `banner_image_url`, `video_url`, `curriculum_url`, `deadline_date`, `is_admission_going_on`, `is_featured`, `outcomes[]`, `assessment`, `completion`, `curriculum[]` |
| `getAlumni()` | `${DRF}/api/alumni/` | **LIVE DRF** (returns `[]` if no env var) | `next: { revalidate: 60 }` | `alumni/page.jsx` | `id`, `name`, `image`, `course`, `batch_no`, `description`, `linkedin_url`, `facebook_url` |
| `getBlogs()` | `${DRF}/api/blogs/` | **LIVE DRF** (returns `[]` if no env var) | `next: { revalidate: 60 }` | `blogs/page.jsx`, `blogs/[slug]/page.jsx` | `id`, `slug`, `title`, `category`, `reading_time`, `short_description`, `featured_image_url`, `published_at`, `author.{name, image_url}`, `content.{introduction, sections[].{heading, paragraph}, conclusion}`, `tags[]` |
| `getTrainers()` | `${DRF}/api/trainer/` | **LIVE DRF** (returns `[]` if no env var) | `next: { revalidate: 60 }` | `trainers/page.jsx`, `trainers/[slug]/page.jsx` | `id`, `slug`, `name`, `designation`, `image_url`, `trainer_summary`, `personal_details.{email, phone, from}`, `linkedin_url`, `portfolio_url`, `core_training_competencies[]`, `professional_experience[]`, `education[]`, `certifications_and_training[]` |
| `getCompletedBatches()` | `${DRF}/api/completed-batches/` (commented) | **MOCK ONLY (live fetch commented out)** | `revalidate: 60` (when enabled) | `CompletedBatchesSection.jsx`, `completed-batches/page.jsx`, `getCompletedBatchBySlug` | `id`, `slug`, `batch_name`, `course_type`, `course_slug`, `format`, `start_date`, `end_date`, `location`, `total_graduates`, `title_image_url`, `summary`, `gallery_images[]` — **strict null-safety enforced** |
| `getCompletedBatchBySlug(slug)` | Calls `getCompletedBatches()` | **MOCK ONLY** | Inherits `getCompletedBatches()` | `completed-batches/[slug]/page.jsx` | Same as above |
| `getSuccessStories()` | `${DRF}/api/success-stories/` (commented) | **MOCK ONLY (live fetch commented out)** | `revalidate: 60` (when enabled) | `success-stories/page.jsx` | `id`, `slug`, `category`, `title`, `student_name`, `student_image_url`, `course_completed`, `batch_label`, `current_role`, `company_name`, `location`, `achievement_highlight`, `short_summary`, `full_story`, `quote`, `linkedin_url` — **strict null-safety enforced** |
| `getCampusPartner()` | `${NEXT_PUBLIC_API_URL}/api/campus-partner` (commented) | **MOCK ONLY (live fetch commented out)** | `revalidate: 300` (when enabled) | `CampusPartnerSpotlight.jsx` | `id`, `eyebrow`, `name`, `short_name`, `tagline`, `description`, `image_url`, `image_alt`, `highlights[]`, `cta_label`, `cta_href` |
| `getBrandPartners()` | `${NEXT_PUBLIC_API_URL}/api/brand-partners` (commented) | **MOCK ONLY (live fetch commented out)** | `revalidate: 300` (when enabled) | `PartnerBrandsMarquee.jsx` | `id`, `name`, `logo_url`, `category` |

### Mock Files & Utilities Inventory
| File | Records | Image URL Host(s) | Used By |
| --- | --- | --- | --- |
| [src/mock/brandPartnersMock.json](src/mock/brandPartnersMock.json) | 3 items | Cloudinary (`res.cloudinary.com/oystux7x`) | `getBrandPartners()` |
| [src/mock/campusPartnerMock.json](src/mock/campusPartnerMock.json) | 1 object | Cloudinary (`res.cloudinary.com/oystux7x`) | `getCampusPartner()` |
| [src/mock/completedBatchesMock.json](src/mock/completedBatchesMock.json) | 5 items | Cloudinary (`res.cloudinary.com/rpl43irf`) | `getCompletedBatches()` |
| [src/mock/curriculumMock.json](src/mock/curriculumMock.json) | 10 items | ImgBB (`i.ibb.co.com`) | `getCurriculum()` |
| [src/mock/faqMock.json](src/mock/faqMock.json) | 13 items | None | `getFAQs()` |
| [src/mock/flagshipMock.json](src/mock/flagshipMock.json) | 1 object (14 sessions) | None | `getFlagshipProgram()` |
| [src/mock/futureCoursesMock.json](src/mock/futureCoursesMock.json) | 10 items | None | `getFutureCourses()` (**unused**) |
| [src/mock/galleryMock.json](src/mock/galleryMock.json) | 6 items | **Local missing paths** (`/images/gallery/...` — not in `public/`) | `getGalleryImages()` |
| [src/mock/partnersMock.json](src/mock/partnersMock.json) | 10 items | ImgBB (`i.ibb.co.com`) | `getGlobalPartners()` |
| [src/mock/progressMock.json](src/mock/progressMock.json) | 4 items | **Local missing paths** (`/images/progress/...` — not in `public/`) | `getGSITProgress()` |
| [src/mock/successStoriesMock.json](src/mock/successStoriesMock.json) | 6 items | Cloudinary (`res.cloudinary.com/rpl43irf`) + 1 `null` | `getSuccessStories()` |
| [src/mock/testimonialsMock.json](src/mock/testimonialsMock.json) | 4 items | ImgBB (`i.ibb.co.com`) | `getTestimonials()` |
| [src/lib/utils/formatBatchDate.js](src/lib/utils/formatBatchDate.js) | Pure utility | N/A | `BatchCard.jsx`, `completed-batches/[slug]/page.jsx` (UTC-safe ISO range formatter `formatBatchDateRange`) |

### Hardcoded Content Arrays Inside Pages & Components
- `src/app/about/administration/page.jsx`: `leadershipTeam` (3), `facultyMembers` (7, Cloudinary images)
- `src/app/career/page.jsx`: `careerTracks` (12), `salaryLandscape` (6)
- `src/app/enroll/page.jsx`: `inquiries` (4), `campuses` (1), `targetAudiences` (6)
- `src/components/homepage/Banner.jsx`: `keyFigures` (4)
- `src/components/homepage/FlagshipTeaser.jsx`: `highlights` (4)
- `src/components/homepage/GraduationGallery.jsx`: `galleryImages` (5 `/image1.jpg`–`/image5.jpg`)
- `src/components/homepage/MobileQuickNav.jsx`: `quickNavItems` (5)
- `src/components/strength/InfrastructureSection.jsx`: `images` (2 Cloudinary URLs), `infrastructureData` (4)
- `src/components/strength/MarketLandscapeSection.jsx`: `topStats` (4), `solarHighlights` (6), `evHighlights` (5), `skillsGapStats` (5)
- `src/components/strength/GovernanceSection.jsx`: `boardFunctions` (8), `industryCommitments` (5)
- `src/components/strength/SustainabilitySection.jsx`: `environmentalCommitments` (5), `socialResponsibilities` (4), `sdgGoals` (6)
- `src/components/strength/DevelopmentRoadmapSection.jsx`: `roadmapYears` (5), `policyAlignments` (2 columns × 3)
- `src/components/strength/TechnicalGlossarySection.jsx`: `glossaryTerms` (20)
- `src/components/layout/Navbar.jsx`: `ABOUT_COLUMNS` (2), `STRENGTH_COLUMNS` (3)

### Forms & Server Actions ([src/lib/actions/ServerAction.js](src/lib/actions/ServerAction.js))
1. **Enrollment / General Contact Form** ([src/components/faq/EnrollContactForm.jsx](src/components/faq/EnrollContactForm.jsx)):
   - **Action:** `submitUserQuery` → `POST ${NEXT_PUBLIC_DRF_API_URL}/api/contact/` (JSON).
   - **Fields:** `full_name`, `email` (required HTML5 + server check), `phone`, `subject` (`Enrollment`, `General Query`, `Corporate Training`, `Partnership`, `Others`), `message` (required HTML5 + server check).
   - **Bot Protection:** None (no honeypot or CAPTCHA).
   - **UX:** React 19 `useActionState` + `useFormStatus` pending state (`Sending...`). Displays `bg-brand-sage/60 text-brand-forest` banner on success or `bg-red-50 text-red-800` error banner on failure/missing API URL.
2. **Free Book Request Form** ([src/components/freeBook/FreeBookForm.jsx](src/components/freeBook/FreeBookForm.jsx)):
   - **Action:** `submitBookRequest` → `POST ${NEXT_PUBLIC_DRF_API_URL}/api/getbook/` (JSON).
   - **Fields:** `full_name` (required, `minLength={2}`, `maxLength={255}`), `email` (required), `phone` (required).
   - **Bot Protection:** None.
   - **UX:** Replaces form card on `success` with confirmation card (`Check Your Inbox!`); displays `bg-red-50 text-red-800` error alert on failure/missing API URL.

---

## 6. Design System, Color Tokens, Animations & Media Assets

### Color Palette & `@theme` Tokens ([src/app/globals.css](src/app/globals.css))
Tailwind CSS v4 `@theme` institutional 6-color palette (+ hover dark forest):
- `--color-brand-forest`: `#153D32`
- `--color-brand-forest-dark`: `#0E2B23`
- `--color-brand-ivory`: `#F5F2E9`
- `--color-brand-charcoal`: `#26312D`
- `--color-brand-gold`: `#B9A477`
- `--color-brand-sage`: `#DDE6DF`
- `--color-brand-white`: `#FFFFFF`
- Base `body`: `background-color: #FFFFFF; color: #26312D;`

**Non-Token Color Scan Result:**
- Zero `slate-*`, `gray-*`, or `emerald-*` utilities remain in `src/`.
- Only 1 deliberate brand-external raw hex remains in JSX: LinkedIn brand blue `bg-[#0a66c2] hover:bg-[#0855a1]` in [src/app/trainers/[slug]/page.jsx](src/app/trainers/%5Bslug%5D/page.jsx#L97) (plus semantic Tailwind `red-50`/`red-200`/`red-500`/`red-800` validation alerts in forms).
- **Gold Contrast Compliance:** Zero `text-brand-gold` usages exist anywhere in `src/` (only structural/graphical accents: `border-l-brand-gold`, `border-t-brand-gold`, `bg-brand-gold` 2px kicker bars / progress bar / active navbar indicator / dot markers).

### Typography, Radii & Spacing Conventions
- **Font:** Google Font `Outfit` (`font-sans`).
- **Containers:** `w-[90%] max-w-7xl mx-auto` or `w-[92%] max-w-7xl mx-auto` (`max-w-5xl` on progress timeline, `max-w-4xl` on blog details/FAQ list).
- **Border Radius Scale:**
  - `rounded-2xl`: major containers, modals, hero showcase frames
  - `rounded-xl`: standard content cards, gallery tiles, metadata boxes
  - `rounded-lg`: buttons, inputs, select/textarea, filter tabs, WhatsApp button
  - `rounded-md`: small corner format/status tags
  - `rounded-full`: circular avatars, status dots, marquee dots, `Read More` outline pill in `Foreword.jsx`
- **Surface Rhythm:**
  - **Homepage ([src/app/page.js](src/app/page.js)):** Pure white (`bg-brand-white`) across **all** homepage sections (except full-bleed photo heroes in `Banner.jsx` and `CampusPartnerSpotlight.jsx`, and the `bg-brand-ivory` `Footer`).
  - **Subpages:** Primarily `bg-brand-ivory` canvases with `bg-brand-white` cards, except `/our-strength` (strictly alternating `bg-brand-ivory` / `bg-brand-white` across all 6 sections), `/about/administration` (`bg-brand-white` Leadership + `bg-brand-ivory` Faculty), `/completed-batches` & `/success-stories` (`bg-brand-ivory` header + `bg-brand-white` body), and `/about/origin-story`, `/career`, `/enroll` (`bg-brand-white`).

### Animations & Motion
- **Scroll Reveal ([src/components/ui/ScrollReveal.jsx](src/components/ui/ScrollReveal.jsx)):** Opacity `0 → 1`, `y: 16 → 0`, duration `0.45s`, ease `[0.22, 1, 0.36, 1]`, `viewport={{ once: true, amount: "some", margin: "0px 0px -40px 0px" }}`, delay capped at `0.25s`, bypassed if `useReducedMotion()`.
- **Carousel Transitions:** `LeadershipSlider.jsx` uses `<AnimatePresence mode="wait">` + `<motion.div>` fade/8px vertical shift; `CompletedBatchesSlider.jsx` & `FeaturedCoursesSlider.jsx` use native CSS `scroll-snap` + `scrollBy`.
- **Founder Typewriter ([src/components/homepage/Foreword.jsx](src/components/homepage/Foreword.jsx)):** `useInView` triggers 30ms interval (`+2` chars/tick) with invisible height-reserving full-quote span and `useReducedMotion()` fallback.
- **CSS Keyframes:**
  - `@keyframes marquee-scroll` (28s linear infinite `-50%`, pauses on `.marquee-wrapper:hover`, disabled under `prefers-reduced-motion: reduce`) in [src/app/globals.css](src/app/globals.css).
  - `@keyframes fillProgress` (5s linear width progress bar) inline inside [src/components/homepage/TestimonialsSlider.jsx](src/components/homepage/TestimonialsSlider.jsx).

### Media & `public/` Assets Inventory
| File | Size | Referenced In | Status |
| --- | --- | --- | --- |
| `public/bannerVideo.mp4` | `2961.12 KB` | `Banner.jsx` (inside `{/* ... */}` JSX comment) | **Dormant / Commented Out** |
| `public/heroBanner.png` | `1791.99 KB` | `Banner.jsx` (active hero background) | Active |
| `public/flagshipBanner.png` | `1462.52 KB` | `GraduationGallery.jsx` | Active |
| `public/flagshipProgram.png` | `1186.26 KB` | `flagship-program/page.jsx` | Active |
| `public/greenery-logo.jpeg` | `780.22 KB` | `Navbar.jsx`, `Footer.jsx`, `loading.js`, fallback in `progress` & `testimonials` | Active |
| `public/Course_Curriculum_Solar_Offline_Batch.pdf` | `325.42 KB` | `flagship-program/page.jsx` | Active |
| `public/Course_Curriculum_Solar_Online_Batch.pdf` | `323.25 KB` | `flagship-program/page.jsx` | Active |
| `public/image1.jpg` – `image5.jpg` | `90.44`–`259.01 KB` | `GraduationGallery.jsx` | Active |
| `public/googlee44d31271f4c842c.html` | `0.05 KB` | Static Google Search Console verification file | Active (unreferenced in JS) |
| `src/app/favicon.ico` | `780.22 KB` | Next.js App Router icon | Active |

- **`<img>` vs `next/image`:** All 39 image elements across `src/` use standard HTML `<img>` tags rather than `next/image` (`<Image />`). Below-the-fold images include `loading="lazy" decoding="async"`; above-the-fold hero banners, Navbar logo, Loading logo, and expanded lightboxes load eagerly.

---

## 7. SEO, Analytics & Third-Party Integrations

- **`robots.txt` / `robots.js`:** `Not found`
- **`sitemap.xml` / `sitemap.js`:** `Not found`
- **`manifest.json` / `manifest.js`:** `Not found`
- **`opengraph-image.*` / `twitter-image.*`:** `Not found` (and no `openGraph` / `twitter` metadata blocks exist in `layout.js` or pages)
- **JSON-LD (`application/ld+json`):** `Not found`
- **Google Search Console Verification:** Present at [public/googlee44d31271f4c842c.html](public/googlee44d31271f4c842c.html)
- **Third-Party Integrations:**
  - **Google Analytics:** `@next/third-parties/google` `<GoogleAnalytics>` gated by `NEXT_PUBLIC_GA_MEASUREMENT_ID` in [src/app/layout.js](src/app/layout.js).
  - **Google Maps Embed & External Link:** `https://maps.google.com/maps?...&output=embed` `<iframe>` + Google Maps Search link in [src/app/enroll/page.jsx](src/app/enroll/page.jsx).
  - **YouTube Embed:** `https://www.youtube.com/embed/...` `<iframe>` for course videos in [src/app/courses/[slug]/page.jsx](src/app/courses/%5Bslug%5D/page.jsx).
  - **WhatsApp Floating Chat:** `https://wa.me/8801717736849` in [src/components/WhatsAppButton/WhatsappButton.jsx](src/components/WhatsAppButton/WhatsappButton.jsx).

---

## 8. Codebase Health Check, Recent Changes & Risk Flags

### Verification Runs (Read-Only, Executed 2026-12-18)
- **`npm.cmd run lint`:** **Passed** (`0 errors`, `39 warnings` — all `@next/next/no-img-element`).
- **`npm.cmd run build`:** **Passed** (`Next.js 16.2.11 (Turbopack)`, compiled in `4.0s`, `16/16` static/ISR routes generated, exit code `0`).
  - **Dynamic (`ƒ`) Routes:** `/`, `/about/photo-gallery`, `/about/progress`, `/blogs/[slug]`, `/completed-batches/[slug]`, `/courses/[slug]`, `/curriculum`, `/faq`, `/partners`, `/testimonials`, `/trainers/[slug]`.
  - **Static / ISR (`○`) Routes:** `/_not-found`, `/about/administration`, `/about/origin-story`, `/alumni` (`1m`), `/blogs` (`1m`), `/career`, `/completed-batches`, `/enroll`, `/flagship-program`, `/freeBook`, `/our-strength`, `/success-stories`, `/trainers` (`1m`).

### Risk & Technical Debt Audit
1. **Broken Image Paths in 2 Mock Files (Mock Mode):**
   - [src/mock/galleryMock.json](src/mock/galleryMock.json) references `/images/gallery/*.jpg` and [src/mock/progressMock.json](src/mock/progressMock.json) references `/images/progress/*.jpg`, which do not exist in `public/`. When `NEXT_PUBLIC_DRF_API_URL` is unset, `/about/photo-gallery` and `/about/progress` show broken images, and sorting by `created_at` / `updated_at` operates on `undefined` timestamps in mock JSON.
2. **Backend Env Key Mismatch in Commented-Out Fetch Blocks:**
   - [src/lib/api/ServerFetch.js](src/lib/api/ServerFetch.js#L326) (`getCampusPartner`) and [src/lib/api/ServerFetch.js](src/lib/api/ServerFetch.js#L347) (`getBrandPartners`) reference `process.env.NEXT_PUBLIC_API_URL` inside their commented-out `fetch` blocks, whereas all other API functions and `.env` use `NEXT_PUBLIC_DRF_API_URL`.
3. **Unused Legacy Code & Mock Data:**
   - `getFutureCourses()` in [src/lib/api/ServerFetch.js](src/lib/api/ServerFetch.js#L39-L59) and [src/mock/futureCoursesMock.json](src/mock/futureCoursesMock.json) are not imported anywhere.
4. **Heavy Uncompressed Local Assets in `public/` & `src/app/`:**
   - `public/heroBanner.png` (~1.79 MB), `public/flagshipBanner.png` (~1.46 MB), `public/flagshipProgram.png` (~1.19 MB), `public/greenery-logo.jpeg` (~780 KB), `src/app/favicon.ico` (~780 KB), and dormant `public/bannerVideo.mp4` (~2.96 MB) are unoptimized and served raw via `<img>` instead of WebP/AVIF or `next/image`.
5. **Missing SEO Essentials & Dynamic Metadata:**
   - No `robots.txt`, `sitemap.xml`, `manifest`, OpenGraph/Twitter image metadata, or JSON-LD structured data exist.
   - Dynamic routes [src/app/courses/[slug]/page.jsx](src/app/courses/%5Bslug%5D/page.jsx), [src/app/blogs/[slug]/page.jsx](src/app/blogs/%5Bslug%5D/page.jsx), and [src/app/trainers/[slug]/page.jsx](src/app/trainers/%5Bslug%5D/page.jsx) lack `generateMetadata` (only `completed-batches/[slug]` implements it), and static pages `/about/origin-story` and `/our-strength` fall back to the root metadata.
6. **Rendering & Data-Fetching Efficiency:**
   - [src/app/page.js](src/app/page.js) forces `dynamic = "force-dynamic"`, bypassing static/ISR caching for all 13 homepage sections on every request.
   - Detail routes (`blogs/[slug]`, `courses/[slug]`, `trainers/[slug]`, `completed-batches/[slug]`) fetch the full collection list and `.find()` by slug instead of hitting a slug detail endpoint.
   - `/courses`, `/alumni`, `/blogs`, and `/trainers` have no local mock fallback in `ServerFetch.js` (returning `[]` when `NEXT_PUBLIC_DRF_API_URL` is unset, causing `<FeaturedCoursesSection />` to render `null` on the homepage in offline/mock mode).
7. **Accessibility & Form Gaps:**
   - [GalleryGrid.jsx](src/components/Gallery/GalleryGrid.jsx), [GraduationGallery.jsx](src/components/homepage/GraduationGallery.jsx), and [FeaturedImageModal.jsx](src/components/blog/FeaturedImageModal.jsx) image modals lack `role="dialog"`, `aria-modal="true"`, and `Escape` key handlers (unlike `LeadershipSlider.jsx`, `BatchGallery.jsx`, `SuccessStoriesArchive.jsx`, and `Foreword.jsx`).
   - `EnrollContactForm.jsx` and `FreeBookForm.jsx` have no spam/bot protection (honeypot or rate-limit/CAPTCHA) beyond required-field checks.
8. **External Image Host Dependency:**
   - `Foreword.jsx` (`sanjid_icruuy.png`), `CampusPartnerSpotlight.jsx`, and `brandPartnersMock.json` use Cloudinary (`oystux7x`, `rpl43irf`), whereas `curriculumMock.json`, `partnersMock.json`, and `testimonialsMock.json` still depend on `i.ibb.co.com` (ImgBB), which can be less reliable in production.
