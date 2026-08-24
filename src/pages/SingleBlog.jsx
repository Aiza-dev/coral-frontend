import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Heart, MessageSquare, Send, User, Tag, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

const SingleBlog = () => {
  const { id } = useParams();
  const { user, token } = useAuth();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const res = await axios.get(
        // `http://localhost:5000/api/blogs/${id}`);
        `${import.meta.env.VITE_API_URL}/api/blogs/${id}`);

      setBlog(res.data);
    } catch (err) {
      toast.error('Failed to load blog details.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!token) {
      return toast.error('Please login to leave a comment.');
    }

    if (!commentText.trim()) {
      return toast.error('Comment cannot be empty.');
    }

    setSubmitting(true);

    try {
      const res = await axios.post(
        // `http://localhost:5000/api/blogs/${id}/comment`,
         `${import.meta.env.VITE_API_URL}/api/blogs/${id}/comment`,


        { text: commentText },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBlog({
        ...blog,
        comments: res.data.comments,
      });

      setCommentText('');
      toast.success('Comment posted!');
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Failed to post comment.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 border-2 border-coral/30 border-t-coral rounded-full animate-spin mb-4" />
          <p className="text-slate-500">Loading blog details...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center">
        <p className="text-red-400">Blog post not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-white px-4 py-10">
      <div className="max-w-4xl mx-auto">

        {/* ================= ARTICLE ================= */}
        <div
          className="
            bg-[#101010]
            rounded-3xl
            overflow-hidden
            border border-slate-800
            shadow-[0_0_30px_rgba(255,111,97,0.08)]
            mb-10
          "
        >
          {/* Blog Image */}
          <div className="relative h-72 sm:h-96 overflow-hidden">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover"
            />

            {/* Dark Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/70 via-transparent to-transparent" />

            {/* Category Badge */}
            <div
              className="
                absolute
                top-5
                right-5
                flex
                items-center
                gap-1.5
                bg-[#080808]/85
                backdrop-blur-sm
                text-coral
                text-xs
                font-bold
                px-4
                py-2
                rounded-full
                border border-coral/30
                shadow-[0_0_15px_rgba(255,111,97,0.2)]
              "
            >
              <Tag className="h-3.5 w-3.5" />
              <span>{blog.category || 'General'}</span>
            </div>
          </div>

          {/* Article Content */}
          <div className="p-6 sm:p-8">

            {/* Author + Date */}
            <div className="flex flex-wrap items-center gap-4 mb-5 text-xs text-slate-500">

              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4 text-coral" />
                By {blog.author || 'Anonymous'}
              </span>

              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-coral" />
                {blog.createdAt
                  ? new Date(blog.createdAt).toLocaleDateString()
                  : 'N/A'}
              </span>

            </div>

            {/* Title */}
            <h1
              className="
                text-3xl
                sm:text-4xl
                font-extrabold
                text-white
                mb-6
                leading-tight
              "
            >
              {blog.title}
            </h1>

            {/* Description */}
            <p
              className="
                text-slate-300
                leading-8
                text-base
                whitespace-pre-line
                mb-4
              "
            >
              {blog.description}
            </p>

          </div>
        </div>

        {/* ================= COMMENTS ================= */}
        <div
          className="
            bg-[#101010]
            rounded-3xl
            p-6 sm:p-8
            border border-slate-800
            shadow-[0_0_30px_rgba(255,111,97,0.06)]
          "
        >

          {/* Comments Heading */}
          <h3
            className="
              text-2xl
              font-bold
              text-white
              mb-6
              flex
              items-center
              gap-2
            "
          >
            <MessageSquare className="h-6 w-6 text-coral" />
            Comments ({blog.comments?.length || 0})
          </h3>

          {/* ================= COMMENT INPUT ================= */}
          {user ? (
            <form
              onSubmit={handleAddComment}
              className="mb-8 flex flex-col sm:flex-row gap-3"
            >
              <input
                type="text"
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="
                  flex-1
                  p-3
                  bg-[#080808]
                  text-white
                  placeholder:text-slate-600
                  border border-slate-800
                  rounded-xl
                  text-sm
                  outline-none
                  focus:border-coral
                  focus:ring-1
                  focus:ring-coral/20
                  transition-all
                "
              />

              <button
                type="submit"
                disabled={submitting}
                className="
                  px-5
                  py-3
                  bg-gradient-to-r
                  from-coral
                  to-darkOrange
                  text-white
                  font-semibold
                  rounded-xl
                  hover:shadow-[0_0_20px_rgba(255,111,97,0.35)]
                  disabled:opacity-50
                  disabled:cursor-not-allowed
                  transition-all
                  flex
                  items-center
                  justify-center
                  gap-1.5 cursor-pointer
                "
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Posting...' : 'Post'}</span>
              </button>
            </form>
          ) : (
            <p className="text-sm text-slate-500 mb-8">
              Please login to write a comment.
            </p>
          )}

          {/* ================= COMMENTS LIST ================= */}
          <div className="space-y-4">

            {blog.comments?.length === 0 ? (
              <div
                className="
                  text-center
                  py-10
                  rounded-2xl
                  bg-[#0b0b0b]
                  border border-dashed
                  border-slate-800
                "
              >
                <MessageSquare className="h-8 w-8 text-slate-700 mx-auto mb-3" />

                <p className="text-slate-500 text-sm">
                  No comments yet.
                </p>

                <p className="text-slate-600 text-xs mt-1">
                  Be the first to share your thoughts!
                </p>
              </div>
            ) : (
              blog.comments.map((comment) => (
                <div
                  key={comment._id}
                  className="
                    p-4
                    rounded-2xl
                    bg-[#0b0b0b]
                    border border-slate-800
                    hover:border-coral/20
                    transition-all
                  "
                >

                  {/* Comment Header */}
                  <div className="flex justify-between items-center mb-2 gap-3">

                    <span
                      className="
                        font-bold
                        text-sm
                        text-white
                        flex
                        items-center
                        gap-1.5
                        min-w-0
                      "
                    >
                      <User className="h-3.5 w-3.5 text-coral flex-shrink-0" />

                      <span className="truncate">
                        {comment.userName || 'Anonymous'}
                      </span>
                    </span>

                    <span className="text-xs text-slate-600 flex-shrink-0">
                      {comment.createdAt
                        ? new Date(comment.createdAt).toLocaleDateString()
                        : 'N/A'}
                    </span>

                  </div>

                  {/* Comment Text */}
                  <p
                    className="
                      text-sm
                      text-slate-400
                      pl-5
                      leading-relaxed
                    "
                  >
                    {comment.text}
                  </p>

                </div>
              ))
            )}

          </div>

        </div>
      </div>
    </div>
  );
};

export default SingleBlog;