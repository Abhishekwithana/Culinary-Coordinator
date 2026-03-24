import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/base";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      // ✅ STEP 1: Register
      await API.post("/users/register", {
        name,
        email,
        password,
      });

      // ✅ STEP 2: Login immediately
      const loginRes = await API.post("/auth/login", {
        email,
        password,
      });

      // ✅ STEP 3: Save token
      const token = loginRes.data.token;
      localStorage.setItem("token", token);

      localStorage.setItem(
        "user",
        JSON.stringify({
          name: res.data.name || res.data.email,
          email: res.data.email,
        })
      );

      navigate("/items");

    } catch (err) {
      setError("Registration failed. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#f5efe8] px-4 py-12">
      <div className="w-full max-w-md">

        {/* HEADER */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Create your account
          </h1>
          <p className="mt-2 text-gray-500">
            Join Culinary Coordinator and start exploring
          </p>
        </div>

        {/* CARD */}
        <div className="bg-white rounded-2xl shadow-md border p-6">

          <h2 className="text-xl font-semibold mb-1">
            Sign Up
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Enter your details to create a new account
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* NAME */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full mt-1 px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
              />
            </div>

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
                placeholder="Create a password"
                className="w-full mt-1 px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm your password"
                className="w-full mt-1 px-3 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
              {loading ? "Creating account..." : "Create Account"}
            </button>

          </form>

          {/* FOOTER */}
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-500">
              Already have an account?{" "}
            </span>
            <Link
              to="/login"
              className="text-orange-500 font-medium hover:underline"
            >
              Sign in
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;