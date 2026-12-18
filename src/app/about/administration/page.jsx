import LeadershipSlider from "@/components/about/LeadershipSlider";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Administration & Leadership | GIST",
  description: "Meet the founding team, advisory board, and distinguished faculty behind Greenery Institute of Science & Technology.",
};

const leadershipTeam = [
  {
    name: "Sanjid Shahnoor",
    role: "Founder & Managing Director",
    org: "GREENERY ENERGY SOLUTION LTD",
    quote: '"The man who turned a skills gap into a polytechnic"',
    bio: "Built partnerships with three global energy giants — LESSO Solar, ZERO Technology, FOX ESS, ITEL Energy, BYD — while charting the course for Bangladesh's green future. Founded two green energy companies in Canada before returning to build GESL into a complete clean-energy ecosystem. Today leads an institution targeting 5,000+ certified green energy professionals by 2030.",
    avatar: "https://res.cloudinary.com/rpl43irf/image/upload/v1784972679/sanjid_aceo9e.jpg",
    tags: [
      "Solar Energy Systems",
      "Energy Storage",
      "EV Infrastructure",
      "Global Partnerships",
      "Clean-Tech Commercialization",
      "Sustainable Energy Transition",
    ],
  },
  {
    name: "Shahanur Alam Zibon",
    role: "Vice Principal | Head of Operations",
    org: "SKILL.JOBS (A CONCERN OF DAFFODIL GROUP)",
    quote: '"The bridge-builder between talent and opportunity"',
    bio: "Connects Greenery graduates to 10,000+ employers across Bangladesh and ASEAN. Holds BSc ECE, MBA in MIS (3.81 CGPA, DIU) and MA in International Relations (3.79 CGPA, JU) — a uniquely multidisciplinary lens on technical and human dimensions of workforce development.",
    avatar: "https://res.cloudinary.com/rpl43irf/image/upload/v1784972900/zibon_gd4vx7.jpg",
    tags: [
      "Talent Acquisition",
      "Business Development",
      "Workforce Development",
      "Career Counseling",
      "Corporate Partnerships",
      "Operations Management",
    ],
  },
  {
    name: "Asrafuzzaman Russel",
    role: "Advisory Board | Chief Operating Officer",
    org: "NOOR AUTOS LIMITED — BYD BANGLADESH | RUNNER GROUP",
    quote: '"Driving Bangladesh\'s electric mobility revolution"',
    bio: "Leads operational expansion of BYD in Bangladesh — sales strategy, dealer network development, customer experience and EV charging infrastructure build-out. Ensures Greenery's EV curriculum and commissioning protocols match the technologies graduates work with from day one.",
    avatar: "https://res.cloudinary.com/rpl43irf/image/upload/v1784972864/ashraf_aor9ee.jpg",
    tags: [
      "EV Operations",
      "Market Expansion",
      "Sustainable Transportation",
      "Dealer Network Development",
    ],
  },
];

const facultyMembers = [
  {
    name: "Dr. Mustafa Hasan",
    title: "BUSINESS DEVELOPMENT CONSULTANT, CHINA ELECTRONICS TECHNOLOGY GROUP",
    detail: "IoT-enabled renewable energy systems.",
    avatar: "https://res.cloudinary.com/rpl43irf/image/upload/v1784972932/mustafa_rkqhnx.png",
  },
  {
    name: "Dr. M Mizanur Rahman",
    title: "PROFESSOR, RAJSHAHI UNIVERSITY | EXECUTIVE DIRECTOR",
    detail: "Sustainable energy and resource engineering.",
    avatar: "https://res.cloudinary.com/rpl43irf/image/upload/v1784972942/mizanur_xz9yep.png",
  },
  {
    name: "Dr. Md. Akhtaruzzaman",
    title: "ASSOCIATE PROFESSOR & HEAD, DIU",
    detail: "Robotics and mechatronics engineering.",
    avatar: "https://res.cloudinary.com/rpl43irf/image/upload/v1784972754/akhter_q9diub.jpg",
  },
  {
    name: "Asrafuzzaman Russel",
    title: "COO, GREENERY ENERGY SOLUTION LTD.",
    detail: "Guest instructor · industry leadership.",
    avatar: "https://res.cloudinary.com/rpl43irf/image/upload/v1784972864/ashraf_aor9ee.jpg",
  },
  {
    name: "Lutfar Rahman",
    title: "SOLAR PV DESIGN ENGINEER / PROJECT ENGINEER, GESL",
    detail: "Solar PV design and project engineering.",
    avatar: "https://res.cloudinary.com/rpl43irf/image/upload/v1784972749/lutfar_sblpnz.png",
  },
  {
    name: "Tanvir Imteaz",
    title: "MANAGER, TECHNICAL & SALES, GESL",
    detail: "Technical sales and solar industry exposure.",
    avatar: "https://res.cloudinary.com/rpl43irf/image/upload/v1784972741/tanvir_bewiy6.png",
  },
  {
    name: "Md. Nahidul Islam Rabbi Sheikh",
    title: "TECHNICAL TRAINER & ELECTRICAL ENGINEERING SPECIALIST",
    detail: "PLC automation, electrical systems and engineering design.",
    avatar: "https://res.cloudinary.com/rpl43irf/image/upload/v1784972735/nahid_onui3j.jpg",
  },
];

export default function AdministrationPage() {
  return (
    <div className="bg-brand-white text-brand-charcoal selection:bg-brand-forest selection:text-brand-white">
      {/* Section 1 — Leadership & Advisory Board */}
      <section className="bg-brand-white pt-32 pb-20">
        <div className="w-[90%] max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
              ADMINISTRATION · LEADERSHIP
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.15] mb-4 text-brand-charcoal">
              The people behind{" "}
              <span className="text-brand-forest">the institution.</span>
            </h1>

            <p className="text-brand-charcoal/75 text-base sm:text-lg font-normal leading-relaxed">
              A founding team and advisory board drawn from Bangladesh&apos;s most accomplished industrial, academic and workforce-development organizations.
            </p>
          </div>

          <LeadershipSlider leaders={leadershipTeam} />
        </div>
      </section>

      {/* Section 2 — Faculty: Instructors & Mentors */}
      <section className="bg-brand-ivory py-20 border-t border-brand-sage">
        <div className="w-[90%] max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
              <div className="lg:col-span-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
                  FACULTY · INSTRUCTORS & MENTORS
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.15] text-brand-charcoal">
                  The engineers, professors and industry leaders in the classroom.
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm text-brand-charcoal/75 leading-relaxed font-normal">
                  An interdisciplinary faculty spanning IoT-enabled renewables, sustainable energy engineering, robotics, solar PV design, PLC automation and industry leadership.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {facultyMembers.map((faculty, fIdx) => (
                <div
                  key={fIdx}
                  className="rounded-xl border border-brand-sage bg-brand-white overflow-hidden shadow-xs hover:border-brand-forest/40 transition-colors duration-200 flex flex-col"
                >
                  <div className="aspect-square w-full bg-brand-ivory border-b border-brand-sage overflow-hidden">
                    <img
                      src={faculty.avatar}
                      alt={faculty.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-base font-semibold text-brand-charcoal leading-snug mb-2">
                      {faculty.name}
                    </h3>
                    <p className="text-[11px] font-semibold text-brand-forest uppercase tracking-wider mb-3 leading-snug">
                      {faculty.title}
                    </p>
                    <p className="text-xs text-brand-charcoal/75 leading-relaxed font-normal mt-auto">
                      {faculty.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
