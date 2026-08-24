import React, { useState } from "react";
import {
  Heart,
  MessageSquare,
  Trash2,
  Edit,
  User,
  Calendar,
  Tag,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const BlogCard = ({ blog, onDelete }) => {
  const { user, token } = useAuth();

  const [likes, setLikes] = useState(blog.likes || []);

  const isLikedByMe = likes.includes(user?.id);

  const handleLike = async () => {
    if (!token) {
      return toast.error("Please login to like this blog.");
    }

    try {
      const res = await axios.put(
        // `http://localhost:5000/api/blogs/${blog._id}/like`,
        `${import.meta.env.VITE_API_URL}/api/blogs/${blog._id}/like`,

        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLikes(res.data.likes);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to update like status."
      );
    }
  };

  return (
    <div
      className="
        group
        bg-[#101010]
        border border-slate-800
        rounded-2xl
        overflow-hidden
        shadow-[0_0_15px_rgba(255,111,97,0.06)]
        hover:border-coral/50
        hover:shadow-[0_0_25px_rgba(255,111,97,0.18)]
        transition-all duration-300
        flex flex-col justify-between
      "
    >
      {/* ================= IMAGE ================= */}
      <div className="relative h-48 overflow-hidden">

        <Link to={`/blog/${blog._id}`}>
          <img
            src={blog.image}
            alt={blog.title}
            className="
              w-full
              h-full
              object-cover
              group-hover:scale-105
              transition-transform duration-500
            "
          />
        </Link>

        {/* Category Badge */}
        <div
          className="
            absolute
            top-3
            right-3
            flex
            items-center
            gap-1.5
            bg-[#080808]/85
            backdrop-blur-sm
            text-coral
            text-xs
            font-bold
            px-3
            py-1.5
            rounded-full
            border border-coral/30
            shadow-[0_0_10px_rgba(255,111,97,0.15)]
          "
        >
          <Tag className="h-3.5 w-3.5" />
          <span>{blog.category || "General"}</span>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="p-5">

        {/* Author + Date */}
        <div className="flex justify-between items-center text-xs text-slate-500 mb-3 gap-2">

          <span className="flex items-center gap-1 min-w-0">
            <User className="h-3.5 w-3.5 text-coral flex-shrink-0" />

            <span className="truncate">
              By {blog.author || "Anonymous"}
            </span>
          </span>

          <span className="flex items-center gap-1 flex-shrink-0">
            <Calendar className="h-3.5 w-3.5 text-coral" />

            {blog.createdAt
              ? new Date(blog.createdAt).toLocaleDateString()
              : "N/A"}
          </span>

        </div>

        {/* Title */}
        <Link to={`/blog/${blog._id}`}>
          <h3
            className="
              text-xl
              font-bold
              text-white
              mb-2
              line-clamp-1
              group-hover:text-coral
              transition-colors
            "
          >
            {blog.title}
          </h3>
        </Link>

        {/* Description */}
        <p
          className="
            text-slate-400
            text-sm
            line-clamp-3
            leading-relaxed
          "
        >
          {blog.description}
        </p>

      </div>

      {/* ================= FOOTER ================= */}
      <div
        className="
          px-5
          py-4
          border-t
          border-slate-800
          bg-[#0b0b0b]
          flex
          items-center
          justify-between
          gap-3
        "
      >

        {/* LEFT SIDE - LIKE + COMMENTS */}
        <div className="flex items-center gap-2">

          {/* ================= LIKE BUTTON ================= */}
          <button
            onClick={handleLike}
            className={`
              flex
              items-center
              gap-1.5
              px-3
              py-1.5
              rounded-lg
              text-xs
              font-semibold
              transition-all
              ${
                isLikedByMe
                  ? `
                    bg-coral/15
                    text-coral
                    border
                    border-coral/30
                    shadow-[0_0_12px_rgba(255,111,97,0.15)]
                  `
                  : `
                    bg-[#151515]
                    text-slate-400
                    border
                    border-slate-800
                    hover:text-coral
                    hover:border-coral/30
                    hover:bg-coral/10 cursor-pointer
                  `
              }
            `}
            title={isLikedByMe ? "Unlike" : "Like"}
          >
            <Heart
              className={`
                h-4 w-4
                ${
                  isLikedByMe
                    ? "fill-coral text-coral"
                    : "text-slate-400"
                }
              `}
            />

            <span>{likes.length}</span>
          </button>

          {/* ================= COMMENT COUNT / DIRECT LINK ================= */}
          <Link
            to={`/blog/${blog._id}`}
            className="
              flex
              items-center
              gap-1.5
              px-3
              py-1.5
              rounded-lg
              text-xs
              font-semibold
              bg-[#151515]
              text-slate-400
              border
              border-slate-800
              hover:text-coral
              hover:border-coral/30
              hover:bg-coral/10
              transition-all
            "
            title="View comments"
          >
            <MessageSquare className="h-4 w-4" />

            <span>
              {blog.comments?.length || 0}
            </span>
          </Link>

          {/* ================= VIEW BLOG LINK ================= */}
          <Link
            to={`/blog/${blog._id}`}
            className="
              hidden
              sm:flex
              items-center
              gap-1
              px-3
              py-1.5
              rounded-lg
              text-xs
              font-semibold
              text-slate-500
              hover:text-coral
              transition-all
            "
            title="Read Blog"
          >
            <span>View</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

        </div>

        {/* ================= OWNER CONTROLS ================= */}
        {user?.id === blog.user && (

          <div className="flex items-center gap-1">

            {/* EDIT */}
            <Link
              to={`/edit-blog/${blog._id}`}
              className="
                p-2
                text-slate-500
                hover:text-coral
                hover:bg-coral/10
                rounded-lg
                transition-all
              "
              title="Edit Blog"
            >
              <Edit className="h-4 w-4" />
            </Link>

            {/* DELETE */}
            {onDelete && (
              <button
                onClick={() => onDelete(blog._id)}
                className="
                  p-2
                  text-slate-500
                  hover:text-red-500
                  hover:bg-red-500/10
                  rounded-lg
                  transition-all cursor-pointer
                "
                title="Delete Blog"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}

          </div>

        )}

      </div>
    </div>
  );
};

export default BlogCard;