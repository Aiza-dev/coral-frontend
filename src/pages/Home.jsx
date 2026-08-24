import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Sparkles, Send, Filter } from "lucide-react";
import axios from "axios";
import BlogCard from "../components/BlogCard";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const CATEGORIES = ["All", "Tech", "Coding", "Design", "Lifestyle", "General"];

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get(
        // "http://localhost:5000/api/blogs");
        `${import.meta.env.VITE_API_URL}/api/blogs`);
      setBlogs(res.data);
    } catch (err) {
      toast.error("Failed to load blog posts.");
    }
  };

  // Search + Category Filter
  const filteredBlogs = blogs.filter((blog) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      blog.title?.toLowerCase().includes(search) ||
      blog.author?.toLowerCase().includes(search) ||
      blog.description?.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#080808] text-white space-y-16 pb-12">

      {/* ================= HERO ================= */}
      <section className="relative pt-16 pb-20 text-center overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-coral/20 rounded-full blur-3xl -z-10" />
        <div className="absolute top-40 left-10 w-40 h-40 bg-darkOrange/10 rounded-full blur-3xl -z-10" />
        <div className="absolute top-40 right-10 w-40 h-40 bg-coral/10 rounded-full blur-3xl -z-10" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-coral/5 text-coral text-sm font-semibold mb-6 border border-coral/30 shadow-[0_0_15px_rgba(255,111,97,0.15)] cursor-pointer">
            <Sparkles className="h-4 w-4" />
            <span>Next-Gen Fullstack Content</span>
          </span>

          <h1 className="text-4xl sm:text-6xl font-extrabold max-w-4xl mx-auto leading-tight text-white">
            Where Tech Insights, Modern Design &{" "}
            <span className="bg-gradient-to-r from-coral to-darkOrange bg-clip-text text-transparent">
               Everyday Stories Connect.
            </span>
          </h1>

          <p className="mt-5 text-slate-400 max-w-2xl mx-auto text-lg">
            An ultra-fast blogging platform built for modern creators.
            Write, edit, and explore production-ready tutorials.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(user ? "/create-blog" : "/login")}
            className="mt-8 bg-gradient-to-r from-coral to-darkOrange text-white px-8 py-3.5 rounded-xl font-bold shadow-[0_0_20px_rgba(255,111,97,0.4)] hover:shadow-[0_0_30px_rgba(255,111,97,0.6)] transition-all cursor-pointer"
          >
            Start Blogging Now
          </motion.button>
        </motion.div>
      </section>

      {/* ================= SEARCH + CATEGORY ================= */}
      <section className="max-w-3xl mx-auto px-4">

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-coral" />

          <input
            type="text"
            placeholder="Search blogs by title, author or content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#101010] text-white placeholder-slate-500 border border-slate-800 rounded-xl outline-none focus:border-coral focus:ring-1 focus:ring-coral/40 transition-all"
          />
        </div>

        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto mt-5 pb-2 scrollbar-none">
          <Filter className="h-4 w-4 text-coral flex-shrink-0" />

          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-coral to-darkOrange text-white shadow-[0_0_15px_rgba(255,111,97,0.3)]"
                  : "bg-[#101010] text-slate-400 border border-slate-800 hover:border-coral/40 hover:text-coral"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* ================= FEATURED BLOGS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 text-white">
          <span>Featured Articles</span>
          <div className="h-px flex-1 bg-gradient-to-r from-coral/50 to-transparent rounded-full" />
        </h2>

        {filteredBlogs.length === 0 ? (
          <p className="text-center text-slate-500 py-12">
            No blog articles match your search or category.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <BlogCard
                key={blog._id}
                blog={blog}
                onDelete={fetchBlogs}
              />
            ))}
          </div>
        )}
      </section>

      {/* ================= CONTACT ================= */}
      <section className="max-w-3xl mx-auto px-4 pt-12">

        <div className="bg-[#101010] p-8 rounded-2xl border border-slate-800 shadow-[0_0_25px_rgba(255,111,97,0.08)]">

          <h3 className="text-2xl font-bold mb-2 text-white">
            Get in Touch
          </h3>

          <p className="text-slate-400 mb-6">
            Have feedback or want to partner? Send a quick message.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Message sent!");
            }}
            className="space-y-4"
          >

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                className="p-3 bg-[#080808] text-white placeholder-slate-600 rounded-xl border border-slate-800 focus:outline-none focus:border-coral"
              />

              <input
                type="email"
                placeholder="Your Email"
                required
                className="p-3 bg-[#080808] text-white placeholder-slate-600 rounded-xl border border-slate-800 focus:outline-none focus:border-coral"
              />
            </div>

            <textarea
              placeholder="Your Message"
              rows="4"
              required
              className="w-full p-3 bg-[#080808] text-white placeholder-slate-600 rounded-xl border border-slate-800 focus:outline-none focus:border-coral"
            />

            <button
              type="submit"
              className="flex items-center space-x-2 bg-gradient-to-r from-coral to-darkOrange text-white px-6 py-3 rounded-xl font-bold shadow-[0_0_15px_rgba(255,111,97,0.3)] cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Send Feedback</span>
            </button>

          </form>
        </div>
      </section>

    </div>
  );
};

export default Home;