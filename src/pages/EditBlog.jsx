import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { UploadCloud } from "lucide-react";
import toast from "react-hot-toast";

const EditBlog = () => {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [existingImage, setExistingImage] = useState("");
  const [newImageFile, setNewImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogDetails();
  }, [id]);

  const fetchBlogDetails = async () => {
    try {
      const res = await axios.get(
        // `http://localhost:5000/api/blogs/${id}`
         `${import.meta.env.VITE_API_URL}/api/blogs/${id}`
      );

      setTitle(res.data.title);
      setDescription(res.data.description);
      setExistingImage(res.data.image);
    } catch (err) {
      toast.error("Failed to load article details.");
      navigate("/blogs");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setNewImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);

    if (newImageFile) {
      formData.append("image", newImageFile);
    }

    try {
      await axios.put(
        // `http://localhost:5000/api/blogs/${id}`,
        `${import.meta.env.VITE_API_URL}/api/blogs/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Blog post updated successfully!");
      navigate("/blogs");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Update failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white px-4 py-12">

      <div className="max-w-2xl mx-auto">

        <div className="bg-[#101010] p-8 rounded-2xl border border-coral/30 shadow-[0_0_35px_rgba(255,111,97,0.12)]">

          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold">
              Update{" "}
              <span className="bg-gradient-to-r from-coral to-darkOrange bg-clip-text text-transparent">
                Blog Post
              </span>
            </h2>

            <p className="text-slate-500 text-sm mt-2">
              Update your article and cover image.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Blog Title */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-300">
                Blog Title
              </label>

              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3.5 bg-[#080808] text-white border border-slate-800 rounded-xl outline-none focus:border-coral focus:ring-1 focus:ring-coral/20 focus:shadow-[0_0_15px_rgba(255,111,97,0.15)] transition-all"
              />
            </div>

            {/* Image */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-300">
                Cover Image
              </label>

              <div className="relative border-2 border-dashed border-slate-700 rounded-xl p-5 text-center bg-[#080808] hover:border-coral hover:shadow-[0_0_20px_rgba(255,111,97,0.1)] transition-all">

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                {preview || existingImage ? (
                  <div className="space-y-4">

                    <img
                      src={preview || existingImage}
                      alt="Cover Preview"
                      className="max-h-52 max-w-full mx-auto rounded-xl object-cover border border-coral/20 shadow-[0_0_20px_rgba(255,111,97,0.12)]"
                    />

                    <div className="flex items-center justify-center gap-2">
                      <UploadCloud className="h-4 w-4 text-coral" />

                      <p className="text-sm text-coral font-semibold">
                        Click to select a new image
                      </p>
                    </div>

                    <p className="text-xs text-slate-600">
                      Leave unchanged to keep the current image
                    </p>

                  </div>
                ) : (
                  <div className="py-4 space-y-3">

                    <UploadCloud className="h-10 w-10 text-coral mx-auto" />

                    <p className="text-sm font-semibold text-slate-300">
                      Click to select an image
                    </p>

                    <p className="text-xs text-slate-600">
                      PNG, JPG, JPEG or WEBP
                    </p>

                  </div>
                )}

              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-300">
                Blog Description
              </label>

              <textarea
                rows="6"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3.5 bg-[#080808] text-white placeholder:text-slate-600 border border-slate-800 rounded-xl outline-none focus:border-coral focus:ring-1 focus:ring-coral/20 focus:shadow-[0_0_15px_rgba(255,111,97,0.15)] transition-all resize-none"
              />
            </div>

            {/* Save Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-coral to-darkOrange text-white font-bold rounded-xl shadow-[0_0_20px_rgba(255,111,97,0.25)] hover:shadow-[0_0_30px_rgba(255,111,97,0.5)] hover:scale-[1.01] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? "Updating Article..." : "Save Changes"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default EditBlog;