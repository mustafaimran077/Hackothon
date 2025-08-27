import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useDispatch, useSelector } from "react-redux";

import Navbar from "../../Components/Navbar/Navbar";
import { loginUser } from "../../Store/Slices/authSlice";

const UserLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error } = useSelector((state) => state.auth);

  const LoginHandler = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Required Fields Are Empty", { position: "bottom-center" });
      return;
    }

    dispatch(loginUser({ email, password }))
      .unwrap()
      .then(() => {
        toast.success("Login Successfully", { position: "bottom-center" });
        navigate("/");
      })
      .catch((err) => {
        toast.error(err, { position: "bottom-center" });
        setEmail("");
        setPassword("");
      });
  };

  return (
    <>
      <Navbar />
      <div className="bg-gray-100 min-h-screen flex flex-col">
        {/* Hero Section */}
        <section className="flex-grow relative  text-white">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center py-20 px-6">
            

            {/* Login Form */}
            <div className="bg-white text-gray-800 rounded-lg shadow-lg p-8 w-full max-w-md mx-auto">
              <h3 className="text-2xl font-semibold mb-6 text-center">
                Login to Your Account
              </h3>
              <form className="space-y-4" onSubmit={LoginHandler}>
                <div>
                  <label className="block mb-1 text-sm font-medium">Email</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-sm font-medium">Password</label>
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex justify-between items-center text-sm">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="text-blue-600 hover:underline">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>

              {/* Show error if exists */}
              {error && (
                <p className="mt-4 text-sm text-red-600 text-center">{error}</p>
              )}

              <p className="mt-6 text-sm text-center">
                Don’t have an account?{" "}
                <Link to="/signup" className="text-blue-600 hover:underline">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-300 py-6 text-center">
          © 2025 MyLMS. All rights reserved.
        </footer>
      </div>
    </>
  );
};

export default UserLogin;
