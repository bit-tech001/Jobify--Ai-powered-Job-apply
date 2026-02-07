import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-zinc-950 text-white">

      {/* ===== LEFT: FORM ===== */}
      <div className="flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-white/5 border border-white/10
          backdrop-blur-xl rounded-2xl p-8">

          <h2 className="text-3xl font-semibold mb-2">
            Welcome back 👋
          </h2>
          <p className="text-zinc-400 mb-8">
            Login to continue using Jobify
          </p>

          {/* Error */}
          {error && (
            <div className="mb-4 text-sm text-red-400 bg-red-500/10
              border border-red-500/20 rounded-lg px-4 py-2">
              {error}
            </div>
          )}

          {/* Email */}
          <input
            className="w-full p-3 mb-4 rounded-lg
              bg-black/60 border border-white/10
              focus:outline-none focus:border-blue-400"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <div className="relative mb-3">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full p-3 rounded-lg pr-12
                bg-black/60 border border-white/10
                focus:outline-none focus:border-blue-400"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2
                text-sm text-zinc-400 hover:text-white transition"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Forgot password */}
          <div className="text-right mb-6">
            <Link
              to="/forgot-password"
              className="text-sm text-blue-400 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* Login button */}
          <button
            onClick={login}
            disabled={loading}
            className="w-full py-3 rounded-lg font-medium
              bg-blue-500 hover:bg-blue-400 transition
              shadow-lg shadow-blue-500/30
              disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Signup */}
          <p className="text-sm text-zinc-400 mt-6 text-center">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-400 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* ===== RIGHT: SIDE PANEL ===== */}
      <div className="relative hidden md:flex items-center justify-center overflow-hidden">

        {/* Glow */}
        <div className="absolute inset-0
          bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.35),transparent_70%)]" />

        <div className="relative z-10 max-w-md text-center px-10">
          <h3 className="text-4xl font-semibold mb-4">
            Apply smarter, not harder
          </h3>
          <p className="text-zinc-300">
            Auto-fill job applications safely and track your progress —
            built for students & freshers.
          </p>
        </div>
      </div>

    </div>
  );
}
