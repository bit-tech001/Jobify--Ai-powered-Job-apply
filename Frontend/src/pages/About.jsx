export default function About() {
  return (
    <section className="relative bg-zinc-950 text-white overflow-hidden">

      {/* ================= HERO GLOW ================= */}
      <div className="absolute inset-0 -z-10
        bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.35),transparent_70%)]"
      />

      {/* ================= HERO ================= */}
      <div className="pt-36 pb-28 text-center px-6">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight">
          Built to help you{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            get hired
          </span>
        </h1>

        <p className="mt-8 text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto">
          Jobify is a smart job-application assistant designed for students
          and freshers — focused on safety, quality, and results.
        </p>
      </div>

      {/* ================= STORY ================= */}
      <div className="max-w-6xl mx-auto px-6 space-y-32">

        {/* Our Story */}
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-6">Our Story</h2>
            <p className="text-zinc-400 leading-relaxed text-lg">
              Applying for jobs shouldn’t feel like gambling.
              <br /><br />
              Students often get confused by fake auto-apply tools,
              banned accounts, and endless rejections.
              <br /><br />
              Jobify was built to fix that — by helping users apply
              smarter, not blindly.
            </p>
          </div>

          <div className="relative bg-white/5 border border-white/10
            rounded-2xl p-10 backdrop-blur-xl">
            <ul className="space-y-4 text-zinc-300 text-lg">
              <li>🚫 No risky auto-apply</li>
              <li>🧠 AI-powered resume optimization</li>
              <li>🛡️ Safe, manual-first workflows</li>
              <li>🎯 Focus on quality applications</li>
            </ul>
          </div>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ["10x", "Faster Applications"],
            ["0%", "Ban Risk"],
            ["₹100+", "Affordable Plans"],
            ["🇮🇳", "Built for India"],
          ].map(([value, label], i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10
                rounded-2xl p-8 backdrop-blur-xl"
            >
              <div className="text-4xl font-bold text-blue-400 mb-3">
                {value}
              </div>
              <div className="text-zinc-400">{label}</div>
            </div>
          ))}
        </div>

        {/* Why Jobify */}
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">
            Why <span className="text-blue-400">Jobify</span>?
          </h2>
          <p className="text-zinc-400 leading-relaxed text-lg">
            Most tools focus on quantity — Jobify focuses on outcomes.
            <br /><br />
            We believe one well-crafted application is worth more than
            a hundred risky auto-applies.
          </p>
        </div>

        {/* Vision */}
        <div className="relative bg-white/5 border border-white/10
          rounded-3xl p-12 backdrop-blur-xl text-center">

          <h2 className="text-3xl font-semibold mb-6">Our Vision</h2>

          <p className="text-zinc-400 leading-relaxed text-lg max-w-3xl mx-auto">
            Our vision is to become India’s most trusted career automation
            platform — empowering early-career professionals with tools
            that are ethical, effective, and affordable.
          </p>
        </div>
      </div>

      {/* ================= CTA ================= */}
      <div className="mt-36 pb-28 text-center">
        <a
          href="/register"
          className="inline-flex items-center gap-3
            px-12 py-4 rounded-xl text-lg font-medium
            bg-blue-500 text-white hover:bg-blue-400 transition
            shadow-xl shadow-blue-500/40"
        >
          Start Your Job Journey
          <span>→</span>
        </a>

        <p className="mt-6 text-zinc-500">
          Built with ❤️ for students & freshers
        </p>
      </div>
    </section>
  );
}
