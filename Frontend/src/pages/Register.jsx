import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const register = async () => {
    try {
      await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      navigate("/login");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-zinc-950 text-white">

      {/* ===== LEFT: FORM ===== */}
      <div className="flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-white/5 border border-white/10
          backdrop-blur-xl rounded-2xl p-8">

          <h2 className="text-3xl font-semibold mb-2">
            Create your account
          </h2>
          <p className="text-zinc-400 mb-8">
            Start applying smarter with Jobify
          </p>

          {/* Email */}
          <input
            className="w-full p-3 mb-4 rounded-lg
              bg-black/60 border border-white/10
              focus:outline-none focus:border-blue-400"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password with toggle */}
          <div className="relative mb-6">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full p-3 rounded-lg
                bg-black/60 border border-white/10
                focus:outline-none focus:border-blue-400 pr-12"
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

          <button
            onClick={register}
            className="w-full py-3 rounded-lg
              bg-blue-500 hover:bg-blue-400 transition
              font-medium shadow-lg shadow-blue-500/30"
          >
            Create account
          </button>

          <p className="text-sm text-zinc-400 mt-6 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>

      {/* ===== RIGHT: SIDE VISUAL ===== */}
      <div className="relative hidden md:flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0
          bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.35),transparent_70%)]" />

        <div className="relative z-10 text-center px-10">
          <h3 className="text-4xl font-semibold mb-4">
            Your career starts here
          </h3>
          <p className="text-zinc-300">
            Built for students & freshers in India 🇮🇳
          </p>
        </div>
      </div>

    </div>
  );
}
