import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { cleanText } from "@/lib/utils/courseHelpers";

export default function InstructorProfileCard({ instructor }) {
  if (!instructor) return null;

  const name = cleanText(instructor.name);
  if (!name) return null;

  const role =
    cleanText(instructor.assignmentRole) ||
    cleanText(instructor.designation) ||
    cleanText(instructor.title);
  const org = cleanText(instructor.organization) || cleanText(instructor.company);
  const bio = cleanText(instructor.shortBio) || cleanText(instructor.bio);
  const photoUrl =
    cleanText(instructor.profileImage) ||
    cleanText(instructor.image) ||
    cleanText(instructor.avatar) ||
    cleanText(instructor.photoUrl) ||
    cleanText(instructor.image_url);
  const slug = cleanText(instructor.slug);

  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const cardInner = (
    <>
      <div className="flex items-center gap-3.5">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={name}
            loading="lazy"
            decoding="async"
            className="w-12 h-12 rounded-full object-cover object-top border border-brand-sage shrink-0"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-brand-forest text-brand-white flex items-center justify-center text-sm font-bold shrink-0">
            {initials || "G"}
          </div>
        )}

        <div className="min-w-0">
          <p className="text-sm font-semibold text-brand-charcoal group-hover:text-brand-forest transition-colors truncate">
            {name}
          </p>
          {role && (
            <p className="text-xs font-medium text-brand-forest truncate">
              {role}
            </p>
          )}
          {org && (
            <p className="text-xs text-brand-charcoal/65 truncate">{org}</p>
          )}
        </div>
      </div>

      {bio && (
        <p className="mt-3 text-xs text-brand-charcoal/75 leading-relaxed line-clamp-3">
          {bio}
        </p>
      )}

      {slug && (
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-forest group-hover:underline underline-offset-4">
          <span>View Trainer Profile</span>
          <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      )}
    </>
  );

  if (slug) {
    return (
      <Link
        href={`/trainers/${slug}`}
        className="group block bg-brand-white border border-brand-sage rounded-xl p-4 hover:border-brand-forest/50 transition-colors"
      >
        {cardInner}
      </Link>
    );
  }

  return (
    <div className="bg-brand-white border border-brand-sage rounded-xl p-4">
      {cardInner}
    </div>
  );
}
