import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { UploadCloud, Image as ImageIcon } from "lucide-react";
import toast from "react-hot-toast";

const CreateBlog = () => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Tech");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const { token, user } = useAuth();
  const navigate = useNavigate();

  const categories = [
    "Tech",
    "Coding",
    "Design",
    "Lifestyle",
    "General",
  ];

  // Image selection + preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      // Check file type
      if (!file.type.startsWith("image/")) {
        toast.error("Please select a valid image file.");
        return;
      }

      // Check file size - 5MB
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB.");
        return;
      }

      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageFile) {
      return toast.error("Please select a cover image.");
    }

    if (!title.trim()) {
      return toast.error("Please enter a blog title.");
    }

    if (!description.trim()) {
      return toast.error("Please write your blog content.");
    }

    setLoading(true);

    // FormData for image + blog data
    const formData = new FormData();

    formData.append("title", title);
    formData.append("category", category);
    formData.append("description", description);
    formData.append("author", user?.name || "");
    formData.append("image", imageFile);

    // try {
    //   await axios.post(
    //     "http://localhost:5000/api/blogs",
    //     formData,
    //     {
    //       headers: {
    //         Authorization: `Bearer ${token}`,
    //         "Content-Type": "multipart/form-data",
    //       },
    //     }
    //   );
    try {
  await axios.post(
    `${import.meta.env.VITE_API_URL}/api/blogs`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );

      toast.success("Blog published successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);

      toast.error(
        err.response?.data?.message || "Failed to create blog."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white px-4 py-12">

      <div className="max-w-2xl mx-auto">

        {/* Main Card */}
        <div className="bg-[#101010] p-8 rounded-2xl border border-coral/30 shadow-[0_0_35px_rgba(255,111,97,0.12)]">

          {/* Header */}
          <div className="text-center mb-8">

            <div className="inline-flex p-3 bg-coral/10 border border-coral/30 rounded-full text-coral mb-4 shadow-[0_0_20px_rgba(255,111,97,0.2)]">
              <ImageIcon className="h-6 w-6" />
            </div>

            <h2 className="text-3xl font-extrabold">
              Publish a{" "}
              <span className="bg-gradient-to-r from-coral to-darkOrange bg-clip-text text-transparent">
                New Post
              </span>
            </h2>

            <p className="text-slate-400 text-sm mt-2">
              Share your knowledge with the developer community
            </p>

          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Blog Title */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-300">
                Blog Title
              </label>

              <input
                type="text"
                required
                placeholder="Enter article title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 bg-[#080808] text-white placeholder:text-slate-600 border border-slate-800 rounded-xl outline-none focus:border-coral focus:ring-1 focus:ring-coral/30 transition-all"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-300">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 bg-[#080808] text-white border border-slate-800 rounded-xl outline-none focus:border-coral focus:ring-1 focus:ring-coral/30 transition-all"
              >
                {categories.map((cat) => (
                  <option
                    key={cat}
                    value={cat}
                    className="bg-[#101010] text-white"
                  >
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Image Upload */}
            <div>

              <label className="block text-sm font-semibold mb-2 text-slate-300">
                Upload Cover Image
              </label>

              <div className="relative border-2 border-dashed border-slate-700 rounded-xl p-6 text-center hover:border-coral hover:bg-coral/5 transition-all">

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  required
                  onChange={handleImageChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                {preview ? (
                  <div className="space-y-3">

                    <img
                      src={preview}
                      alt="Preview"
                      className="max-h-56 w-full mx-auto rounded-xl object-cover shadow-lg"
                    />

                    <p className="text-xs text-coral font-semibold">
                      Click to change image
                    </p>

                  </div>
                ) : (
                  <div className="space-y-3 py-4">

                    <UploadCloud className="h-10 w-10 text-coral mx-auto" />

                    <p className="text-sm font-medium text-slate-300">
                      Click to select or drag & drop an image
                    </p>

                    <p className="text-xs text-slate-500">
                      PNG, JPG, JPEG or WEBP — Maximum 5MB
                    </p>

                  </div>
                )}

              </div>
            </div>

            {/* Author */}
            <div>

              <label className="block text-sm font-semibold mb-2 text-slate-300">
                Author Name
              </label>

              <input
                type="text"
                disabled
                value={user?.name || ""}
                className="w-full p-3 bg-[#181818] text-slate-500 border border-slate-800 rounded-xl cursor-not-allowed"
              />

            </div>

            {/* Description */}
            <div>

              <label className="block text-sm font-semibold mb-2 text-slate-300">
                Blog Content / Description
              </label>

              <textarea
                rows="7"
                required
                placeholder="Write your article content here..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 bg-[#080808] text-white placeholder:text-slate-600 border border-slate-800 rounded-xl outline-none resize-none focus:border-coral focus:ring-1 focus:ring-coral/30 transition-all"
              />

            </div>

            {/* Publish Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-coral to-darkOrange text-white font-bold rounded-xl shadow-[0_0_20px_rgba(255,111,97,0.3)] hover:shadow-[0_0_30px_rgba(255,111,97,0.5)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >

              {loading ? (
                <span>Publishing Article...</span>
              ) : (
                <>
                  <ImageIcon className="h-5 w-5" />
                  <span>Publish Article</span>
                </>
              )}

            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default CreateBlog;