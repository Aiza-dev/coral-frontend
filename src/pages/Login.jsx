import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn, Mail, Lock } from "lucide-react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        // "http://localhost:5000/api/auth/login",
        `${import.meta.env.VITE_API_URL}/api/auth/login` ,

        formData
      );

      login(res.data.user, res.data.token);
      toast.success("Logged in successfully!");
      navigate("/");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center px-4 py-12">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-[#101010] p-8 rounded-2xl border border-coral/30 shadow-[0_0_35px_rgba(255,111,97,0.15)]"
      >

        {/* Header */}
        <div className="text-center mb-8">

          <div className="inline-flex p-3 bg-coral/10 border border-coral/30 rounded-full text-coral mb-4 shadow-[0_0_20px_rgba(255,111,97,0.2)]">
            <LogIn className="h-6 w-6" />
          </div>

          <h2 className="text-3xl font-bold">
            Welcome{" "}
            <span className="bg-gradient-to-r from-coral to-darkOrange bg-clip-text text-transparent">
              Back
            </span>
          </h2>

          <p className="text-slate-400 text-sm mt-2">
            Sign in to publish & manage your articles
          </p>

        </div>


        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-300">
              Email Address
            </label>

            <div className="relative">

              <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-coral" />

              <input
                type="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                className="w-full pl-11 pr-4 py-3 bg-[#080808] text-white placeholder:text-slate-600 border border-slate-800 rounded-xl outline-none focus:border-coral focus:ring-1 focus:ring-coral/30 focus:shadow-[0_0_15px_rgba(255,111,97,0.15)] transition-all"
              />

            </div>
          </div>


          {/* Password */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-300">
              Password
            </label>

            <div className="relative">

              <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-coral" />

              <input
                type="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    password: e.target.value,
                  })
                }
                className="w-full pl-11 pr-4 py-3 bg-[#080808] text-white placeholder:text-slate-600 border border-slate-800 rounded-xl outline-none focus:border-coral focus:ring-1 focus:ring-coral/30 focus:shadow-[0_0_15px_rgba(255,111,97,0.15)] transition-all"
              />

            </div>
          </div>


          {/* Login Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-coral to-darkOrange text-white font-bold rounded-xl shadow-[0_0_20px_rgba(255,111,97,0.3)] hover:shadow-[0_0_30px_rgba(255,111,97,0.55)] transition-all duration-300 disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign In"}
          </motion.button>

        </form>


        {/* Signup */}
        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-coral font-semibold hover:text-darkOrange hover:underline transition-colors"
          >
            Sign Up
          </Link>
        </p>

      </motion.div>
    </div>
  );
};

export default Login;