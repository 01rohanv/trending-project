import Image from "next/image";
import caseStudies from "../data/caseStudies.json";

export default function CaseStudies() {
  return (
    <section className="px-6 py-12 bg-[#5a1aa5]">
      <h2 className="text-2xl font-bold text-white mb-6">Case Studies</h2>

      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {caseStudies.map((cs) => (
          <div key={cs.id} className="bg-white max-w-sm shadow-md">
            <h2 className="text-xl text-black font-semibold uppercase mb-3 px-3 pt-6">
              Case Study {cs.id}
            </h2>

            <h2 className="text-2xl text-black font-bold leading-snug mb-3 px-3">
              {cs.title}
            </h2>

            <p className="text-md text-gray-700 mb-6 px-3">{cs.description}</p>

            {cs.image_url && (
              <div className="relative w-full h-64">
                <Image
                  src={cs.image_url || "/placeholder.png"}
                  alt={cs.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
