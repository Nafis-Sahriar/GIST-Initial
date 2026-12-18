import { FiCheck } from "react-icons/fi";

export default function CurriculumList({ curriculumData }) {
  return (
    <div className="space-y-10 md:space-y-12">
      {curriculumData.map((item, index) => {
        const isEven = index % 2 === 0;

        return (
          <div
            key={item.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-brand-white border border-brand-sage rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs"
          >
            <div className={`lg:col-span-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
              <div className="relative w-full h-64 sm:h-72 lg:h-80 rounded-xl overflow-hidden bg-brand-ivory border border-brand-sage">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div
              className={`lg:col-span-7 flex flex-col justify-center ${
                isEven ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-charcoal leading-tight mb-3">
                {item.title}
              </h2>

              <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed mb-6 font-normal">
                {item.short_description}
              </p>

              <div className="w-full h-px bg-brand-sage mb-6" />

              <ul className="space-y-3">
                {item.bullet_points.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FiCheck className="w-4 h-4 text-brand-forest shrink-0 mt-1" strokeWidth={2.5} />
                    <span className="text-sm text-brand-charcoal/80 leading-relaxed font-medium">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
