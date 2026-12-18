import mockCurriculum from "@/mock/curriculumMock.json";
import mockPartners from "@/mock/partnersMock.json";
import mockTestimonials from "@/mock/testimonialsMock.json";
import mockFAQs from "@/mock/faqMock.json";
import mockProgress from "@/mock/progressMock.json";
import mockGallery from "@/mock/galleryMock.json";
import mockCompletedBatches from "@/mock/completedBatchesMock.json";
import mockSuccessStories from "@/mock/successStoriesMock.json";
import campusPartnerMock from "@/mock/campusPartnerMock.json";
import brandPartnersMock from "@/mock/brandPartnersMock.json";
import coursesDataMock from "@/mock/coursesDataMock.json";
import mockHomepageStats from "@/mock/homepageStatsMock.json";
import mockInfrastructure from "@/mock/infrastructureMock.json";
import {
  enrichCatalogCourses,
  enrichCourse,
} from "@/lib/utils/courseHelpers";


const DRF_BASE_URL = process.env.NEXT_PUBLIC_DRF_API_URL;

// 1. Curriculum
export async function getCurriculum(featuredOnly = false) {
  if (!DRF_BASE_URL) {
    return featuredOnly
      ? mockCurriculum.filter((item) => item.is_featured).slice(0, 4)
      : mockCurriculum;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/curriculum/`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch curriculum.");
  }

  const data = await res.json();

  return featuredOnly
    ? data.results.filter((item) => item.is_featured).slice(0, 4)
    : data.results;
}

// 3. Global Partners
export async function getGlobalPartners() {
  if (!DRF_BASE_URL) {
    return mockPartners;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/partners/`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch partners.");
  }

  const data = await res.json();
  return data.results;
}

// 4. Testimonials
export async function getTestimonials() {
  if (!DRF_BASE_URL) {
    return mockTestimonials;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/testimonials/`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch testimonials.");
  }

  const data = await res.json();
  return data.results;
}

// 5. FAQs
export async function getFAQs() {
  if (!DRF_BASE_URL) {
    return mockFAQs;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/faqs/`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch FAQs.");
  }

  const data = await res.json();
  return data.results;
}

// 6. GSIT Progress
export async function getGSITProgress() {
  if (!DRF_BASE_URL) {
    return mockProgress;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/progress/`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch progress.");
  }

  const data = await res.json();
  return data.results;
}

// 7. Gallery
export async function getGalleryImages() {
  if (!DRF_BASE_URL) {
    return mockGallery;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/gallery/`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch gallery.");
  }

  const data = await res.json();
  return data.results;
}

// 9. Admission Data
export async function getAdmissionData() {
  const DRF_BASE_URL = process.env.NEXT_PUBLIC_DRF_API_URL;
  
  if (!DRF_BASE_URL) {
    return null; 
  }

  const res = await fetch(`${DRF_BASE_URL}/api/countdown/`, {
    // next: { revalidate: 60 },
    cache: "no-store",

  });

  if (!res.ok) {
    console.error("Failed to fetch admission data.");
    return null;
  }

  return await res.json();
}

// 10. Universal Course Catalog & Courses (Backend-ready; currently returning local mock data)
export async function getCourseCatalog() {
  // TODO: Uncomment when Django backend endpoint `/api/course-catalog/` is ready
  /*
  const apiUrl = process.env.NEXT_PUBLIC_DRF_API_URL;
  if (apiUrl) {
    try {
      const res = await fetch(`${apiUrl}/api/course-catalog/`, {
        next: { revalidate: 60 },
      });
      if (!res.ok) {
        console.error(`Failed to fetch course catalog: ${res.status}`);
        return {
          categories: [],
          courses: [],
          instructors: [],
          organizations: [],
          courseBatches: [],
        };
      }
      return await res.json();
    } catch (error) {
      console.error("Error fetching course catalog:", error);
      return {
        categories: [],
        courses: [],
        instructors: [],
        organizations: [],
        courseBatches: [],
      };
    }
  }
  */
  return coursesDataMock || {
    categories: [],
    courses: [],
    instructors: [],
    organizations: [],
    courseBatches: [],
  };
}

export async function getCourses({ includeDrafts = true } = {}) {
  const catalog = await getCourseCatalog();
  return enrichCatalogCourses(catalog, { includeDrafts });
}

export async function getFlagshipCourses({ includeDrafts = true } = {}) {
  const courses = await getCourses({ includeDrafts });
  return courses.filter((course) => course?.isFlagship === true);
}

export async function getCourseBySlug(slug, { includeDrafts = true } = {}) {
  if (!slug) return null;
  const catalog = await getCourseCatalog();
  const rawCourse = (catalog?.courses || []).find(
    (course) => course?.slug === slug
  );
  if (!rawCourse) return null;
  if (!includeDrafts && rawCourse?.publication?.isPublished !== true) {
    return null;
  }
  return enrichCourse(rawCourse, catalog);
}

// 11. Alumni 
export async function getAlumni() {
  const DRF_BASE_URL = process.env.NEXT_PUBLIC_DRF_API_URL;
  
  if (!DRF_BASE_URL) {
    return []; 
  }

  const res = await fetch(`${DRF_BASE_URL}/api/alumni/`, {
     next: { revalidate: 60 },
  });

  if (!res.ok) {
    console.error("Failed to fetch alumni.");
    return [];
  }

  const data = await res.json();
  return data.results || [];
}


// 12. Blogs
export async function getBlogs() {
  
  if (!DRF_BASE_URL) {
    return []; 
  }

  const res = await fetch(`${DRF_BASE_URL}/api/blogs/`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    console.error("Failed to fetch blogs.");
    return [];
  }

  const data = await res.json();
  return data.results || [];
}

// 13. Trainers / Instructors
export async function getTrainers() {
  const DRF_BASE_URL = process.env.NEXT_PUBLIC_DRF_API_URL;
  
  if (!DRF_BASE_URL) {
    return []; 
  }

  const res = await fetch(`${DRF_BASE_URL}/api/trainer/`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    console.error("Failed to fetch trainers.");
    return [];
  }

  const data = await res.json();
  return data.results || [];
}

// 14. Completed Batches (DRF-ready; currently returning local mock data)
export async function getCompletedBatches() {
  // TODO: Uncomment when DRF /api/completed-batches/ endpoint is live
  /*
  const apiUrl = process.env.NEXT_PUBLIC_DRF_API_URL;
  if (apiUrl) {
    try {
      const res = await fetch(`${apiUrl}/api/completed-batches/`, {
        next: { revalidate: 60 },
      });
      if (!res.ok) {
        console.error(`Failed to fetch completed batches: ${res.status}`);
        return [];
      }
      const data = await res.json();
      return Array.isArray(data) ? data : data.results || [];
    } catch (error) {
      console.error("Error fetching completed batches:", error);
      return [];
    }
  }
  */
  return Array.isArray(mockCompletedBatches) ? mockCompletedBatches : [];
}

export async function getCompletedBatchBySlug(slug) {
  if (!slug) return null;
  const batches = await getCompletedBatches();
  return batches.find((batch) => batch?.slug === slug) || null;
}

// 15. Success Stories (DRF-ready; currently returning local mock data)
export async function getSuccessStories() {
  // TODO: Uncomment below when Django backend endpoint `/api/success-stories/` is ready
  /*
  const apiUrl = process.env.NEXT_PUBLIC_DRF_API_URL;
  if (apiUrl) {
    try {
      const res = await fetch(`${apiUrl}/api/success-stories/`, {
        next: { revalidate: 60 },
      });
      if (!res.ok) {
        console.error(`Failed to fetch success stories: ${res.status}`);
        return [];
      }
      const data = await res.json();
      return Array.isArray(data) ? data : data.results || [];
    } catch (error) {
      console.error("Error fetching success stories:", error);
      return [];
    }
  }
  */
  return Array.isArray(mockSuccessStories) ? mockSuccessStories : [];
}

// 16. Campus Partner Spotlight (Backend-ready; currently returning local mock data)
export async function getCampusPartner() {
  // TODO: Connect to future Next.js backend endpoint /api/campus-partner
  /*
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/campus-partner`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) {
      console.error(`Failed to fetch campus partner: ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching campus partner:", error);
    return null;
  }
  */
  return campusPartnerMock && typeof campusPartnerMock === "object" ? campusPartnerMock : null;
}

// 17. Brand Partners Marquee (Backend-ready; currently returning local mock data)
export async function getBrandPartners() {
  // TODO: Connect to future Next.js backend endpoint /api/brand-partners
  /*
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/brand-partners`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) {
      console.error(`Failed to fetch brand partners: ${res.status}`);
      return [];
    }
    const data = await res.json();
    return Array.isArray(data) ? data : data.results || [];
  } catch (error) {
    console.error("Error fetching brand partners:", error);
    return [];
  }
  */
  return Array.isArray(brandPartnersMock) ? brandPartnersMock : [];
}

// 18. Homepage Key Figures Strip (Backend-ready; currently returning local mock data)
export async function getHomepageStats() {
  // TODO: Uncomment when backend endpoint `/api/homepage-stats/` is ready
  /*
  const apiUrl = process.env.NEXT_PUBLIC_DRF_API_URL;
  if (apiUrl) {
    try {
      const res = await fetch(`${apiUrl}/api/homepage-stats/`, {
        next: { revalidate: 60 },
      });
      if (!res.ok) {
        console.error(`Failed to fetch homepage stats: ${res.status}`);
        return [];
      }
      const data = await res.json();
      return Array.isArray(data) ? data : data?.results || data?.stats || [];
    } catch (error) {
      console.error("Error fetching homepage stats:", error);
      return [];
    }
  }
  */
  return Array.isArray(mockHomepageStats) ? mockHomepageStats : [];
}

// 19. Infrastructure & Campus Facilities (Backend-ready; currently returning local mock data)
export async function getInfrastructure() {
  // TODO: Uncomment when backend endpoint `/api/infrastructure/` is ready
  /*
  const apiUrl = process.env.NEXT_PUBLIC_DRF_API_URL;
  if (apiUrl) {
    try {
      const res = await fetch(`${apiUrl}/api/infrastructure/`, {
        next: { revalidate: 60 },
      });
      if (!res.ok) {
        console.error(`Failed to fetch infrastructure: ${res.status}`);
        return null;
      }
      return await res.json();
    } catch (error) {
      console.error("Error fetching infrastructure:", error);
      return null;
    }
  }
  */
  return mockInfrastructure && typeof mockInfrastructure === "object"
    ? mockInfrastructure
    : null;
}