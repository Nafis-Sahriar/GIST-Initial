import { notFound } from "next/navigation";
import { getCourseBySlug, getCourses } from "@/lib/api/ServerFetch";
import { cleanArray, cleanText } from "@/lib/utils/courseHelpers";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CourseHero from "@/components/courses/CourseHero";
import CourseQuickInfo from "@/components/courses/CourseQuickInfo";
import CourseSectionNavigation from "@/components/courses/CourseSectionNavigation";
import CourseOverview from "@/components/courses/CourseOverview";
import CourseAudience from "@/components/courses/CourseAudience";
import CourseLearningOutcomes from "@/components/courses/CourseLearningOutcomes";
import CourseCurriculum from "@/components/courses/CourseCurriculum";
import CourseTools from "@/components/courses/CourseTools";
import CourseBenefits from "@/components/courses/CourseBenefits";
import CourseAssessment from "@/components/courses/CourseAssessment";
import CourseInstructorSidebar from "@/components/courses/CourseInstructorSidebar";
import CourseBatchList from "@/components/courses/CourseBatchList";
import CourseFAQ from "@/components/courses/CourseFAQ";
import CourseEnrollmentCTA from "@/components/courses/CourseEnrollmentCTA";
import CourseMobileStickyCTA from "@/components/courses/CourseMobileStickyCTA";

export async function generateStaticParams() {
  const courses = await getCourses({ includeDrafts: true });
  return courses
    .filter((course) => cleanText(course?.slug))
    .map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug, { includeDrafts: true });

  if (!course) {
    return {
      title: "Course Not Found | Greenery Institute of Science & Technology",
    };
  }

  const seo = course.seo || {};
  const basicInfo = course.basicInfo || {};

  const title =
    cleanText(seo.title) ||
    `${cleanText(basicInfo.title) || "Programme"} | Greenery Institute`;
  const description =
    cleanText(seo.description) ||
    cleanText(basicInfo.description) ||
    cleanText(basicInfo.subtitle) ||
    "Applied professional training programme at Greenery Institute of Science & Technology.";
  const keywords = cleanArray(seo.keywords);

  return {
    title,
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
  };
}

export default async function CourseDetailPage({ params }) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug, { includeDrafts: true });

  if (!course) {
    notFound();
  }

  const basicInfo = course.basicInfo || {};
  const details = course.courseDetails || {};
  const audience = course.audience || null;
  const learningOutcomes = cleanArray(course.learningOutcomes);
  const curriculumUnits = cleanArray(course.curriculum?.units);
  const toolsAndTech = cleanArray(course.toolsAndTechnologies).filter(
    (g) => cleanArray(g?.items).length > 0
  );
  const benefits = cleanArray(course.benefits).filter(
    (b) => cleanText(b?.title) || cleanText(b?.description)
  );
  const assessment = course.assessment || null;
  const hasAssessment = Boolean(
    assessment &&
      (assessment.required === true ||
        cleanArray(assessment.methods).length > 0 ||
        cleanArray(assessment.completionCriteria).length > 0 ||
        cleanText(assessment.finalProject))
  );
  const faqs = cleanArray(course.faqs).filter(
    (f) => cleanText(f?.question) && cleanText(f?.answer)
  );

  const hasOverview = Boolean(
    cleanText(basicInfo.description) ||
      cleanText(basicInfo.fullDescription) ||
      cleanText(details.trainingFormat?.description) ||
      cleanArray(details.prerequisites).length > 0 ||
      cleanArray(basicInfo.tags).length > 0
  );
  const hasAudience = Boolean(
    audience &&
      (cleanText(audience.description) ||
        cleanArray(audience.targetParticipants).length > 0)
  );

  const sections = [
    hasOverview ? { id: "overview", label: "Overview" } : null,
    hasAudience ? { id: "audience", label: "Who Should Attend" } : null,
    learningOutcomes.length > 0
      ? { id: "outcomes", label: "Learning Outcomes" }
      : null,
    curriculumUnits.length > 0
      ? { id: "curriculum", label: "Curriculum" }
      : null,
    toolsAndTech.length > 0 ? { id: "tools", label: "Tools & Tech" } : null,
    benefits.length > 0 ? { id: "benefits", label: "Benefits" } : null,
    hasAssessment ? { id: "assessment", label: "Assessment" } : null,
    { id: "batches", label: "Batches & Fees" },
    faqs.length > 0 ? { id: "faq", label: "FAQ" } : null,
  ].filter(Boolean);

  const curriculumUrl = course.curriculumUrl || null;

  return (
    <div className="min-h-screen bg-brand-white text-brand-charcoal pb-16 lg:pb-0">
      {/* Above-the-fold Dark Hero (unwrapped for LCP + transparent Navbar) */}
      <CourseHero course={course} />

      {/* Confirmed Programme Facts Band */}
      <CourseQuickInfo course={course} />

      {/* Sticky Section Anchor Bar */}
      {sections.length > 1 && <CourseSectionNavigation sections={sections} />}

      {/* Main Content Body */}
      <div className="w-full bg-brand-white py-12 sm:py-16">
        <div className="w-[92%] max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-8 space-y-10">
              <ScrollReveal>
                <CourseOverview course={course} />
              </ScrollReveal>

              {hasAudience && (
                <ScrollReveal>
                  <CourseAudience audience={audience} />
                </ScrollReveal>
              )}

              {learningOutcomes.length > 0 && (
                <ScrollReveal>
                  <CourseLearningOutcomes learningOutcomes={learningOutcomes} />
                </ScrollReveal>
              )}

              {curriculumUnits.length > 0 && (
                <ScrollReveal>
                  <CourseCurriculum
                    curriculum={course.curriculum}
                    totalLearningHours={details.totalLearningHours}
                  />
                </ScrollReveal>
              )}

              {toolsAndTech.length > 0 && (
                <ScrollReveal>
                  <CourseTools toolsAndTechnologies={toolsAndTech} />
                </ScrollReveal>
              )}

              {benefits.length > 0 && (
                <ScrollReveal>
                  <CourseBenefits benefits={benefits} />
                </ScrollReveal>
              )}

              {hasAssessment && (
                <ScrollReveal>
                  <CourseAssessment assessment={assessment} />
                </ScrollReveal>
              )}
            </div>

            <CourseInstructorSidebar
              className="lg:col-span-4"
              instructors={course?.instructors}
              organizations={course?.organizations}
              courseSlug={course?.slug}
              primaryBatch={course?.primaryBatch}
              curriculumUrl={curriculumUrl}
              videoEmbedUrl={course?.videoEmbedUrl}
              courseTitle={course?.basicInfo?.title}
            />
          </div>
        </div>
      </div>

      {/* Upcoming Batches & Fees */}
      <ScrollReveal>
        <CourseBatchList batches={course.batches} courseSlug={course.slug} />
      </ScrollReveal>

      {/* Conditional FAQ */}
      {faqs.length > 0 && (
        <ScrollReveal>
          <CourseFAQ faqs={faqs} />
        </ScrollReveal>
      )}

      {/* Final Institutional Enrollment CTA */}
      <ScrollReveal>
        <CourseEnrollmentCTA course={course} />
      </ScrollReveal>

      {/* Mobile Sticky Enrollment Bar */}
      <CourseMobileStickyCTA
        courseSlug={course.slug}
        primaryBatch={course.primaryBatch}
        enrollmentStatus={course.enrollmentStatus}
      />
    </div>
  );
}
