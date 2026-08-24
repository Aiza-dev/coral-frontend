import React from "react";
import { motion } from "framer-motion";
import { Code, Cpu, ShieldCheck } from "lucide-react";

const About = () => {
  const stats = [
    { label: "Active Articles", value: "1,200+" },
    { label: "Developers Onboarded", value: "5,000+" },
    { label: "Uptime", value: "99.9%" },
    { label: "Community Rating", value: "4.9/5" },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">

        {/* Platform Vision */}
        <section className="text-center max-w-3xl mx-auto space-y-5">

          <div className="inline-block px-4 py-2 rounded-full border border-coral/40 bg-coral/5 text-coral text-sm font-semibold shadow-[0_0_15px_rgba(255,111,97,0.2)]">
            About Logic Flame
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Empowering Minds to{" "}
            <span className="bg-gradient-to-r from-coral to-darkOrange bg-clip-text text-transparent">
             Share Every Perspective.
            </span>
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed">
           Logic Flame was engineered to bridge the gap between complex web
            development tutorials and intuitive, production-ready blogging
            tools.
          </p>

        </section>


        {/* Statistics */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-5 cursor-pointer">

          {stats.map((s, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="bg-[#101010] p-6 rounded-2xl border border-coral/20 text-center shadow-[0_0_15px_rgba(255,111,97,0.08)] hover:border-coral/60 hover:shadow-[0_0_25px_rgba(255,111,97,0.2)] transition-all duration-300"
            >
              <div className="text-3xl font-extrabold bg-gradient-to-r from-coral to-darkOrange bg-clip-text text-transparent mb-2">
                {s.value}
              </div>

              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                {s.label}
              </div>
            </motion.div>
          ))}

        </section>


        {/* Architectural Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Tech Stack */}
          <motion.div
            whileHover={{ y: -6 }}
            className="group bg-[#101010] p-7 rounded-2xl border border-slate-800 hover:border-coral/60 space-y-4 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,111,97,0.18)] cursor-pointer"
          >
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-coral/10 border border-coral/30 group-hover:bg-coral/20 group-hover:shadow-[0_0_20px_rgba(255,111,97,0.35)] transition-all duration-300">
              <Code className="h-8 w-8 text-coral" />
            </div>

            <h3 className="text-xl font-bold text-white">
              Modern Tech Stack
            </h3>

            <p className="text-sm text-slate-400 leading-relaxed">
              Built using React, Node.js, Express, MongoDB, and Tailwind CSS
              for speed and scalability.
            </p>
          </motion.div>


          {/* Security */}
          <motion.div
            whileHover={{ y: -6 }}
            className="group bg-[#101010] p-7 rounded-2xl border border-slate-800 hover:border-coral/60 space-y-4 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,111,97,0.18)] cursor-pointer"
          >
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-coral/10 border border-coral/30 group-hover:bg-coral/20 group-hover:shadow-[0_0_20px_rgba(255,111,97,0.35)] transition-all duration-300">
              <ShieldCheck className="h-8 w-8 text-coral" />
            </div>

            <h3 className="text-xl font-bold text-white">
              Secure JWT Auth
            </h3>

            <p className="text-sm text-slate-400 leading-relaxed">
              Stateless JSON Web Tokens and bcrypt hashed passwords keep user
              data protected.
            </p>
          </motion.div>


          {/* Vercel */}
          <motion.div
            whileHover={{ y: -6 }}
            className="group bg-[#101010] p-7 rounded-2xl border border-slate-800 hover:border-coral/60 space-y-4 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,111,97,0.18)] cursor-pointer"
          >
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-coral/10 border border-coral/30 group-hover:bg-coral/20 group-hover:shadow-[0_0_20px_rgba(255,111,97,0.35)] transition-all duration-300">
              <Cpu className="h-8 w-8 text-coral" />
            </div>

            <h3 className="text-xl font-bold text-white">
              Optimized for Vercel
            </h3>

            <p className="text-sm text-slate-400 leading-relaxed">
              Pre-configured serverless deployment setup ready for production
              builds instantly.
            </p>
          </motion.div>

        </section>

      </div>
    </div>
  );
};

export default About;