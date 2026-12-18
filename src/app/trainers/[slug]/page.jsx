import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiMail,
  FiPhone,
  FiMapPin,
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiCheckCircle,
  FiUser,
  FiExternalLink,
} from "react-icons/fi";
import { getTrainers } from "@/lib/api/ServerFetch";
import { FaLinkedin } from "react-icons/fa";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default async function TrainerDetailsPage({ params }) {
  const { slug } = await params;

  const trainers = await getTrainers();
  const trainer = trainers.find((t) => t.slug === slug);

  if (!trainer) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-ivory selection:bg-brand-forest selection:text-brand-white">
      <div className="w-[90%] max-w-7xl mx-auto">
        <Link
          href="/trainers"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-forest hover:text-brand-forest-dark mb-10 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to all trainers
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Image & Contact Card */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-32 lg:h-fit z-10 lg:pb-8">
            <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-xs border border-brand-sage bg-brand-white relative">
              {trainer.image_url ? (
                <img
                  src={trainer.image_url}
                  alt={trainer.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <FiUser className="w-20 h-20 text-brand-charcoal/30" />
                </div>
              )}
            </div>

            {trainer.personal_details && (
              <div className="bg-brand-white p-6 sm:p-8 rounded-xl border border-brand-sage shadow-xs flex flex-col gap-4">
                <h3 className="text-lg font-semibold text-brand-charcoal mb-2">Contact Details</h3>

                {trainer.personal_details.email && (
                  <div className="flex items-center gap-3 text-brand-charcoal/75">
                    <div className="w-9 h-9 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest shrink-0">
                      <FiMail className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium break-all">{trainer.personal_details.email}</span>
                  </div>
                )}

                {trainer.personal_details.phone && (
                  <div className="flex items-center gap-3 text-brand-charcoal/75">
                    <div className="w-9 h-9 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest shrink-0">
                      <FiPhone className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">{trainer.personal_details.phone}</span>
                  </div>
                )}

                {trainer.personal_details.from && (
                  <div className="flex items-center gap-3 text-brand-charcoal/75">
                    <div className="w-9 h-9 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest shrink-0">
                      <FiMapPin className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">{trainer.personal_details.from}</span>
                  </div>
                )}
              </div>
            )}

            {(trainer.linkedin_url || trainer.portfolio_url) && (
              <div className="flex flex-col gap-3">
                {trainer.linkedin_url && (
                  <a
                    href={trainer.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full rounded-lg bg-[#0a66c2] hover:bg-[#0855a1] px-6 py-3.5 text-sm font-semibold text-brand-white transition-colors duration-200"
                  >
                    <FaLinkedin className="w-4 h-4" />
                    <span>View LinkedIn Profile</span>
                  </a>
                )}
                {trainer.portfolio_url && (
                  <a
                    href={trainer.portfolio_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full rounded-lg border border-brand-sage bg-brand-white hover:bg-brand-ivory px-6 py-3.5 text-sm font-semibold text-brand-charcoal hover:text-brand-forest transition-colors duration-200"
                  >
                    <FiExternalLink className="w-4 h-4" />
                    <span>View Personal Portfolio</span>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Bio & Experience */}
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-4">
              {trainer.name}
            </h1>
            <p className="text-xl sm:text-2xl text-brand-forest font-medium leading-snug mb-8">
              {trainer.designation}
            </p>

            {trainer.trainer_summary && (
              <div className="prose max-w-none mb-12">
                <p className="text-lg text-brand-charcoal/75 leading-relaxed whitespace-pre-line">
                  {trainer.trainer_summary}
                </p>
              </div>
            )}

            {trainer.core_training_competencies && trainer.core_training_competencies.length > 0 && (
              <ScrollReveal>
                <div className="mb-12">
                <h3 className="text-xl font-semibold text-brand-charcoal mb-6 flex items-center gap-3">
                  <FiCheckCircle className="text-brand-forest w-5 h-5" />
                  Core Training Competencies
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {trainer.core_training_competencies.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 bg-brand-white p-4 rounded-xl border border-brand-sage shadow-xs"
                    >
                      <div className="w-2 h-2 rounded-full bg-brand-gold mt-2 shrink-0"></div>
                      <span className="text-brand-charcoal/85 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
              </ScrollReveal>
            )}

            {trainer.professional_experience && trainer.professional_experience.length > 0 && (
              <ScrollReveal>
                <div className="mb-12">
                <h3 className="text-xl font-semibold text-brand-charcoal mb-6 flex items-center gap-3">
                  <FiBriefcase className="text-brand-forest w-5 h-5" />
                  Professional Experience
                </h3>
                <div className="space-y-6">
                  {trainer.professional_experience.map((exp, index) => (
                    <div
                      key={index}
                      className="bg-brand-white p-6 sm:p-8 rounded-xl border border-brand-sage shadow-xs"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                        <div>
                          <h4 className="text-lg font-semibold text-brand-charcoal">{exp.designation}</h4>
                          <p className="text-brand-forest font-semibold">{exp.company_name}</p>
                        </div>
                        <span className="inline-block px-3 py-1 bg-brand-ivory border border-brand-sage text-xs font-semibold text-brand-charcoal/75 rounded-lg shrink-0">
                          {exp.start_date ? exp.start_date.slice(0, 4) : ""} -{" "}
                          {exp.end_date ? exp.end_date.slice(0, 4) : "Present"}
                        </span>
                      </div>

                      {exp.bullet_points && exp.bullet_points.length > 0 && (
                        <ul className="space-y-2 mt-4">
                          {exp.bullet_points.map((point, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3 text-brand-charcoal/75 text-sm leading-relaxed"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 shrink-0"></span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              </ScrollReveal>
            )}

            <ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {trainer.education && trainer.education.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold text-brand-charcoal mb-6 flex items-center gap-3">
                    <FiBookOpen className="text-brand-forest w-5 h-5" />
                    Education
                  </h3>
                  <div className="space-y-4">
                    {trainer.education.map((edu, index) => (
                      <div
                        key={index}
                        className="pb-4 border-b border-brand-sage last:border-0 last:pb-0"
                      >
                        <h4 className="text-base font-semibold text-brand-charcoal leading-snug">
                          {edu.degree}
                        </h4>
                        <p className="text-sm font-medium text-brand-forest my-1">
                          {edu.field_of_study}
                        </p>
                        <p className="text-sm text-brand-charcoal/75">{edu.institution}</p>
                        <p className="text-xs text-brand-charcoal/60 mt-1 font-semibold">
                          {edu.start_year} - {edu.end_year}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {trainer.certifications_and_training &&
                trainer.certifications_and_training.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold text-brand-charcoal mb-6 flex items-center gap-3">
                      <FiAward className="text-brand-forest w-5 h-5" />
                      Certifications
                    </h3>
                    <div className="space-y-4">
                      {trainer.certifications_and_training.map((cert, index) => (
                        <div
                          key={index}
                          className="bg-brand-white p-5 rounded-xl border border-brand-sage shadow-xs"
                        >
                          <h4 className="text-sm font-semibold text-brand-charcoal mb-1 leading-snug">
                            {cert.certificate_name}
                          </h4>
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs text-brand-charcoal/60">{cert.issuer}</p>
                            <span className="text-[11px] font-semibold bg-brand-ivory text-brand-charcoal/75 px-2 py-0.5 rounded-md border border-brand-sage">
                              {cert.year}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
