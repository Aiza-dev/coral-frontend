import React, { useState, useEffect } from "react";
import axios from "axios";
import { Search, Filter } from "lucide-react";
import BlogCard from "../components/BlogCard";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const CATEGORIES = ["All", "Tech", "Coding", "Design", "Lifestyle", "General"];

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [deleteId, setDeleteId] = useState(null);

  const { token } = useAuth();

  useEffect(() => {
    fetchBlogs();
  }, []);

  // const fetchBlogs = async () => {
  //   try {
  //     const res = await axios.get(
  // "http://localhost:5000/api/blogs");
  
  //     setBlogs(res.data);
  //   } catch (err) {
  //     toast.error("Could not retrieve blogs.");
  //   }
  // };
  const fetchBlogs = async () => {
  try {
    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/blogs`
    );
    setBlogs(res.data);
  } catch (err) {
    toast.error("Could not retrieve blogs.");
  }
};

  // const handleDelete = async () => {
  //   if (!deleteId) return;

  //   try {
  //     await axios.delete(
  //       `http://localhost:5000/api/blogs/${deleteId}`,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );
  const handleDelete = async () => {
  if (!deleteId) return;

  try {
    await axios.delete(
      `${import.meta.env.VITE_API_URL}/api/blogs/${deleteId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

      toast.success("Blog deleted!");
      setDeleteId(null);
      fetchBlogs();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Delete failed."
      );
    }
  };

  // Search + Category Filter
  const filtered = blogs.filter((blog) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      blog.title?.toLowerCase().includes(searchText) ||
      blog.author?.toLowerCase().includes(searchText) ||
      blog.description?.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "All" ||
      blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#080808] text-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">

        {/* Header */}
        <div className="flex flex-col gap-5">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

            <div>
              <h1 className="text-3xl font-extrabold">
                All{" "}
                <span className="bg-gradient-to-r from-coral to-darkOrange bg-clip-text text-transparent">
                  Articles
                </span>
              </h1>

              <p className="text-slate-400 text-sm mt-2">
                Explore all user-submitted articles across the network
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-80">

              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-coral" />

              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#101010] text-white border border-slate-800 rounded-xl outline-none placeholder:text-slate-500 focus:border-coral focus:ring-1 focus:ring-coral/40 transition-all"
              />

            </div>
          </div>

          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">

            <Filter className="h-4 w-4 text-coral flex-shrink-0 mr-1" />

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
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (

          <div className="text-center py-16">
            <p className="text-slate-500">
              No blogs found matching your search or category.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filtered.map((blog) => (
              <BlogCard
                key={blog._id}
                blog={blog}
                onDelete={(id) => setDeleteId(id)}
              />
            ))}

          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">

            <div className="bg-[#101010] p-6 rounded-2xl max-w-sm w-full space-y-4 border border-coral/40 shadow-[0_0_30px_rgba(255,111,97,0.25)]">

              <h3 className="text-lg font-bold text-white">
                Delete{" "}
                <span className="text-coral">
                  Article?
                </span>
              </h3>

              <p className="text-sm text-slate-400">
                Are you sure you want to delete this blog post?
                This action cannot be undone.
              </p>

              <div className="flex justify-end space-x-3">

                <button
                  onClick={() => setDeleteId(null)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDelete}
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-coral to-darkOrange text-white shadow-[0_0_15px_rgba(255,111,97,0.35)] hover:shadow-[0_0_25px_rgba(255,111,97,0.55)] transition-all"
                >
                  Confirm Delete
                </button>

              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Blogs;