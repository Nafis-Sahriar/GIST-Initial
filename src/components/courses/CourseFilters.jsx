"use client";

import { FiChevronDown, FiSearch, FiX } from "react-icons/fi";

const FORMAT_OPTIONS = [
  { value: "all", label: "All Formats" },
  { value: "offline", label: "Offline" },
  { value: "online", label: "Online" },
  { value: "hybrid", label: "Hybrid" },
];

export default function CourseFilters({
  categories = [],
  selectedCategory,
  onCategoryChange,
  selectedFormat,
  onFormatChange,
  searchQuery,
  onSearchChange,
  totalCount,
  filteredCount,
  onReset,
}) {
  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedFormat !== "all" ||
    searchQuery.trim().length > 0;

  return (
    <div className="mb-8 pb-6 border-b border-brand-sage/80">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Search Input */}
        <div className="relative md:col-span-6">
          <FiSearch
            className="w-4 h-4 text-brand-charcoal/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search courses, skills, or tools..."
            aria-label="Search courses"
            className="w-full bg-brand-white border border-brand-sage rounded-lg pl-10 pr-9 py-2.5 text-sm text-brand-charcoal placeholder:text-brand-charcoal/50 focus:outline-none focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/15 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-brand-charcoal/55 hover:text-brand-charcoal cursor-pointer"
            >
              <FiX className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter by Format Dropdown */}
        <div className="relative md:col-span-3">
          <select
            value={selectedFormat}
            onChange={(e) => onFormatChange(e.target.value)}
            aria-label="Filter by format"
            className="w-full appearance-none bg-brand-white border border-brand-sage rounded-lg pl-3.5 pr-9 py-2.5 text-sm text-brand-charcoal focus:outline-none focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/15 transition-colors cursor-pointer"
          >
            {FORMAT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <FiChevronDown
            className="w-4 h-4 text-brand-charcoal/55 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Filter by Category Dropdown */}
        <div className="relative md:col-span-3">
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            aria-label="Filter by category"
            className="w-full appearance-none bg-brand-white border border-brand-sage rounded-lg pl-3.5 pr-9 py-2.5 text-sm text-brand-charcoal focus:outline-none focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/15 transition-colors cursor-pointer"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <FiChevronDown
            className="w-4 h-4 text-brand-charcoal/55 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Results Count & Optional Reset */}
      <div className="mt-3 flex items-center justify-between gap-4 text-xs sm:text-sm text-brand-charcoal/65">
        <span>
          Showing{" "}
          <strong className="font-semibold text-brand-charcoal">
            {filteredCount}
          </strong>{" "}
          of{" "}
          <strong className="font-semibold text-brand-charcoal">
            {totalCount}
          </strong>{" "}
          courses
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-brand-forest font-semibold hover:underline underline-offset-4 cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>
    </div>
  );
}
