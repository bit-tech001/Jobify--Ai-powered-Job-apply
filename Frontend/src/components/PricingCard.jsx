export default function PricingCards() {
  const plans = [
    {
      name: "Basic",
      price: "₹100",
      desc: "For students starting out",
      features: [
        "Resume optimization (ATS-friendly)",
        "Auto-fill job forms",
        "Manual apply mode",
        "Apply to 20 jobs",
        "Email support",
      ],
    },
    {
      name: "Pro",
      price: "₹300",
      desc: "Most popular for freshers",
      popular: true,
      features: [
        "Everything in Basic",
        "AI resume optimization",
        "Unlimited auto-fill",
        "Apply to 100 jobs",
        "Priority email support",
        "Job tracking dashboard",
      ],
    },
    {
      name: "Job Hunter",
      price: "₹500",
      desc: "For serious job seekers",
      features: [
        "Everything in Pro",
        "Unlimited job applications",
        "Chrome extension access",
        "Advanced resume insights",
        "Early access to new features",
        "24/7 priority support",
      ],
    },
  ];

  return (
    <section className="relative px-6 py-28 bg-zinc-950 overflow-hidden">

      {/* Section glow */}
      <div className="absolute inset-0 -z-10
        bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.25),transparent_70%)]"
      />

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-semibold text-white">
          Simple, Transparent Pricing
        </h2>
        <p className="mt-4 text-lg text-zinc-400">
          Choose a plan that fits your job search
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((p, i) => (
          <div
            key={i}
            className={`
              relative rounded-2xl p-8 border backdrop-blur-xl
              transition hover:scale-[1.03]
              ${
                p.popular
                  ? "border-blue-500/40 bg-blue-500/10 shadow-xl shadow-blue-500/30"
                  : "border-white/10 bg-white/5"
              }
            `}
          >
            {/* Popular badge */}
            {p.popular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2
                px-4 py-1 rounded-full text-sm
                bg-blue-500 text-white">
                Most Popular
              </span>
            )}

            {/* Plan name */}
            <h3 className="text-2xl font-semibold text-white mb-2 text-center">
              {p.name}
            </h3>

            <p className="text-zinc-400 text-center mb-6">
              {p.desc}
            </p>

            {/* Price */}
            <p className="text-4xl font-bold text-white text-center mb-8">
              {p.price}
            </p>

            {/* Features */}
            <ul className="space-y-4 text-zinc-300 mb-8">
              {p.features.map((f, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-blue-400 mt-1">✔</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href="/register"
              className={`
                block text-center py-3 rounded-xl font-medium transition
                ${
                  p.popular
                    ? "bg-blue-500 text-white hover:bg-blue-400 shadow-lg shadow-blue-500/30"
                    : "bg-white/10 text-white hover:bg-white/20"
                }
              `}
            >
              Get Started
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
