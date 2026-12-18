import EnrollContactForm from "@/components/faq/EnrollContactForm";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  FiPhone,
  FiMail,
  FiGlobe,
  FiUsers,
  FiArrowRight,
  FiBookOpen,
  FiBriefcase,
  FiLayers,
  FiShield,
  FiBook,
  FiMapPin,
  FiExternalLink,
} from "react-icons/fi";

export const metadata = {
  title: "Enrollment & Contact | GIST",
  description:
    "Join Bangladesh's green energy revolution. Reserve your seat for the next intake.",
};

const inquiries = [
  {
    label: "HOTLINE",
    value: "+880 1717-736849",
    icon: FiPhone,
    isLink: true,
    href: "tel:+8801717736849",
  },
  {
    label: "EMAIL",
    value: "greenery.institute@gmail.com",
    icon: FiMail,
    isLink: true,
    href: "mailto:greenery.institute@gmail.com",
  },
  {
    label: "WEBSITE",
    value: "www.greenery.institute",
    icon: FiGlobe,
    isLink: true,
    href: "https://www.greenery.institute",
  },
  {
    label: "ORGANIZED BY",
    value: "Greenery Institute",
    icon: FiUsers,
    isLink: false,
  },
];

const campuses = [
  {
    label: "MAIN CAMPUS & Head Office",
    address: "Lift-8, House-87, Road-13, Sector-10, Uttara, Dhaka-1230",
  },
];

const targetAudiences = [
  {
    title: "Fresh Engineering Graduates",
    desc: "BSc/Diploma in EEE, ME, ICT or related fields",
    icon: FiBookOpen,
  },
  {
    title: "Entrepreneurs & Business Owners",
    desc: "Solar installers, energy consultants, contractors",
    icon: FiBriefcase,
  },
  {
    title: "Career Changers",
    desc: "Any technical background seeking a green-sector transition",
    icon: FiLayers,
  },
  {
    title: "Working Professionals",
    desc: "Energy, construction, manufacturing, utilities",
    icon: FiUsers,
  },
  {
    title: "Government & Utility Staff",
    desc: "BPDB, DESCO, DPDC, PGCB, SREDA",
    icon: FiShield,
  },
  {
    title: "Industry Trainers & Educators",
    desc: "Polytechnic instructors, vocational educators",
    icon: FiBook,
  },
];

export default function EnrollPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-white text-brand-charcoal selection:bg-brand-forest selection:text-brand-white">
      <div className="w-[90%] max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-4">
            Contact & Enrollment
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight mb-6 text-brand-charcoal">
            Join Bangladesh&apos;s <span className="text-brand-forest">green</span>{" "}
            <br className="hidden sm:block" />
            <span className="text-brand-forest">energy revolution.</span>
          </h1>

          <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed font-normal max-w-2xl">
            Every chapter in this profile tells part of the same story — a story
            about a nation that refused to miss its moment, a founder who saw a
            gap and chose to fill it, and students who are choosing to be part
            of something larger than themselves.
          </p>
        </div>

        {/* Two Column Grid */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="flex flex-col gap-6 h-full">
              <div className="bg-brand-white border border-brand-sage rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
              <h2 className="text-xl sm:text-2xl font-semibold text-brand-charcoal mb-8">
                Enrollment & Program Inquiries
              </h2>

              <div className="space-y-6 mb-12">
                {inquiries.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-5">
                    <div className="w-11 h-11 rounded-lg bg-brand-ivory border border-brand-sage text-brand-forest flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-brand-forest uppercase tracking-wider mb-1">
                        {item.label}
                      </p>
                      {item.isLink ? (
                        <a
                          href={item.href}
                          className="text-sm sm:text-base font-semibold text-brand-charcoal hover:text-brand-forest transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm sm:text-base font-semibold text-brand-charcoal">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold text-brand-charcoal mb-6">
                GIST Campus Location and Address
              </h2>

              <div className="space-y-4">
                {campuses.map((campus, idx) => (
                  <div
                    key={idx}
                    className="bg-brand-ivory border border-brand-sage rounded-xl p-5"
                  >
                    <p className="text-[11px] font-semibold text-brand-forest uppercase tracking-wider mb-2">
                      {campus.label}
                    </p>
                    <p className="text-sm text-brand-charcoal/75 leading-relaxed">
                      {campus.address}
                    </p>
                  </div>
                  ))}
                </div>
              </div>

              {/* Campus Google Map Card */}
              <div className="flex-1 flex flex-col bg-brand-white border border-brand-sage rounded-2xl overflow-hidden min-h-[320px] shadow-xs">
                <div className="px-6 py-4 border-b border-brand-sage/60 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <FiMapPin className="w-4 h-4 text-brand-forest shrink-0" />
                    <h3 className="text-sm font-semibold text-brand-charcoal">
                      Campus Map
                    </h3>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=House+87,+Road+13,+Sector+10,+Uttara,+Dhaka+1230,+Bangladesh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-forest hover:underline underline-offset-4"
                  >
                    <span>Open in Google Maps</span>
                    <FiExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
                <div className="relative flex-1 w-full min-h-[260px] bg-brand-ivory">
                  <iframe
                    src="https://maps.google.com/maps?q=House+87,+Road+13,+Sector+10,+Uttara,+Dhaka+1230,+Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    title="Greenery Institute of Science & Technology (GIST) Campus Location — Uttara, Dhaka"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="w-full h-full min-h-[260px] border-0"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-8 h-full">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-brand-charcoal mb-6">
                  Who Should Enroll?
                </h2>

                <div className="flex flex-col gap-3">
                  {targetAudiences.map((audience, idx) => (
                    <div
                      key={idx}
                      className="bg-brand-white border border-brand-sage rounded-xl p-4 flex items-center gap-4 shadow-xs hover:border-brand-forest/40 transition-colors duration-200"
                    >
                      <div className="w-11 h-11 rounded-lg bg-brand-ivory border border-brand-sage text-brand-forest flex items-center justify-center shrink-0">
                        <audience.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-brand-charcoal mb-0.5">
                          {audience.title}
                        </h3>
                        <p className="text-xs text-brand-charcoal/75">
                          {audience.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto bg-brand-white border border-brand-sage border-l-4 border-l-brand-gold rounded-2xl p-8 sm:p-10 shadow-xs">
                <p className="text-xs font-semibold text-brand-forest uppercase tracking-[0.15em] mb-4">
                  BE SKILLED · GET HIRED · BUILD THE FUTURE
                </p>

                <h3 className="text-2xl sm:text-3xl font-semibold text-brand-charcoal mb-4 leading-tight">
                  Ready to power Bangladesh&apos;s clean energy future?
                </h3>

                <p className="text-sm text-brand-charcoal/75 mb-8 max-w-md">
                  Limited batches of 20–30 participants. Reserve your seat in
                  the next intake.
                </p>

                <a
                  href="tel:+8801717736849"
                  className="group inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-6 py-3.5 text-sm font-semibold text-brand-white transition-colors duration-200"
                >
                  <span>Call to Reserve a Seat</span>
                  <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Contact Form Component */}
      <ScrollReveal>
        <div className="text-brand-charcoal">
          <EnrollContactForm />
        </div>
      </ScrollReveal>
    </div>
  );
}
