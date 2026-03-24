import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/base";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      // save token + user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: res.data.name || res.data.email, // fallback
          email: res.data.email,
        })
      );

      navigate("/items");
    } catch (err) {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#f5efe8] px-4 py-12">
      <div className="w-full max-w-md">

        {/* HEADER */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome back
          </h1>
          <p className="mt-2 text-gray-500">
            Sign in to your account to continue
          </p>
        </div>

        {/* CARD */}
        <div className="bg-white rounded-2xl shadow-md border p-6">

          <h2 className="text-xl font-semibold mb-1">
            Sign In
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Enter your email and password
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* EMAIL */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full mt-1 px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full mt-1 px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* ERROR */}
            {error && (
              <p className="text-red-500 text-sm text-center">
                {error}
              </p>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          {/* FOOTER */}
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-500">
              Don't have an account?{" "}
            </span>
            <Link
              to="/register"
              className="text-orange-500 font-medium hover:underline"
            >
              Create one
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;