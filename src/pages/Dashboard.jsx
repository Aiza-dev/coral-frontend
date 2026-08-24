import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import BlogCard from "../components/BlogCard";
import {
  ShieldCheck,
  FileText,
  Heart,
  MessageSquare,
  Search,
  Filter,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";

const CATEGORIES = [
  "All",
  "Tech",
  "Coding",
  "Design",
  "Lifestyle",
  "General",
];

const Dashboard = () => {
  const { user, token } = useAuth();

  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Delete confirmation popup
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchMyBlogs();
  }, []);

  // const fetchMyBlogs = async () => {
  //   try {
  //     const res = await axios.get(
  //       "http://localhost:5000/api/blogs/user/my-blogs",
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );
  const fetchMyBlogs = async () => {
  try {
    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/blogs/user/my-blogs`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

      setMyBlogs(res.data);
    } catch (err) {
      toast.error("Failed to fetch user blogs.");
    } finally {
      setLoading(false);
    }
  };

  // Open custom delete popup
  const handleDeleteBlog = (blogId) => {
    setDeleteId(blogId);
  };

  // Confirm delete
  const confirmDelete = async () => {
    if (!deleteId || deleting) return;

    setDeleting(true);

    // try {
    //   await axios.delete(
    //     `http://localhost:5000/api/blogs/${deleteId}`,
    //     {
    //       headers: {
    //         Authorization: `Bearer ${token}`,
    //       },
    //     }
    //   );
    try {
  await axios.delete(
    `${import.meta.env.VITE_API_URL}/api/blogs/${deleteId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

      setMyBlogs((prevBlogs) =>
        prevBlogs.filter((blog) => blog._id !== deleteId)
      );

      setDeleteId(null);
      toast.success("Blog post deleted successfully!");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Delete action failed."
      );
    } finally {
      setDeleting(false);
    }
  };

  // Search + category filter
  const filteredBlogs = myBlogs.filter((blog) => {
    const title = blog.title?.toLowerCase() || "";
    const description = blog.description?.toLowerCase() || "";
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      title.includes(search) || description.includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const totalLikes = myBlogs.reduce(
    (acc, blog) => acc + (blog.likes?.length || 0),
    0
  );

  const totalComments = myBlogs.reduce(
    (acc, blog) => acc + (blog.comments?.length || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#080808] text-white px-4 py-10">
      <div className="max-w-7xl mx-auto">

        {/* ================= PROFILE HEADER ================= */}
        <div className="bg-[#101010] rounded-3xl p-8 border border-coral/20 shadow-[0_0_35px_rgba(255,111,97,0.08)] mb-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">

            {/* User Info */}
            <div className="flex items-center space-x-4">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-coral to-darkOrange text-white flex items-center justify-center font-black text-3xl shadow-[0_0_25px_rgba(255,111,97,0.25)]">
                {user?.name?.charAt(0).toUpperCase()}
              </div>

              <div>
                <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
                  {user?.name}
                  <ShieldCheck className="h-5 w-5 text-coral" />
                </h1>

                <p className="text-slate-400 text-sm mt-1">
                  {user?.email}
                </p>

                <p className="text-xs text-slate-600 mt-1">
                  Developer & Content Creator
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 w-full lg:w-auto">

              <div className="px-5 py-3 bg-coral/5 rounded-2xl border border-coral/20 text-center">
                <div className="flex items-center justify-center gap-1 text-coral font-bold text-lg">
                  <FileText className="h-5 w-5" />
                  <span>{myBlogs.length}</span>
                </div>
                <span className="text-xs text-slate-500 font-medium cursor-pointer">
                  Articles
                </span>
              </div>

              <div className="px-5 py-3 bg-rose-500/5 rounded-2xl border border-rose-500/20 text-center">
                <div className="flex items-center justify-center gap-1 text-rose-500 font-bold text-lg">
                  <Heart className="h-5 w-5 fill-rose-500" />
                  <span>{totalLikes}</span>
                </div>
                <span className="text-xs text-slate-500 font-medium cursor-pointer">
                  Likes
                </span>
              </div>

              <div className="px-5 py-3 bg-sky-500/5 rounded-2xl border border-sky-500/20 text-center">
                <div className="flex items-center justify-center gap-1 text-sky-400 font-bold text-lg">
                  <MessageSquare className="h-5 w-5" />
                  <span>{totalComments}</span>
                </div>
                <span className="text-xs text-slate-500 font-medium cursor-pointer">
                  Comments
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= HEADER + SEARCH ================= */}
        <div className="flex flex-col gap-6 mb-8">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

            <div>
              <h2 className="text-2xl font-bold text-white">
                Your Published Articles
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Manage and explore your published blogs
              </p>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-coral" />

              <input
                type="text"
                placeholder="Search your blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#101010] text-white placeholder:text-slate-600 border border-slate-800 rounded-xl text-sm outline-none focus:border-coral focus:ring-1 focus:ring-coral/20 transition-all"
              />
            </div>
          </div>

          {/* ================= CATEGORY FILTER ================= */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <Filter className="h-4 w-4 text-slate-500 mr-1 flex-shrink-0" />

            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-coral to-darkOrange text-white shadow-[0_0_15px_rgba(255,111,97,0.3)]"
                    : "bg-[#101010] text-slate-400 border border-slate-800 hover:border-coral/40 hover:text-coral"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ================= BLOGS ================= */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block h-8 w-8 border-2 border-coral/30 border-t-coral rounded-full animate-spin mb-4" />
            <p className="text-slate-500">
              Loading your posts...
            </p>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="text-center py-20 bg-[#101010] rounded-2xl border border-dashed border-slate-800">
            <div className="inline-flex p-4 rounded-full bg-coral/10 text-coral mb-4">
              <FileText className="h-7 w-7" />
            </div>

            <p className="text-slate-400 mb-3">
              {searchTerm || selectedCategory !== "All"
                ? "No articles match your search or category."
                : "You haven't published any blogs yet."}
            </p>

            {(searchTerm || selectedCategory !== "All") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                className="text-sm text-coral hover:text-darkOrange font-semibold transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((blog) => (
              <BlogCard
                key={blog._id}
                blog={blog}
                onDelete={handleDeleteBlog}
              />
            ))}
          </div>
        )}

        {/* ================= CUSTOM DELETE POPUP ================= */}
        {deleteId && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm px-4"
            onClick={() => !deleting && setDeleteId(null)}
          >
            <div
              className="w-full max-w-md bg-[#101010] border border-coral/30 rounded-2xl p-6 shadow-[0_0_40px_rgba(255,111,97,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start gap-4">

                <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <Trash2 className="h-6 w-6 text-red-500" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">
                    Delete{" "}
                    <span className="text-coral">Article?</span>
                  </h3>

                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    Are you sure you want to delete this blog post?
                    This action cannot be undone.
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-7">

                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setDeleteId(null)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#181818] text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white transition-all disabled:opacity-50 cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={deleting}
                  onClick={confirmDelete}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-coral to-darkOrange text-white shadow-[0_0_15px_rgba(255,111,97,0.3)] hover:shadow-[0_0_25px_rgba(255,111,97,0.5)] transition-all disabled:opacity-60 flex items-center gap-2 cursor-pointer"
                >
                  {deleting ? (
                    <>
                      <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4" />
                      Confirm Delete
                    </>
                  )}
                </button>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;