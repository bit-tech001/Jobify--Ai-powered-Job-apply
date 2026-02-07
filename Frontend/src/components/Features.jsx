import {
  SparklesIcon,
  ClipboardDocumentCheckIcon,
  ShieldCheckIcon,
  MapPinIcon,
  CurrencyRupeeIcon,
  PuzzlePieceIcon,
} from "@heroicons/react/24/outline";

const features = [
  {
    title: "AI Resume Optimization",
    desc: "ATS-friendly resumes tailored to job descriptions for higher shortlisting chances.",
    icon: SparklesIcon,
  },
  {
    title: "Auto-fill Job Applications",
    desc: "Automatically fill job forms in seconds — no repetitive typing.",
    icon: ClipboardDocumentCheckIcon,
  },
  {
    title: "Manual Submit Mode",
    desc: "Safe manual apply flow to avoid bans and suspicious activity.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Built for Indian Market",
    desc: "Optimized for Indian recruiters, portals, and fresher-level roles.",
    icon: MapPinIcon,
  },
  {
    title: "Affordable Pricing",
    desc: "Plans starting from ₹100 — built for students & freshers.",
    icon: CurrencyRupeeIcon,
  },
  {
    title: "Chrome Extension Support",
    desc: "Apply directly on LinkedIn, Indeed, and company career pages.",
    icon: PuzzlePieceIcon,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative px-6 py-28 bg-zinc-950 overflow-hidden"
    >
      {/* Section glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.25),transparent_70%)]" />

      {/* Heading */}
      <div className="max-w-4xl mx-auto text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-semibold text-white">
          Why <span className="text-blue-400">Jobify</span>?
        </h2>
        <p className="mt-6 text-lg text-zinc-400">
          Everything you need to apply smarter, faster, and safer.
        </p>
      </div>

      {/* Feature cards */}
      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <div
            key={i}
            className="group relative bg-white/5 border border-white/10
              rounded-2xl p-8 backdrop-blur-xl
              hover:border-blue-500/40 transition"
          >
            {/* Hover glow */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0
                group-hover:opacity-100 transition
                bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.25),transparent_60%)]"
            />

            {/* Icon */}
            <div className="relative z-10 flex items-center justify-center
              w-12 h-12 rounded-xl bg-blue-500/15 mb-6">
              <f.icon className="w-6 h-6 text-blue-400" />
            </div>

            {/* Text */}
            <h3 className="relative z-10 text-xl font-semibold text-white mb-3">
              {f.title}
            </h3>

            <p className="relative z-10 text-zinc-400 leading-relaxed">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
