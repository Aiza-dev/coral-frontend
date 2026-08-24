import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#080808] text-slate-300 border-t border-coral/30 pt-12 pb-8">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* Brand */}
          <div className="space-y-4">

            <div className="flex items-center space-x-2">

              <div className="p-2 bg-gradient-to-r from-coral to-darkOrange rounded-xl text-white text-xl shadow-[0_0_15px_rgba(255,111,97,0.5)]">
                🔥
              </div>

              <span className="text-xl font-extrabold text-white">
                <span className="text-coral">Logic</span>{" "}
                <span>Flame</span>
              </span>

            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              A modern, full-stack blogging platform built for developers,
              creators, and technology enthusiasts.
            </p>

          </div>


          {/* Navigation */}
          <div>

            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              <span className="text-coral">Navigation</span>
            </h4>

            <ul className="space-y-3 text-sm">

              <li>
                <Link
                  to="/"
                  className="hover:text-coral hover:translate-x-1 inline-block transition-all"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/blogs"
                  className="hover:text-coral hover:translate-x-1 inline-block transition-all"
                >
                  All Articles
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-coral hover:translate-x-1 inline-block transition-all"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/create-blog"
                  className="hover:text-coral hover:translate-x-1 inline-block transition-all"
                >
                  Write a Blog
                </Link>
              </li>

            </ul>

          </div>


          {/* Technologies */}
          <div>

            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              <span className="text-coral">Technologies</span>
            </h4>

            <ul className="space-y-3 text-sm text-slate-400 cursor-pointer">

              <li className="hover:text-coral transition-colors">
                React.js & Tailwind CSS
              </li>

              <li className="hover:text-coral transition-colors">
                Framer Motion Animations
              </li>

              <li className="hover:text-coral transition-colors">
                Node.js & Express API
              </li>

              <li className="hover:text-coral transition-colors">
                MongoDB & JWT Auth
              </li>

            </ul>

          </div>


          {/* Social Links */}
          <div>

            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              <span className="text-coral">Connect</span>
            </h4>

            <div className="flex gap-3">

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#101010] border border-coral/30 text-lg hover:text-coral hover:border-coral hover:bg-coral/10 hover:shadow-[0_0_15px_rgba(255,111,97,0.4)] hover:-translate-y-1 transition-all"
                title="YouTube"
              >
                ▶
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#101010] border border-coral/30 text-lg font-bold hover:text-coral hover:border-coral hover:bg-coral/10 hover:shadow-[0_0_15px_rgba(255,111,97,0.4)] hover:-translate-y-1 transition-all"
                title="Facebook"
              >
                f
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#101010] border border-coral/30 text-lg hover:text-coral hover:border-coral hover:bg-coral/10 hover:shadow-[0_0_15px_rgba(255,111,97,0.4)] hover:-translate-y-1 transition-all"
                title="Instagram"
              >
                ◎
              </a>

            </div>

          </div>

        </div>


        {/* Bottom Bar */}
        <div className="border-t border-coral/20 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">

          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-coral">Logic Flame</span>.
            Built for production.
          </p>

          <p className="flex items-center mt-3 sm:mt-0">
            Designed with
            <span className="text-coral text-base mx-1">♥</span>
            using{" "}
            <span className="text-orange-400 ml-1">MERN Stack</span>
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;