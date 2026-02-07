import dashboardImg from "../../public/images/fccd0f09-54da-470a-8529-306da493ceba.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-zinc-950">

      {/* SOFT DARK BACKGROUND GLOWS */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px]
        bg-blue-500/20 rounded-full blur-3xl -z-10" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px]
        bg-purple-500/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-24 text-center">

        {/* BADGE */}
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
          bg-white/5 border border-white/10 text-zinc-300 text-sm">
          🚀 AI-powered job platform
        </span>

        {/* HEADING */}
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl
          font-bold tracking-tight text-white">
          AI-Powered Job Application <br />
          Platform for{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-400
            bg-clip-text text-transparent">
            Students & Freshers
          </span>
        </h1>

        {/* SUBTEXT */}
        <p className="mt-6 max-w-3xl mx-auto text-lg text-zinc-400">
          Jobify helps you optimize resumes, auto-fill applications,
          and apply smarter — without ban risk.
        </p>

        {/* STACK INFO */}
       <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">



  <span className="px-4 py-2 rounded-full
    bg-white/5 border border-white/10
    text-zinc-300 backdrop-blur">
    🧠 AI Resume Optimization
  </span>

  <span className="px-4 py-2 rounded-full
    bg-white/5 border border-white/10
    text-zinc-300 backdrop-blur">
    🧩 Chrome Extension Support
  </span>

  <span className="px-4 py-2 rounded-full
    bg-white/5 border border-white/10
    text-zinc-300 backdrop-blur">
    🛡 No Ban Risk Apply
  </span>

</div>


        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="/register"
            className="px-8 py-3.5 rounded-lg
              bg-blue-500 text-white font-medium
              hover:bg-blue-400 transition
              shadow-lg shadow-blue-500/30"
          >
            Get Started
          </a>

          <a
            href="#features"
            className="px-8 py-3.5 rounded-lg
              border border-white/15 text-zinc-200
              hover:bg-white/5 transition"
          >
            Live Preview
          </a>
        </div>

        {/* DASHBOARD IMAGE (CLEAR & DOMINANT) */}
        <div className="mt-16 flex justify-center">
          <div className="relative w-full max-w-5xl">

            {/* IMAGE GLOW BEHIND */}
            <div className="absolute inset-0
              bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.25),transparent_70%)]
              blur-2xl"
            />

            <img
              src={dashboardImg}
              alt="Jobify Dashboard"
              className="
                relative z-10 w-full h-auto
                rounded-2xl
                border border-white/10
                shadow-2xl
              "
            />
          </div>
        </div>

      </div>
    </section>
  );
}
