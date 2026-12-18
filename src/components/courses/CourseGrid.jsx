"use client";

import { useMemo, useState } from "react";
import CourseCard from "@/components/courses/CourseCard";
import CourseFilters from "@/components/courses/CourseFilters";

export default function CourseGrid({ courses = [], categories = [] }) {
  const safeCourses = Array.isArray(courses) ? courses.filter(Boolean) : [];
  const safeCategories = Array.isArray(categories)
    ? categories.filter((c) => c && c.id && c.name)
    : [];

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFormat, setSelectedFormat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return safeCourses.filter((course) => {
      if (!course) return false;

      if (
        selectedCategory !== "all" &&
        course.basicInfo?.categoryId !== selectedCategory
      ) {
        return false;
      }

      if (selectedFormat !== "all") {
        const formatType =
          course.courseDetails?.trainingFormat?.type?.toLowerCase();
        const modes = Array.isArray(course.courseDetails?.trainingFormat?.modes)
          ? course.courseDetails.trainingFormat.modes.map((m) =>
              String(m).toLowerCase()
            )
          : [];

        const matchesFormat =
          formatType === selectedFormat || modes.includes(selectedFormat);
        if (!matchesFormat) return false;
      }

      if (query) {
        const haystack = [
          course.basicInfo?.title,
          course.basicInfo?.subtitle,
          course.basicInfo?.description,
          course.category?.name,
          ...(Array.isArray(course.basicInfo?.tags)
            ? course.basicInfo.tags
            : []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }, [safeCourses, selectedCategory, selectedFormat, searchQuery]);

  const handleReset = () => {
    setSelectedCategory("all");
    setSelectedFormat("all");
    setSearchQuery("");
  };

  return (
    <div>
      <CourseFilters
        categories={safeCategories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedFormat={selectedFormat}
        onFormatChange={setSelectedFormat}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalCount={safeCourses.length}
        filteredCount={filteredCourses.length}
        onReset={handleReset}
      />

      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id || course.slug} course={course} />
          ))}
        </div>
      ) : (
        <div className="bg-brand-ivory border border-brand-sage rounded-2xl p-10 sm:p-12 text-center">
          <p className="text-base sm:text-lg font-semibold text-brand-charcoal">
            No courses match your selected filters.
          </p>
          <p className="mt-2 text-sm text-brand-charcoal/70 max-w-md mx-auto">
            Try clearing your search query or switching to another category or
            training format.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg bg-brand-forest hover:bg-brand-forest-dark text-brand-white transition-colors"
          >
            Show All Courses
          </button>
        </div>
      )}
    </div>
  );
}
