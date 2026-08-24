import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { UserPlus, User, Mail, Lock } from "lucide-react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password.length < 6) {
      return toast.error("Password must be at least 6 characters long.");
    }

    setLoading(true);

    try {
      // Create account
      await axios.post(
        // "http://localhost:5000/api/auth/signup",
         `${import.meta.env.VITE_API_URL}/api/auth/signup` ,
        formData
      );

      // Show success message
      toast.success("Account created successfully!");

      // Go to Login page
      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (err) {
      toast.error(
        err.response?.data?.message || "Registration failed."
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
            <UserPlus className="h-6 w-6" />
          </div>

          <h2 className="text-3xl font-bold">
            Create{" "}
            <span className="bg-gradient-to-r from-coral to-darkOrange bg-clip-text text-transparent">
              Account
            </span>
          </h2>

          <p className="text-slate-400 text-sm mt-2">
            Join our blogging network
          </p>

        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-300">
              Full Name
            </label>

            <div className="relative">
              <User className="absolute left-3.5 top-3.5 h-5 w-5 text-coral" />

              <input
                type="text"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                className="w-full pl-11 pr-4 py-3 bg-[#080808] text-white placeholder:text-slate-600 border border-slate-800 rounded-xl outline-none focus:border-coral focus:ring-1 focus:ring-coral/30 focus:shadow-[0_0_15px_rgba(255,111,97,0.15)] transition-all"
              />
            </div>
          </div>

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

          {/* Signup Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-coral to-darkOrange text-white font-bold rounded-xl shadow-[0_0_20px_rgba(255,111,97,0.3)] hover:shadow-[0_0_30px_rgba(255,111,97,0.55)] transition-all duration-300 mt-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </motion.button>

        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-coral font-semibold hover:text-darkOrange hover:underline transition-colors"
          >
            Login
          </Link>
        </p>

      </motion.div>
    </div>
  );
};

export default Signup;