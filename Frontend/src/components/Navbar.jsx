import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const linkClass = (path) =>
    `relative text-sm transition
     ${pathname === path ? "text-white" : "text-zinc-400 hover:text-white"}`;

  return (
    <header
      className="
        sticky top-0 z-50
        bg-gray-950
        
      "
    >
      <div className="max-w-7xl mx-auto px-8 h-16 grid grid-cols-3 items-center">

        {/* LEFT — LOGO */}
        <Link to="/" className="text-xl font-semibold text-white">
          Jobify<span className="text-blue-400">.</span>
        </Link>

        {/* CENTER — NAV LINKS */}
        <nav className="flex justify-center items-center gap-10">
          {[
            ["/", "Home"],
            ["/features", "Features"],
            ["/pricing", "Pricing"],
            ["/about", "About"],
          ].map(([path, label]) => (
            <Link key={path} to={path} className={linkClass(path)}>
              {label}
              {pathname === path && (
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-blue-400 rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* RIGHT — ACTIONS */}
        <div className="flex justify-end items-center gap-4">
          <Link
            to="/login"
            className="text-sm text-zinc-300 hover:text-white transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="
              px-4 py-2 rounded-lg text-sm font-medium
              bg-blue-500 text-white
              hover:bg-blue-400 transition
              shadow-lg shadow-blue-500/30
            "
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
}
