import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!email) {
      setError("Please enter your email address");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const res = await fetch(
        "http://localhost:5000/api/auth/forgot-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setSuccess(
        "If an account exists, a password reset link has been sent to your email."
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white px-6">

      <div className="w-full max-w-md bg-white/5 border border-white/10
        backdrop-blur-xl rounded-2xl p-8">

        <h2 className="text-3xl font-semibold mb-2">
          Forgot Password 🔐
        </h2>

        <p className="text-zinc-400 mb-8">
          Enter your email and we’ll send you a reset link.
        </p>

        {/* SUCCESS */}
        {success && (
          <div className="mb-4 text-sm text-green-400
            bg-green-500/10 border border-green-500/20
            rounded-lg px-4 py-3">
            {success}
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="mb-4 text-sm text-red-400
            bg-red-500/10 border border-red-500/20
            rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email address"
          className="w-full p-3 mb-6 rounded-lg
            bg-black/60 border border-white/10
            focus:outline-none focus:border-blue-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* SUBMIT */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-3 rounded-lg font-medium
            bg-blue-500 hover:bg-blue-400 transition
            shadow-lg shadow-blue-500/30
            disabled:opacity-60"
        >
          {loading ? "Sending link..." : "Send Reset Link"}
        </button>

        {/* BACK TO LOGIN */}
        <p className="text-sm text-zinc-400 mt-6 text-center">
          Remembered your password?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
