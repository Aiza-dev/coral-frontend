import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Flame,
  LogOut,
  PenSquare,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenu(false);
    navigate('/login');
  };

  return (
    <nav className="bg-[#080808] border-b border-coral/20 sticky top-0 z-50 shadow-[0_0_20px_rgba(255,111,97,0.08)]">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="h-16 flex items-center justify-between">

          {/* ================= LOGO ================= */}
          <Link
            to="/"
            className="flex items-center space-x-2"
            onClick={() => setMobileMenu(false)}
          >
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
              className="p-2 bg-gradient-to-r from-coral to-darkOrange rounded-xl text-white shadow-[0_0_15px_rgba(255,111,97,0.35)]"
            >
              <Flame className="h-5 w-5" />
            </motion.div>

            <span className="text-xl font-extrabold bg-gradient-to-r from-coral to-darkOrange bg-clip-text text-transparent">
              Logic Flame
            </span>
          </Link>


          {/* ================= DESKTOP LINKS ================= */}
          <div className="hidden md:flex items-center space-x-8 font-medium">

            <Link
              to="/"
              className="text-slate-300 hover:text-coral transition-colors"
            >
              Home
            </Link>

            <Link
              to="/blogs"
              className="text-slate-300 hover:text-coral transition-colors"
            >
              All Blogs
            </Link>

            <Link
              to="/about"
              className="text-slate-300 hover:text-coral transition-colors"
            >
              About Us
            </Link>

          </div>


          {/* ================= DESKTOP RIGHT SIDE ================= */}
          <div className="hidden md:flex items-center space-x-4">

            {user ? (
              <>
                {/* Create Blog */}
                <Link to="/create-blog">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-1.5 bg-gradient-to-r from-coral to-darkOrange text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-[0_0_15px_rgba(255,111,97,0.3)] hover:shadow-[0_0_25px_rgba(255,111,97,0.5)] transition-all cursor-pointer"
                  >
                    <PenSquare className="h-4 w-4" />
                    <span>Create Blog</span>
                  </motion.button>
                </Link>


                {/* User / Dashboard */}
                <Link
                  to="/dashboard"
                  className="flex items-center space-x-2 px-3 py-1.5 bg-coral/10 rounded-xl border border-coral/30 hover:bg-coral/20 transition-all"
                  title="Go to Dashboard"
                >

                  <div className="h-7 w-7 rounded-full bg-coral/20 text-coral border border-coral/30 flex items-center justify-center font-bold text-xs">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>

                  <span className="text-sm font-semibold text-slate-300 hover:text-coral transition-colors">
                    {user?.name}
                  </span>

                </Link>


                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-coral hover:bg-coral/10 rounded-xl transition-all cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>

              </>
            ) : (
              <>
                {/* Login */}
                <Link
                  to="/login"
                  className="text-sm font-semibold text-slate-300 hover:text-coral transition-colors cursor-pointer"
                >
                  Login
                </Link>

                {/* Signup */}
                <Link to="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-coral to-darkOrange text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-[0_0_15px_rgba(255,111,97,0.3)] hover:shadow-[0_0_25px_rgba(255,111,97,0.5)] transition-all cursor-pointer"
                  >
                    Sign Up
                  </motion.button>
                </Link>
              </>
            )}

          </div>


          {/* ================= MOBILE MENU BUTTON ================= */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden p-2 text-slate-300 hover:text-coral hover:bg-coral/10 rounded-xl transition-all"
          >
            {mobileMenu ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

        </div>


        {/* ================= MOBILE MENU ================= */}
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-coral/20 py-4"
          >

            <div className="flex flex-col space-y-3">

              <Link
                to="/"
                onClick={() => setMobileMenu(false)}
                className="px-3 py-2 text-slate-300 hover:text-coral hover:bg-coral/10 rounded-lg transition-all"
              >
                Home
              </Link>

              <Link
                to="/blogs"
                onClick={() => setMobileMenu(false)}
                className="px-3 py-2 text-slate-300 hover:text-coral hover:bg-coral/10 rounded-lg transition-all"
              >
                All Blogs
              </Link>

              <Link
                to="/about"
                onClick={() => setMobileMenu(false)}
                className="px-3 py-2 text-slate-300 hover:text-coral hover:bg-coral/10 rounded-lg transition-all"
              >
                About Us
              </Link>


              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenu(false)}
                    className="px-3 py-2 text-slate-300 hover:text-coral hover:bg-coral/10 rounded-lg transition-all"
                  >
                    Dashboard
                  </Link>

                  <Link
                    to="/create-blog"
                    onClick={() => setMobileMenu(false)}
                    className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-coral to-darkOrange text-white rounded-xl font-semibold"
                  >
                    <PenSquare className="h-4 w-4" />
                    <span>Create Blog</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-3 py-2 text-slate-300 hover:text-coral hover:bg-coral/10 rounded-lg transition-all text-left"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenu(false)}
                    className="px-3 py-2 text-slate-300 hover:text-coral hover:bg-coral/10 rounded-lg transition-all"
                  >
                    Login
                  </Link>

                  <Link
                    to="/signup"
                    onClick={() => setMobileMenu(false)}
                    className="px-3 py-2 bg-gradient-to-r from-coral to-darkOrange text-white rounded-xl font-semibold text-center"
                  >
                    Sign Up
                  </Link>
                </>
              )}

            </div>

          </motion.div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;