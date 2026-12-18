import Link from "next/link";
import { FiArrowRight, FiAlertCircle, FiDownload, FiUser, FiCalendar, FiClock } from "react-icons/fi";
import { getFlagshipProgram } from "@/lib/api/ServerFetch";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "14-Day Flagship Program | GIST",
  description: "Bangladesh's most comprehensive short-course certification in renewable energy.",
};

export default async function FlagshipProgramPage() {
  let programData = null;
  let hasError = false;

  try {
    programData = await getFlagshipProgram();
  } catch (error) {
    console.error("Failed to fetch flagship program:", error);
    hasError = true;
  }

  if (hasError || !programData || !programData.course || !programData.course.sessions) {
    return (
      <div className="min-h-screen pt-32 pb-24 bg-brand-ivory flex items-center justify-center">
        <div className="w-[90%] max-w-2xl mx-auto text-center bg-brand-white border border-brand-sage rounded-2xl p-10 sm:p-16 shadow-xs">
          <div className="w-16 h-16 mx-auto bg-brand-ivory rounded-xl border border-brand-sage flex items-center justify-center mb-8">
            <FiAlertCircle className="w-7 h-7 text-brand-forest" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-brand-charcoal mb-4">
            Program Details Coming Soon
          </h1>
          <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed mb-10 max-w-lg mx-auto">
            We are currently updating the syllabus and enrollment details for the 14-Day Flagship Program. Please check back shortly.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-6 py-3 text-sm font-semibold text-brand-white transition-colors"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const { course } = programData;
  const { sessions } = course;

  return (
    <div className="min-h-screen w-full">
      <section className="relative pt-36 pb-24 border-b border-white/10 overflow-hidden bg-brand-charcoal">
        <div className="absolute inset-0 z-0">
          <img
            src="/flagshipProgram.png"
            alt="Students in flagship training program"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-charcoal/85"></div>
        </div>

        <div className="relative z-10 w-[90%] max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-brand-white/85 uppercase tracking-[0.15em] mb-4">
              The Flagship Program
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-brand-white leading-[1.15] tracking-tight mb-6">
              The 14-Day Solar PV & EV Charger <br className="hidden sm:block" />
              <span className="text-brand-white">professional training.</span>
            </h1>

            <p className="text-base sm:text-lg text-brand-white/80 leading-relaxed font-normal mb-8 max-w-2xl">
              Bangladesh&apos;s most comprehensive short-course certification in renewable energy: thirteen classroom, laboratory and software design days covering solar PV and EV charger installation, culminating in a live industrial site visit, EV charger commissioning and a final project presentation.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <a
                  href="/Course_Curriculum_Solar_Offline_Batch.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-transparent border border-brand-white/30 px-5 py-3 text-sm font-semibold text-brand-white transition-colors duration-200 hover:bg-brand-white/10 w-full sm:w-auto justify-center"
                >
                  <FiDownload className="w-4 h-4 text-brand-white" />
                  <span>Offline Batch Curriculum</span>
                </a>

                <a
                  href="/Course_Curriculum_Solar_Online_Batch.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-transparent border border-brand-white/30 px-5 py-3 text-sm font-semibold text-brand-white transition-colors duration-200 hover:bg-brand-white/10 w-full sm:w-auto justify-center"
                >
                  <FiDownload className="w-4 h-4 text-brand-white" />
                  <span>Online Batch Curriculum</span>
                </a>
              </div>

              <div>
                <Link
                  href="/enroll"
                  className="group inline-flex items-center gap-3 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-7 py-3.5 text-sm font-semibold text-brand-white transition-colors duration-200 w-full sm:w-auto justify-center"
                >
                  <span>Enroll Now</span>
                  <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-ivory">
        <div className="w-[90%] max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="mb-16 bg-brand-white rounded-xl border border-brand-sage p-6 sm:p-8 flex flex-wrap gap-8 justify-between items-center shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest">
                <FiCalendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-brand-charcoal/60 font-medium uppercase tracking-wider">Schedule</p>
                <p className="text-sm font-semibold text-brand-charcoal">{course.schedule_type}</p>
              </div>
            </div>

            <div className="hidden sm:block w-px h-12 bg-brand-sage"></div>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest">
                <FiClock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-brand-charcoal/60 font-medium uppercase tracking-wider">Timing</p>
                <p className="text-sm font-semibold text-brand-charcoal">{course.class_time}</p>
              </div>
            </div>

            <div className="hidden sm:block w-px h-12 bg-brand-sage"></div>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest">
                <FiAlertCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-brand-charcoal/60 font-medium uppercase tracking-wider">Format</p>
                <p className="text-sm font-semibold text-brand-charcoal">{course.type}</p>
              </div>
            </div>
          </div>
          </ScrollReveal>

          <div className="mb-24">
            <ScrollReveal>
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-charcoal mb-8 text-center sm:text-left">
                The {course.total_days}-Day Journey
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-6">
              {sessions.map((session, index) => (
                <ScrollReveal key={index} delay={(index % 3) * 0.05}>
                  <div className="bg-brand-white border border-brand-sage rounded-xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 sm:gap-8 shadow-xs">
                  <div className="shrink-0 flex md:flex-col items-center md:items-start gap-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-brand-ivory border border-brand-sage border-t-2 border-t-brand-gold flex flex-col items-center justify-center text-brand-forest shrink-0">
                      <span className="text-[10px] font-semibold uppercase tracking-widest mb-0.5">
                        Day
                      </span>
                      <span className="text-2xl sm:text-3xl font-bold leading-none">
                        {session.day}
                      </span>
                    </div>
                    <div className="md:mt-2 text-left md:text-center md:w-20">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-brand-ivory border border-brand-sage text-xs font-semibold text-brand-charcoal/75">
                        {session.day_of_week}
                      </span>
                    </div>
                  </div>

                  <div className="grow flex flex-col justify-center">
                    <h3 className="text-lg sm:text-xl font-semibold text-brand-charcoal mb-3 leading-snug">
                      {session.session_focus}
                    </h3>
                    <p className="text-sm text-brand-charcoal/75 leading-relaxed font-normal mb-6">
                      {session.key_topics_activities}
                    </p>

                    <div className="mt-auto pt-5 border-t border-brand-sage flex items-start gap-3">
                      <div className="mt-0.5 w-8 h-8 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest shrink-0">
                        <FiUser className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col">
                        <p className="text-sm font-semibold text-brand-charcoal">{session.trainer.name}</p>
                        {(session.trainer.designation || session.trainer.organization) && (
                          <p className="text-xs text-brand-charcoal/60 mt-0.5 leading-relaxed">
                            {session.trainer.designation} {session.trainer.organization}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
