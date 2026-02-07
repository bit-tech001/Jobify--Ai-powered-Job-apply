// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";

export default function Dashboard() {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) navigate("/login");
//   }, [navigate]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">

      {/* ===== LEFT SIDEBAR ===== */}
      <aside className="hidden md:flex w-64 border-r border-white/10
        bg-zinc-950/80 backdrop-blur-xl flex-col p-6">

        <h2 className="text-xl font-semibold mb-8">
          Jobify<span className="text-blue-400">.</span>
        </h2>

        <nav className="space-y-4 text-sm text-zinc-400">
          <SidebarItem label="Dashboard" active />
          <SidebarItem label="Auto Apply" />
          <SidebarItem label="Resume Optimizer" />
          <SidebarItem label="Applications" />
          <SidebarItem label="Pricing & Plans" />
          <SidebarItem label="Settings" />
        </nav>

        <div className="mt-auto text-xs text-zinc-500">
          © 2026 Jobify
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 px-6 py-10">

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-4xl font-semibold mb-2">
            Welcome back 👋
          </h1>
          <p className="text-zinc-400">
            Track your job applications and growth in one place
          </p>
        </div>

        {/* STATS */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          <StatCard title="Current Plan" value="Free Trial" sub="3 applies included" />
          <StatCard title="Applies Left" value="3" sub="Free applies remaining" />
          <StatCard title="Extension Status" value="Not Connected" sub="Install extension" />
          <StatCard title="Account Status" value="Active" sub="No ban risk" />
        </div>

        {/* MAIN GRID */}
        <div className="grid gap-8 lg:grid-cols-3">

          {/* AUTO APPLY */}
          <div className="lg:col-span-2 bg-white/5 border border-white/10
            rounded-2xl p-6 backdrop-blur-xl">

            <h2 className="text-2xl font-semibold mb-3">
              Auto Job Apply
            </h2>

            <p className="text-zinc-400 mb-6">
              Auto-fill job applications safely. You submit manually.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://chrome.google.com/webstore"
                target="_blank"
                className="px-6 py-3 rounded-xl
                  bg-blue-500 hover:bg-blue-400 transition
                  shadow-lg shadow-blue-500/30 text-center"
              >
                Install Chrome Extension
              </a>

              <button
                disabled
                className="px-6 py-3 rounded-xl
                  bg-white/10 text-zinc-400 cursor-not-allowed"
              >
                Start Applying (Locked)
              </button>
            </div>

            <p className="text-sm text-zinc-500 mt-4">
              🎁 Free trial: 3 applies only
            </p>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-8">

            {/* REALTIME GROWTH */}
            <div className="bg-white/5 border border-white/10
              rounded-2xl p-6 backdrop-blur-xl">

              <h3 className="text-lg font-semibold mb-4">
                Weekly Growth 📈
              </h3>

              <div className="flex items-end gap-3 h-28">
                {[30, 60, 40, 80, 50, 90].map((h, i) => (
                  <div
                    key={i}
                    className="w-6 rounded-md bg-blue-500/60"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>

              <p className="text-xs text-zinc-500 mt-4">
                Applications trend (last 7 days)
              </p>
            </div>

            {/* SMART SUGGESTIONS */}
            <div className="bg-white/5 border border-white/10
              rounded-2xl p-6 backdrop-blur-xl">

              <h3 className="text-lg font-semibold mb-4">
                Smart Suggestions 🤖
              </h3>

              <ul className="space-y-3 text-sm text-zinc-300">
                <li>💡 Optimize resume for React roles</li>
                <li>💡 Apply between 9–11 AM</li>
                <li>💡 Complete your profile</li>
                <li>💡 Upgrade plan for more applies</li>
              </ul>
            </div>

          </div>
        </div>

        {/* COMING SOON */}
        <div className="mt-12 bg-white/5 border border-white/10
          rounded-2xl p-6 backdrop-blur-xl">

          <h3 className="text-xl font-semibold mb-3">
            Coming Soon 🚧
          </h3>

          <ul className="text-zinc-400 space-y-2">
            <li>• Resume ATS score</li>
            <li>• Application tracking table</li>
            <li>• AI cover letters</li>
            <li>• Interview preparation</li>
          </ul>
        </div>

      </main>
    </div>
  );
}

/* ===== COMPONENTS ===== */

function SidebarItem({ label, active }) {
  return (
    <div
      className={`px-3 py-2 rounded-lg cursor-pointer transition
        ${active
          ? "bg-blue-500/20 text-white"
          : "hover:bg-white/5"}`}
    >
      {label}
    </div>
  );
}

function StatCard({ title, value, sub }) {
  return (
    <div className="bg-white/5 border border-white/10
      rounded-2xl p-6 backdrop-blur-xl">
      <p className="text-sm text-zinc-400 mb-2">{title}</p>
      <p className="text-3xl font-semibold mb-1">{value}</p>
      <p className="text-xs text-zinc-500">{sub}</p>
    </div>
  );
}
